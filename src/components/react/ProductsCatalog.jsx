import { useEffect, useState } from "react";

import CartButton from "./CartButton.jsx";
import CartSidebar from "./CartSidebar.jsx";
import CheckoutModal from "./CheckoutModal.jsx";
import ProductModal from "./ProductModal.jsx";

import { useCart } from "../../store/cartStore";

export default function ProductsCatalog() {

    const [productos, setProductos] =
        useState([]);

    const [categorias, setCategorias] =
        useState([]);

    const [marcas, setMarcas] =
        useState([]);

    const [categoriaFiltro, setCategoriaFiltro] =
        useState("");

    const [marcaFiltro, setMarcaFiltro] =
        useState("");

    const [openCart, setOpenCart] =
        useState(false);

    const [openCheckout, setOpenCheckout] =
        useState(false);

    const [openProduct, setOpenProduct] =
        useState(false);

    const [
        productoSeleccionado,
        setProductoSeleccionado
    ] = useState(null);

    const {
        cart,
        addToCart,
        total
    } = useCart();

    // CARGAR DATOS

    useEffect(() => {

        fetch(
            "http://127.0.0.1:8000/api/productos"
        )
            .then(res => res.json())
            .then(data =>
                setProductos(data)
            );

        fetch(
            "http://127.0.0.1:8000/api/categorias"
        )
            .then(res => res.json())
            .then(data =>
                setCategorias(data)
            );

        fetch(
            "http://127.0.0.1:8000/api/marcas"
        )
            .then(res => res.json())
            .then(data =>
                setMarcas(data)
            );

    }, []);

    // FILTRAR PRODUCTOS

    const productosFiltrados =
        productos.filter(producto => {

            const categoriaOk =
                categoriaFiltro === ""
                ||
                producto.categoria_id ==
                categoriaFiltro;

            const marcaOk =
                marcaFiltro === ""
                ||
                producto.marca_id ==
                marcaFiltro;

            return categoriaOk && marcaOk;

        });

    return (

        <section className="bg-zinc-950 min-h-screen text-white py-24">

            <div className="max-w-7xl mx-auto px-6">

                {/* TITULO */}

                <div className="mb-16">

                    <p className="text-red-500 font-bold mb-3">

                        CATÁLOGO

                    </p>

                    <h1 className="text-6xl font-black mb-4">

                        Productos

                    </h1>

                </div>

                {/* FILTROS */}

                <div className="grid md:grid-cols-2 gap-6 mb-16">

                    {/* CATEGORIAS */}

                    <select
                        value={categoriaFiltro}
                        onChange={(e) =>
                            setCategoriaFiltro(
                                e.target.value
                            )
                        }
                        className="bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4"
                    >

                        <option value="">
                            Todas las categorías
                        </option>

                        {

                            categorias.map(categoria => (

                                <option
                                    key={categoria.id}
                                    value={categoria.id}
                                >

                                    {categoria.nombre}

                                </option>

                            ))

                        }

                    </select>

                    {/* MARCAS */}

                    <select
                        value={marcaFiltro}
                        onChange={(e) =>
                            setMarcaFiltro(
                                e.target.value
                            )
                        }
                        className="bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4"
                    >

                        <option value="">
                            Todas las marcas
                        </option>

                        {

                            marcas.map(marca => (

                                <option
                                    key={marca.id}
                                    value={marca.id}
                                >

                                    {marca.nombre}

                                </option>

                            ))

                        }

                    </select>

                </div>

                {/* PRODUCTOS */}

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {

                        productosFiltrados.map(producto => (

                            <div
                                key={producto.id}
                                className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800"
                            >

                                {/* IMAGEN */}

                                <img
                                    src={`http://127.0.0.1:8000/storage/${producto.imagen}`}
                                    className="w-full h-64 object-cover"
                                />

                                {/* INFO */}

                                <div className="p-6">

                                    <h2 className="text-2xl font-black mb-3">

                                        {producto.nombre}

                                    </h2>

                                    <p className="text-zinc-400 mb-4 line-clamp-3">

                                        {producto.descripcion}

                                    </p>

                                    {/* STOCK */}

                                    <p className="text-zinc-500 mb-5">

                                        Stock disponible:
                                        {" "}

                                        <span className="text-white font-bold">

                                            {producto.stock}

                                        </span>

                                    </p>

                                    {/* PRECIO */}

                                    <div className="flex justify-between items-center mb-6">

                                        <span className="text-3xl font-black text-red-500">

                                            $
                                            {producto.precio}

                                        </span>

                                    </div>

                                    {/* BOTONES */}

                                    <div className="flex gap-3">

                                        {/* VER MÁS */}

                                        <button
                                            onClick={() => {

                                                setProductoSeleccionado(
                                                    producto
                                                );

                                                setOpenProduct(true);

                                            }}
                                            className="flex-1 bg-zinc-800 hover:bg-zinc-700 transition py-3 rounded-2xl font-bold"
                                        >

                                            Ver más

                                        </button>

                                        {/* AGREGAR */}

                                        {

                                            producto.stock > 0 ? (

                                                <button
                                                    onClick={() =>
                                                        addToCart(producto)
                                                    }
                                                    className="flex-1 bg-red-500 hover:bg-red-600 transition py-3 rounded-2xl font-bold"
                                                >

                                                    Agregar

                                                </button>

                                            ) : (

                                                <button
                                                    disabled
                                                    className="flex-1 bg-red-900 py-3 rounded-2xl font-bold cursor-not-allowed"
                                                >

                                                    Sin stock

                                                </button>

                                            )

                                        }

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

            {/* BOTON CARRITO */}

            <CartButton
                setOpenCart={setOpenCart}
            />

            {/* SIDEBAR */}

            <CartSidebar
                open={openCart}
                setOpen={setOpenCart}
                setOpenCheckout={setOpenCheckout}
            />

            {/* CHECKOUT */}

            <CheckoutModal
                open={openCheckout}
                setOpen={setOpenCheckout}
                cart={cart}
                total={total()}
            />

            {/* MODAL PRODUCTO */}

            <ProductModal
                producto={productoSeleccionado}
                open={openProduct}
                setOpen={setOpenProduct}
            />

        </section>

    );

}