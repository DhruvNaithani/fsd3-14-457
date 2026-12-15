
import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-50 to-lime-100 p-8">

      <h1 className="text-3xl font-bold text-green-900 text-center mb-2">
        Our Products
      </h1>

      <p className="text-center text-green-700 mb-8">
        Total {products.length} Products Found
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">

        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden p-4
            hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-green-100"
          >

            <div className="bg-gradient-to-br from-green-100 to-lime-50 rounded-xl p-4">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-44 object-contain"
              />
            </div>

            <div className="mt-4">
              <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h2>

              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-green-700">
                  ${item.price}
                </span>

                <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                  ⭐ {item.rating}
                </span>
              </div>

              <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-medium transition-colors">
                View Product
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Products;
