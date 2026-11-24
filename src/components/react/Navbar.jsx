import { useEffect } from "react";
import { useProducts } from "../../store/useProducts";

export default function Navbar() {

    const {
        categorias,
        marcas,
        categoriaFiltro,
        marcaFiltro,
        cargarCategorias,
        cargarMarcas,
        setCategoriaFiltro,
        setMarcaFiltro,
        cargarProductos
    } = useProducts();

    useEffect(() => {
        cargarCategorias();
        cargarMarcas();
    }, [cargarCategorias, cargarMarcas]);

    const buildFilterQuery = (
        categoriaId,
        marcaId
    ) => {
        let filtro = "";

        if (categoriaId) {
            filtro += `?categoria_id=${categoriaId}`;
        }

        if (marcaId) {
            filtro += filtro
                ? `&marca_id=${marcaId}`
                : `?marca_id=${marcaId}`;
        }

        return filtro;
    };

    const handleCategoriaClick = (categoriaId) => {
        setCategoriaFiltro(categoriaId);

        const filtro = buildFilterQuery(
            categoriaId,
            marcaFiltro
        );

        if (window.location.pathname !== "/productos") {
            window.location.href = `/productos${filtro}`;
            return;
        }

        cargarProductos(filtro);
        document.querySelector("#productos")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    const handleMarcaClick = (marcaId) => {
        setMarcaFiltro(marcaId);

        const filtro = buildFilterQuery(
            categoriaFiltro,
            marcaId
        );

        if (window.location.pathname !== "/productos") {
            window.location.href = `/productos${filtro}`;
            return;
        }

        cargarProductos(filtro);
        document.querySelector("#productos")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    const handleClearCategoria = () => {
        setCategoriaFiltro("");

        const filtro = buildFilterQuery(
            "",
            marcaFiltro
        );

        if (window.location.pathname !== "/productos") {
            window.location.href =
                filtro ? `/productos${filtro}` : "/productos";
            return;
        }

        cargarProductos(filtro);
        document.querySelector("#productos")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    const handleClearMarca = () => {
        setMarcaFiltro("");

        const filtro = buildFilterQuery(
            categoriaFiltro,
            ""
        );

        if (window.location.pathname !== "/productos") {
            window.location.href =
                filtro ? `/productos${filtro}` : "/productos";
            return;
        }

        cargarProductos(filtro);
        document.querySelector("#productos")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    return (

        <header className="bg-zinc-800 text-white sticky top-0 z-50 shadow-lg">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center justify-between h-20">

                    {/* LOGO */}

                    <a
                        href="/"
                        className="flex items-center gap-3"
                    >

                        <span
                            aria-label="ItaGames"
                            className="relative flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-red-500 bg-zinc-950 shadow-[0_0_18px_rgba(239,68,68,0.35)]"
                        >

                            <svg
                                viewBox="0 0 48 48"
                                className="h-9 w-9 text-zinc-100"
                                aria-hidden="true"
                            >
                                <path
                                    d="M14.2 14.8h19.6c5.2 0 9.4 4.2 9.4 9.4v3.3c0 4.2-5.2 6.1-7.8 2.8l-2.8-3.5H15.4l-2.8 3.5c-2.6 3.3-7.8 1.4-7.8-2.8v-3.3c0-5.2 4.2-9.4 9.4-9.4Z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M15 20.5v7M11.5 24h7"
                                    fill="none"
                                    stroke="#18181b"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                />
                                <circle cx="32" cy="21.5" r="1.5" fill="#ef4444" />
                                <circle cx="36" cy="25.5" r="1.5" fill="#ef4444" />
                            </svg>

                            <span className="absolute text-lg font-black leading-none text-red-500">
                                I
                            </span>
                        </span>

                        <span className="text-3xl font-black">

                            ItaGames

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

                            <div className="absolute top-full left-0 hidden group-hover:block bg-zinc-900 border border-zinc-700 rounded-2xl w-64 shadow-2xl overflow-hidden">

                                <button
                                    className="block w-full text-left px-5 py-3 hover:bg-zinc-800 font-bold text-red-500"
                                    onClick={handleClearCategoria}
                                >
                                    Todas las categorías
                                </button>

                                {

                                    categorias.map(categoria => (

                                        <button
                                            key={categoria.id}
                                            className="block w-full text-left px-5 py-3 hover:bg-zinc-800"
                                            onClick={() => handleCategoriaClick(categoria.id)}
                                        >
                                            {categoria.nombre}
                                        </button>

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

                            <div className="absolute top-full left-0 hidden group-hover:block bg-zinc-900 border border-zinc-700 rounded-2xl w-64 shadow-2xl overflow-hidden">

                                <button
                                    className="block w-full text-left px-5 py-3 hover:bg-zinc-800 font-bold text-red-500"
                                    onClick={handleClearMarca}
                                >
                                    Todas las marcas
                                </button>

                                {

                                    marcas.map(marca => (

                                        <button
                                            key={marca.id}
                                            className="block w-full text-left px-5 py-3 hover:bg-zinc-800"
                                            onClick={() => handleMarcaClick(marca.id)}
                                        >
                                            {marca.nombre}
                                        </button>

                                    ))

                                }

                            </div>

                        </div>

                        <a
                            href="/contacto"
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