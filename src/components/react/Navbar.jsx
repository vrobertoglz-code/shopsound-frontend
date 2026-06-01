import { useEffect, useState } from "react";

export default function Navbar() {

    const [categorias, setCategorias] =
        useState([]);

    const [marcas, setMarcas] =
        useState([]);

    useEffect(() => {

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

    return (

        <header className="bg-zinc-800 text-white sticky top-0 z-50 shadow-lg">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center justify-between h-20">

                    {/* LOGO */}

                    <a
                        href="/"
                        className="flex items-center gap-3"
                    >

                        <img
                            src="/logo.png"
                            alt="ShopSound"
                            className="w-12 h-12 object-contain"
                        />

                        <span className="text-3xl font-black">

                            ShopSound

                        </span>

                    </a>

                    {/* MENÚ */}

                    <nav className="flex items-center gap-8">

                        <a
                            href="/"
                            className="hover:text-red-500 transition"
                        >

                            Inicio

                        </a>

                        <a
                            href="/productos"
                            className="hover:text-red-500 transition"
                        >

                            Productos

                        </a>

                        {/* CATEGORÍAS */}

                        <div className="relative group">

                            <button
                                className="hover:text-red-500 transition"
                            >

                                Categorías ▼

                            </button>

                            <div className="absolute hidden group-hover:block bg-zinc-900 border border-zinc-700 rounded-2xl mt-3 w-64 shadow-2xl overflow-hidden">

                                <a
                                    href="/productos"
                                    className="block px-5 py-3 hover:bg-zinc-800 font-bold text-red-500"
                                >

                                    Todas las categorías

                                </a>

                                {

                                    categorias.map(categoria => (

                                        <a
                                            key={categoria.id}
                                            href={`/productos?categoria=${categoria.id}`}
                                            className="block px-5 py-3 hover:bg-zinc-800"
                                        >

                                            {categoria.nombre}

                                        </a>

                                    ))

                                }

                            </div>

                        </div>

                        {/* MARCAS */}

                        <div className="relative group">

                            <button
                                className="hover:text-red-500 transition"
                            >

                                Marcas ▼

                            </button>

                            <div className="absolute hidden group-hover:block bg-zinc-900 border border-zinc-700 rounded-2xl mt-3 w-64 shadow-2xl overflow-hidden">

                                <a
                                    href="/productos"
                                    className="block px-5 py-3 hover:bg-zinc-800 font-bold text-red-500"
                                >

                                    Todas las marcas

                                </a>

                                {

                                    marcas.map(marca => (

                                        <a
                                            key={marca.id}
                                            href={`/productos?marca=${marca.id}`}
                                            className="block px-5 py-3 hover:bg-zinc-800"
                                        >

                                            {marca.nombre}

                                        </a>

                                    ))

                                }

                            </div>

                        </div>

                        <a
                            href="#contacto"
                            className="hover:text-red-500 transition"
                        >

                            Contacto

                        </a>

                    </nav>

                </div>

            </div>

        </header>

    );

}