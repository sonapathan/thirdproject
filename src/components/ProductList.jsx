
// const ProductList = ({ products, onSelectProduct }) => {
//   const DEFAULT_IMAGE = "/pic1.jpg";

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
//       {products.map((product) => (
//         <div
//           key={product.id}
//           className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
//           onClick={() => onSelectProduct(product.id)}
//         >
//           <img
//             src={product.image || DEFAULT_IMAGE}
//             alt={product.title}
//             onError={(e) => {
//               e.target.onerror = null;
//               e.target.src = DEFAULT_IMAGE;
//             }}
//             className="w-full h-48 object-contain p-4"
//           />
//           <div className="px-4 py-2">
//             <h2 className="text-lg font-semibold">{product.title}</h2>
//             <p className="text-sm text-gray-500">{product.category}</p>
//             <p className="text-md font-bold mt-1">${product.price}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ProductList;



import React from 'react';

const ProductList = ({ products, onSelectProduct }) => {
  const DEFAULT_IMAGE = "/fallback.jpg";

  // Array of manual image paths for first 10 products
  const manualImages = [
    "/pic01.jpg",
    "/pic02.jpg",
    "/pic03.jpg",
    "/pic04.jpg",
    "/pic9.jpg",
    "/pic8.jpg",
    "/pic7.jpg",
    "/pic6.jpg",
    "/pic5.jpg",
    "/pic011.jpg",
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {products.map((product, index) => {
        // Use manual image for first 10, else use product.image
        const imageSrc = index < 10 ? manualImages[index] : product.image;

        return (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
            onClick={() => onSelectProduct(product.id)}
          >
            <img
              src={imageSrc || DEFAULT_IMAGE}
              alt={product.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = DEFAULT_IMAGE;
              }}
              className="w-full h-48 object-contain p-4"
            />
            <div className="px-4 py-2">
              <h2 className="text-lg font-semibold">{product.title}</h2>
              <p className="text-sm text-gray-500">{product.category}</p>
              <p className="text-md font-bold mt-1">${product.price}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
