// import React from 'react';

// function ProductDetail({ product, onBack }) {
//   if (!product) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-gray-600">Loading product details...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-md p-6 animate-fade-in"> {/* Added fade-in animation */}
//       <button
//         onClick={onBack}
//         className="mb-6 px-5 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-300 flex items-center"
//       >
//         <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
//         Back to Products
//       </button>

//       <div className="flex flex-col md:flex-row gap-8">
//         <div className="md:w-1/2 flex justify-center items-center p-4 bg-gray-100 rounded-lg"> {/* Added styling for image container */}
//           <img src={product.image} alt={product.title} className="max-w-full max-h-96 object-contain rounded-md shadow-sm" />
//         </div>
//         <div className="md:w-1/2">
//           <h2 className="text-3xl font-bold mb-2 text-gray-900">{product.title}</h2>
//           <p className="text-gray-700 text-xl font-semibold mb-2">${product.price ? product.price.toFixed(2) : 'N/A'}</p>
//           <p className="text-gray-600 mb-4">Category: <span className="font-medium text-blue-700">{product.category}</span></p>
//           <p className="text-gray-800 mb-4 leading-relaxed border-t pt-4 mt-4 border-gray-200">{product.description}</p>

//           {product.rating && (
//             <div className="mb-4 flex items-center text-gray-700">
//               <span className="font-semibold mr-2">Rating:</span>
//               <span className="flex items-center">
//                 {product.rating.rate} / 5
//                 <svg className="w-5 h-5 text-yellow-500 ml-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.725c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"></path></svg>
//                 <span className="ml-2 text-sm text-gray-500">({product.rating.count} reviews)</span>
//                  </span>
//             </div>
//           )}

//           {/* This part depends on if the fake API returns 'specifications' */}
//           {product.specifications && Object.keys(product.specifications).length > 0 && (
//             <div className="mb-4">
//               <h3 className="text-xl font-semibold mb-2 mt-6 border-b pb-2 text-gray-800">Specifications:</h3>
//               <ul className="list-disc list-inside space-y-1 text-gray-700">
//                 {Object.entries(product.specifications).map(([key, value]) => (
//                   <li key={key}><span className="font-medium capitalize">{key}:</span> {value}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           <h3 className="text-xl font-semibold mb-2 mt-6 border-b pb-2 text-gray-800">Customer Reviews:</h3>
//           {product.reviews && product.reviews.length > 0 ? (
//             <div className="space-y-4 max-h-60 overflow-y-auto pr-2"> {/* Added max-height and overflow for scrollable reviews */}
//               {product.reviews.map((review) => (
//                 <div key={review.id} className="bg-gray-50 p-4 rounded-md shadow-sm border border-gray-100">
//                  <p className="font-semibold text-gray-800 flex items-center">
//                     {review.user}
//                     <span className="ml-3 text-sm text-gray-500">Rating: {review.rating} / 5</span>
//                     <span className="flex text-yellow-500 ml-1">
//                       {Array(review.rating).fill().map((_, i) => (
//                         <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.92 8.725c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"></path></svg>
//                       ))}
//                     </span>
//                   </p>
//                   <p className="text-gray-700 mt-2">{review.comment}</p>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p className="text-gray-600 italic">No reviews yet for this product. Be the first to review!</p>
//               )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetail;


import React from 'react';

const ProductDetail = ({ product, onBack }) => {
  const DEFAULT_IMAGE = "/pic1.jpg";

  if (!product) return null;

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-300"
      >
        Back to Products
      </button>
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={product.image || DEFAULT_IMAGE}
          alt={product.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = DEFAULT_IMAGE;
          }}
          className="max-w-full max-h-96 object-contain rounded-md shadow-sm"
        />
        <div>
          <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-lg font-semibold text-green-600 mb-2">${product.price}</p>
          <p className="text-sm text-gray-500">Category: {product.category}</p>
          <div className="mt-4">
            <h3 className="font-semibold">Rating:</h3>
            <p>{product.rating?.rate} ⭐ ({product.rating?.count} reviews)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
