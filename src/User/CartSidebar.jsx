import { useCart } from "../context/CartContext"

const CartSidebar = () => {
  const {
    cart,
    isOpen,
    setIsOpen,
    updateQty,
    removeItem,
    total,
    clearCart,
  } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* OVERLAY */}
      <div
        className="flex-1 bg-black/40"
        onClick={() => setIsOpen(false)}
      />

      {/* SIDEBAR */}
      <div className="w-96 bg-white p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Cart</h2>

        {cart.length === 0 && (
          <p className="text-gray-500">Cart is empty</p>
        )}

        {cart.map((item, i) => (
          <div
            key={i}
            className="flex gap-3 mb-4 border-b pb-3"
          >
            {item.image && (
              <img
                src={item.image}
                className="h-12 w-12 rounded object-cover"
              />
            )}

            <div className="flex-1">
              <p className="font-medium">
                {item.name} ({item.size})
              </p>
              <p className="text-sm">₹{item.price}</p>

              <div className="flex gap-2 mt-1">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) =>
                    updateQty(i, +e.target.value)
                  }
                  className="w-16 border px-2"
                />
                <button
                  onClick={() => removeItem(i)}
                  className="text-red-600 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <div className="text-lg font-semibold mt-4">
              Total: ₹{total}
            </div>

            <button
              onClick={() => {
                alert("Order Placed!")
                clearCart()
                setIsOpen(false)
              }}
              className="bg-green-600 text-white w-full py-2 rounded mt-4"
            >
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default CartSidebar
