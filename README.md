🛒 React Product Listing App
A modern e-commerce frontend built with ReactJS, Tailwind CSS, and Axios that fetches products from the Fake API. Users can filter by category, filter by price, and view detailed product info with reviews.

🚀 Features
🗂 View product list (up to 10 products)

 Filter products by category

 Filter products by price range

 View full product details and reviews

 Smooth loading indicators and error handling

 Responsive design using Tailwind CSS



/src
  ├── App.jsx
  ├── components/
  │   ├── Navbar.jsx
  │   ├── ProductList.jsx
  │   ├── ProductDetail.jsx
  │   ├── CategoryFilter.jsx
  │   └── PriceFilter.jsx
  ├── index.css
  └── main.jsx


🧑‍💻 Technologies Used
ReactJS

Axios – for fetching API data

Tailwind CSS – for fast, responsive UI styling

Fake API – https://fakeapi.net/products, https://fakeapi.net/reviews


# Installation

# Install dependencies
npm install

# Run the app
npm run dev

⚙️ API Endpoints Used
GET /products – fetch all products

GET /products/:id – fetch individual product details

GET /reviews – fetch and filter reviews by productId


📌 Notes
Data is fetched from https://fakeapi.net – ensure CORS access or proxy setup if needed.

App loads 10 products only by default for performance.

Error handling and loading spinners improve user experience.

