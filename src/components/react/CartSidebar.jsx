import { useCart } from "../../store/cartStore";

export default function CartSidebar({
    open,
    setOpen,
    setOpenCheckout
}) {

    const {
        cart,
        removeFromCart,
        total
    } = useCart();

    if (!open)
        return null;

    return (

        <div className="fixed inset-0 bg-black/70 z-50">

            <div className="absolute right-0 top-0 h-full w-full md:w-[450px] bg-zinc-900 text-white p-8 overflow-y-auto">

                {/* HEADER */}

                <div className="flex justify-between items-center mb-10">

                    <h2 className="text-4xl font-black">

                        Carrito

                    </h2>

                    <button
                        onClick={() =>
                            setOpen(false)
                        }
                        className="text-2xl"
                    >

                        ✕

                    </button>

                </div>

                {/* PRODUCTOS */}

                <div className="space-y-6">

                    {

                        cart.map((producto, index) => (

                            <div
                                key={index}
                                className="bg-zinc-800 rounded-2xl p-4"
                            >

                                <div className="flex gap-4">

                                    <img
                                        src={`http://127.0.0.1:8000/storage/${producto.imagen}`}
                                        className="w-24 h-24 object-cover rounded-xl"
                                    />

                                    <div className="flex-1">

                                        <h3 className="font-bold text-xl mb-2">

                                            {producto.nombre}

                                        </h3>

                                        <p className="text-red-500 font-bold">

                                            $
                                            {producto.precio}

                                        </p>

                                    </div>

                                </div>

                                <button
                                    onClick={() =>
                                        removeFromCart(index)
                                    }
                                    className="mt-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl font-bold"
                                >

                                    Eliminar

                                </button>

                            </div>

                        ))

                    }

                </div>

                {/* TOTAL */}

                <div className="mt-10 border-t border-zinc-700 pt-8">

                    <div className="flex justify-between items-center mb-8">

                        <span className="text-2xl font-bold">

                            Total

                        </span>

                        <span className="text-4xl font-black text-red-500">

                            $
                            {total()}

                        </span>

                    </div>

                    <button
                        onClick={() => {

                            setOpen(false);

                            setOpenCheckout(true);

                        }}
                        className="w-full bg-red-500 hover:bg-red-600 transition py-5 rounded-2xl text-xl font-black"
                    >

                        Continuar Pedido

                    </button>

                </div>

            </div>

        </div>

    );

}