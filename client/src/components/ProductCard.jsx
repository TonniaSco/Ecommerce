import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  let imagePath;
  try {
    imagePath = new URL(`../assets/${product.image}`, import.meta.url).href;
  } catch {
    imagePath = "https://via.placeholder.com/150"; // fallback
  }

  return (
    <div className="bg-white border border-pink-200 rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col max-w-sm mx-auto h-full">
      <img
        src={imagePath}
        alt={product.name}
        className="rounded-xl object-cover h-40 w-full mb-3"
      />
      <h3 className="text-xl font-semibold text-pink-700 mb-1">
        {product.name}
      </h3>
      <p className="text-gray-600 italic mb-2">{product.description}</p>
      <p className="text-green-700 font-bold mb-3">
        ${product.price.toFixed(2)}
      </p>
      <button
        className="mt-auto bg-pink-600 text-white py-2 px-4 rounded-full hover:bg-pink-700 transition"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
