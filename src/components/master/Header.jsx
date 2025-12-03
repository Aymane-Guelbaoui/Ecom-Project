import React from "react";
import {
  createBrowserRouter,
  NavLink,
  RouterProvider,
  Outlet,
  BrowserRouter,
} from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/Products/ProductDetails";
import FeaturedDetails from "../sections/Featured/FeaturedDetails";
import "./Header.css";

export default function Header() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "About",
          element: <About />,
        },
        {
          path: "Products",
          element: <Products />,
        },
        {
          path: "Products/:id",
          element: <ProductDetails />,
        },
        {
          path: "Featured/:id",
          element: <FeaturedDetails />,
        },
        {
          path: "Contact",
          element: <Contact />,
        },
      ],
    },
  ]);

  function Layout() {
    return (
      <div className="container-flex" >
        <nav className="nav justify-content-end py-4 p-5">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="Products" className="nav-link">
            Products
          </NavLink>
          <NavLink to="About" className="nav-link">
            About
          </NavLink>
          <NavLink to="Contact" className="nav-link">
            Contact
          </NavLink>
        </nav>
        <div className="container-flex">
          <Outlet />
        </div>
      </div>
    );
  }

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}
