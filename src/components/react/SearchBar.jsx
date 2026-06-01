import { useState } from "react";
import CheckoutModal from "./CheckoutModal";

export default function SearchBar({
    productos
}) {

    const [busqueda, setBusqueda] =
        useState("");

    const [cart, setCart] =
        useState([]);

    const [openCart, setOpenCart] =
        useState(false);

    const [openCheckout, setOpenCheckout] =
        useState(false);

    // AGREGAR PRODUCTO

    const addToCart = (producto) => {

        const existe =
            cart.find(
                item => item.id === producto.id
            );

        if (existe) {

            setCart(
                cart.map(item =>

                    item.id === producto.id
                        ? {
                            ...item,
                            cantidad:
                                item.cantidad + 1
                        }
                        : item
                )
            );

        } else {

            setCart([
                ...cart,
                {
                    ...producto,
                    cantidad: 1
                }
            ]);

        }

        // ABRIR CARRITO

        setOpenCart(true);

    };

    // ELIMINAR

    const removeFromCart = (id) => {

        setCart(
            cart.filter(
                item => item.id !== id
            )
        );

    };

    // TOTAL

    const total = cart.reduce(

        (acc, item) =>

            acc +
            (Number(item.precio) * item.cantidad),

        0
    );

    // CONTADOR

    const totalProductos = cart.reduce(

        (acc, item) =>

            acc + item.cantidad,

        0
    );

    // FILTRO

    const productosFiltrados =
        productos.filter(producto =>

            producto.nombre
                .toLowerCase()
                .includes(
                    busqueda.toLowerCase()
                )
        );

    return (

        <div className="relative">

            {/* BOTON CARRITO */}

            <button
                onClick={() =>
                    setOpenCart(true)
                }
                className="fixed bottom-8 right-8 z-40 bg-red-500 hover:bg-red-600 w-20 h-20 rounded-full shadow-2xl flex items-center justify-center text-white text-3xl"
            >

                🛒

                {

                    totalProductos > 0 && (

                        <span className="absolute -top-2 -right-2 bg-white text-black text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">

                            {totalProductos}

                        </span>

                    )

                }

            </button>

            {/* OVERLAY */}

            {

                openCart && (

                    <div
                        onClick={() =>
                            setOpenCart(false)
                        }
                        className="fixed inset-0 bg-black/70 z-40"
                    />

                )

            }

            {/* BUSCADOR */}

            <div className="mb-10">

                <input
                    type="text"
                    placeholder="Buscar productos..."
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-6 py-4 text-white text-xl focus:outline-none focus:border-red-500"
                    value={busqueda}
                    onChange={(e) =>
                        setBusqueda(e.target.value)
                    }
                />

            </div>

            {/* GRID */}

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                {productosFiltrados.map(producto => (

                    <div
                        key={producto.id}
                        className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-red-500 transition"
                    >

                        <img
                            src={
                                producto.imagen
                                ? `http://127.0.0.1:8000/storage/${producto.imagen}`
                                : "https://images.unsplash.com/photo-1511379938547-c1f69419868d"
                            }
                            className="h-72 w-full object-cover"
                        />

                        <div className="p-6">

                            <p className="text-red-500 text-sm font-bold mb-2">

                                {
                                    producto.categoria?.nombre ??
                                    "General"
                                }

                            </p>

                            <h3 className="text-2xl font-black mb-3 text-white">

                                {producto.nombre}

                            </h3>

                            <p className="text-zinc-400 mb-6">

                                {
                                    producto.descripcion ??
                                    "Producto profesional"
                                }

                            </p>

                            <p className="text-sm text-zinc-500 mb-4">

                                Stock disponible:
                                {" "}
                                <span className="font-bold text-white">

                                    {producto.stock}

                                </span>

                            </p>

                            <div className="flex flex-col gap-3">

                                <span className="text-3xl font-black text-red-500">

                                    ${producto.precio}

                                </span>

                                <div className="flex gap-3">

                                    <a
                                        href={`/productos/${producto.id}`}
                                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl font-bold text-white"
                                    >

                                        Ver Más

                                    </a>

                                    {

                                        producto.stock > 0 ? (

                                            <button
                                                onClick={() =>
                                                    addToCart(producto)
                                                }
                                                className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl font-bold text-white"
                                            >

                                                Agregar

                                            </button>

                                        ) : (

                                            <button
                                                disabled
                                                className="bg-red-900 px-4 py-2 rounded-xl font-bold text-white cursor-not-allowed"
                                            >

                                                Sin Stock

                                            </button>

                                        )

                                    }

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {/* SIDEBAR */}

            <div className={`fixed top-0 right-0 h-screen w-[420px] bg-zinc-950 border-l border-zinc-800 p-6 overflow-y-auto z-50 transition-transform duration-300 ${
                openCart
                    ? "translate-x-0"
                    : "translate-x-full"
            }`}>

                {/* HEADER */}

                <div className="flex justify-between items-center mb-8">

                    <h2 className="text-3xl font-black text-white">

                        Carrito

                    </h2>

                    <button
                        onClick={() =>
                            setOpenCart(false)
                        }
                        className="text-white text-3xl"
                    >

                        ✕

                    </button>

                </div>

                {

                    cart.length === 0 && (

                        <p className="text-zinc-400">

                            Carrito vacío

                        </p>

                    )

                }

                {/* PRODUCTOS */}

                <div className="space-y-6">

                    {

                        cart.map(item => (

                            <div
                                key={item.id}
                                className="bg-zinc-900 p-4 rounded-2xl"
                            >

                                <h3 className="text-xl font-bold text-white">

                                    {item.nombre}

                                </h3>

                                <p className="text-zinc-400">

                                    Cantidad:
                                    {" "}
                                    {item.cantidad}

                                </p>

                                <p className="text-red-500 font-bold">

                                    $
                                    {item.precio}

                                </p>

                                <button
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                    className="mt-3 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl text-white"
                                >

                                    Eliminar

                                </button>

                            </div>

                        ))

                    }

                </div>

                {/* TOTAL */}

                <div className="mt-10 border-t border-zinc-700 pt-6">

                    <h3 className="text-3xl font-black text-white mb-6">

                        Total:
                        {" "}
                        ${total}

                    </h3>

                    <button
                        onClick={() =>
                            setOpenCheckout(true)
                        }
                        className="w-full bg-red-500 hover:bg-red-600 py-4 rounded-2xl text-xl font-black text-white"
                    >

                        Finalizar Compra

                    </button>

                </div>

            </div>

            <CheckoutModal
                open={openCheckout}
                setOpen={setOpenCheckout}
                cart={cart}
                total={total}
            />

        </div>

    );

}