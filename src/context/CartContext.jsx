import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const CartContext =
    createContext();

export function CartProvider({
    children
}) {

    const [cart, setCart] =
        useState([]);

    // CARGAR LOCALSTORAGE

    useEffect(() => {

        const carritoGuardado =
            localStorage.getItem("shopsound-cart");

        if (carritoGuardado) {

            setCart(
                JSON.parse(carritoGuardado)
            );

        }

    }, []);

    // GUARDAR LOCALSTORAGE

    useEffect(() => {

        localStorage.setItem(
            "shopsound-cart",
            JSON.stringify(cart)
        );

    }, [cart]);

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
            (item.precio * item.cantidad),

        0
    );

    return (

        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                total
            }}
        >

            {children}

        </CartContext.Provider>

    );

}

export const useCart = () =>
    useContext(CartContext);