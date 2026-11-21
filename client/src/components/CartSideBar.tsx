

const CartSideBar = () => {

    const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";

    return (
        <>
            {/** Overlay */}
            <div className="fixed inset-0 bg-black/40 z-50 transition-opacity" />
            
            {/** Sidebar */}
            <div className="bg-white fixed right-0 top-0 h-full w-full max-w-md z-50 shadow-2xl flex flex-col animate-slide-in-right">


            </div>

        </>
    )
}

export default CartSideBar