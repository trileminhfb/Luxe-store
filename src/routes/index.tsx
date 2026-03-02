import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/layout-client";
import Home from "../pages/client/home";
import Shop from "../pages/client/shop";
import NotFound from "../pages/client/notFound";
import About from "../pages/client/about";
import Journal from "../pages/client/journal";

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
