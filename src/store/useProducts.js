import { create } from "zustand";

const API_URL = "http://127.0.0.1:8000/api";

const useProducts = create((set, get) => ({
    productos: [],
    categorias: [],
    marcas: [],
    categoriaFiltro: "",
    marcaFiltro: "",

    cargarProductos: async (filtro = "") => {
        const response = await fetch(`${API_URL}/productos${filtro}`);
        const data = await response.json();

        set({ productos: data });
    },

    cargarCategorias: async () => {
        const response = await fetch(`${API_URL}/categorias`);
        const data = await response.json();

        set({ categorias: data });
    },

    cargarMarcas: async () => {
        const response = await fetch(`${API_URL}/marcas`);
        const data = await response.json();

        set({ marcas: data });
    },

    setCategoriaFiltro: (categoriaId) => {
        set({ categoriaFiltro: categoriaId });
    },

    setMarcaFiltro: (marcaId) => {
        set({ marcaFiltro: marcaId });
    },

    limpiarFiltros: () => {
        set({ categoriaFiltro: "", marcaFiltro: "" });
    }
}));

export { useProducts };