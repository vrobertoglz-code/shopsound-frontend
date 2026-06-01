import { useCart } from "../../store/cartStore";

export default function CartButton({
    setOpenCart
}) {

    const { cart } =
        useCart();

    return (

        <button
            onClick={() =>
                setOpenCart(true)
            }
            className="fixed bottom-8 right-8 bg-red-500 hover:bg-red-600 transition text-white px-6 py-4 rounded-full shadow-2xl z-50 font-bold"
        >

            Carrito
            {" "}
            (
            {cart.length}
            )

        </button>

    );

}