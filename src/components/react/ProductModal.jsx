export default function ProductModal({
    producto,
    open,
    setOpen
}) {

    if (!open || !producto)
        return null;

    return (

        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">

            <div className="bg-zinc-900 rounded-3xl max-w-4xl w-full overflow-hidden">

                <div className="grid md:grid-cols-2">

                    {/* IMAGEN */}

                    <img
                        src={`http://127.0.0.1:8000/storage/${producto.imagen}`}
                        className="w-full h-full object-cover"
                    />

                    {/* INFO */}

                    <div className="p-8 text-white">

                        <h2 className="text-4xl font-black mb-6">

                            {producto.nombre}

                        </h2>

                        <p className="text-zinc-400 text-lg mb-6">

                            {producto.descripcion}

                        </p>

                        <p className="mb-4">

                            Stock:
                            {" "}
                            <span className="font-bold">

                                {producto.stock}

                            </span>

                        </p>

                        <p className="text-5xl font-black text-red-500 mb-10">

                            $
                            {producto.precio}

                        </p>

                        <button
                            onClick={() =>
                                setOpen(false)
                            }
                            className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-2xl font-bold"
                        >

                            Cerrar

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}