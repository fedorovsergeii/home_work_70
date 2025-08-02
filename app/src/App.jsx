
import './App.css'
import { createBrowserRouter, RouterProvider} from "react-router";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Layout from "./components/Layout.jsx";
import Products from "./pages/Products.jsx";
import Product from "./pages/Product.jsx";
import Basket from "./pages/Basket.jsx";
import Contact from "./pages/Contact.jsx";
import Order from "./pages/Order.jsx";
import OrderSuccessful from "./pages/OrderSuccessful.jsx";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        {path: "", element: <Home />,},
        {path: "products", element: <Products />,},
        {path: "products/:productId", element: < Product />,},
        {path: "contact", element: <Contact />,},
        {path: "basket", element: <Basket />,},
        {path: "order", element: <Order />,},
        {path: "orderSuccessful/:orderId", element: <OrderSuccessful />},
        {path: "*", element: <NotFound />,},
      ]
    },

  ]
)

const App = () =>  <RouterProvider router={router}/>;

export default App;
