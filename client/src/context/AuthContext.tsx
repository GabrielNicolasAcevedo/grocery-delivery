import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../types";
import { useNavigate } from "react-router-dom";
import api from "../config/api";
import toast from "react-hot-toast";

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        try {
            const savedUser = localStorage.getItem("auth_user");
            const savedToken = localStorage.getItem("auth_token");

            if (savedUser && savedToken) {
                setUser(JSON.parse(savedUser));
                setToken(savedToken);
            }
        } catch (error) {
            console.error("Failed to restore authentication:", error);
            localStorage.removeItem("auth_user");
            localStorage.removeItem("auth_token");
        } finally {
            setLoading(false);
        }
    }, []);

    const login = async (email: string, password: string) => {
        // Implement login logic here, e.g., call your API and get the token and user data
        try {
            const { data } = await api.post("/auth/login", { email, password });
            setUser(data.user);
            setToken(data.token);
            localStorage.setItem("auth_token", data.token);
            localStorage.setItem("auth_user", JSON.stringify(data.user));
            toast.success("Login successful");
            navigate("/"); // Redirect to dashboard or any other page after login
        } catch (error: any) {
            toast.error(error?.response?.data?.message || error?.message || "Login failed");
            throw error;
        }
    }

    const register = async (name: string, email: string, password: string) => {
        // Implement register logic here, e.g., call your API and get the token and user data
        try {
            const { data } = await api.post("/auth/register", { name, email, password });
            setUser(data.user);
            setToken(data.token);
            localStorage.setItem("auth_token", data.token);
            localStorage.setItem("auth_user", JSON.stringify(data.user));
            toast.success("Registration successful");
            navigate("/"); // Redirect to home page after successful registration
        } catch (error: any) {
            toast.error(error?.response?.data?.message || error?.message || "Registration failed");
            throw error;
        }
    }

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
        toast.success("Logged out successfully");
        navigate("/login"); // Redirect to login page after logout
    }

    const updateUser = (userData: Partial<User>) => {
        if (user) {
            const updatedUser = { ...user, ...userData };
            setUser(updatedUser);
            localStorage.setItem("auth_user", JSON.stringify(updatedUser));
            toast.success("Profile updated successfully");
        }
    };

    return <AuthContext.Provider value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateUser
    }}>
        {children}
    </AuthContext.Provider>
};

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}