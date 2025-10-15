import { createBrowserRouter } from "react-router";

// Layouts
import MainLayout from "@/Layout/MainLayout/MainLayout";
import AuthLayout from "@/Layout/AuthLayout/AuthLayout";

// Pages
import Home from "@/pages/Home/Home";
import Admin from "@/pages/Admin/Admin";
import Cart from "@/pages/Cart/Cart";
import Category from "@/pages/Category/Category";
import ProductDetails from "@/pages/ProductDetails/ProductDetails";
import NotFound from "@/pages/NotFound/NotFound";
import Register from "@/pages/Register/Register";
import Login from "@/pages/Login/Login";

// Utils
import authMiddleware from "@/routes/middlewares/authMiddleware";
import performanceMiddleware from "@/routes/middlewares/performanceMiddleware";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        Component: MainLayout,
        children: [
          {
            index: true,
            Component: Home,
          },
          {
            path: "admin",
            Component: Admin,
            loader: () => {
              console.log("Loader");
            },
            middleware: [authMiddleware, performanceMiddleware],
          },
          {
            path: "cart",
            Component: Cart,
          },
          {
            path: "category",
            Component: Category,
          },
          {
            path: "product-details/:id",
            Component: ProductDetails,
            loader: async (params) => {
              // for (let i = 0; i < 100000; i++) {
              //   console.log("🚀 ~ i:", i);
              // }
              console.log("🚀 ~ params:", params);
            },
          },
          {
            path: "register",
            Component: Register,
          },
          {
            path: "login",
            Component: Login,
          },
          {
            path: "*",
            Component: NotFound,
          },
        ],
      },
    ],
  },
]);

export default router;
