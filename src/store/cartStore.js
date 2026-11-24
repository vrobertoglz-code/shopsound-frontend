import { create } from "zustand";

const useCart = create((set, get) => ({

    cart: [],

    // AGREGAR AL CARRITO

    addToCart: (producto) => {

        set((state) => ({

            cart: [
                ...state.cart,
                {
                    ...producto,
                    cantidad: 1
                }
            ]

        }));

    },

    // ELIMINAR

    removeFromCart: (index) => {

        const nuevoCart =
            [...get().cart];

        nuevoCart.splice(index, 1);

        set({

            cart: nuevoCart

        });

    },

    // TOTAL

    total: () => {

        return get().cart.reduce(

            (acc, item) =>

                acc + Number(item.precio) * Number(item.cantidad || 1),

            0

        );

    }

}));

export { useCart };