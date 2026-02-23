import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout";
import Home from "../pages/home";
import Shop from "../pages/shop";
import NotFound from "../pages/notFound";
import About from "../pages/about";
import Journal from "../pages/journal";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "about", element: <About /> },
      { path: "journal", element: <Journal /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
