import { Outlet } from "react-router-dom"
import Banner from "../components/Banner"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"


const AppLayout = () => {
    return (
        <div>
            <Banner />
            <Navbar />
            <main className="min-h-screen" >
                <Outlet />
            </main>
            <Footer />
            <p>cartsidebar</p>
        </div>
    )
}

export default AppLayout