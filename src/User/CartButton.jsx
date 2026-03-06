import { useCart } from "../context/CartContext"

const CartButton = () => {
  const { cart, setIsOpen } = useCart()

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="relative text-xl"
    >
      🛒
      {cart.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 rounded-full">
          {cart.length}
        </span>
      )}
    </button>
  )
}

export default CartButton
