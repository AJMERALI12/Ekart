const products = [
  {
    id: 1,
    name: "Nike Shoes",
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  },
  {
    id: 3,
    name: "Headphones",
    price: "₹999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
  {
    id: 4,
    name: "AC",
    price: "₹45999",
    image: "https://m.media-amazon.com/images/I/51ayyOq4zeL._AC_UL480_FMwebp_QL65_.jpg",
  },


    {
    id: 5,
    name: "Smart TV",
    price: "₹32999",
    image: "https://m.media-amazon.com/images/I/81rKQb7MMXL._AC_SR480,440_.jpg",
  },
  {
    id: 6,
    name: "XIAOMI 17",
    price: "₹89998",
    image: "https://m.media-amazon.com/images/I/71i-QpTQVFL._AC_SY95_.jpg",
  },


];

export default function Products() {
  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="rounded-xl overflow-hidden shadow-lg bg-white"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-60 object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-bold">{item.name}</h2>

              <div className="flex justify-between items-center mt-3">
                <span className="text-xl font-semibold text-green-600">
                  {item.price}
                </span>

                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}