import React from "react";
import {
  createBrowserRouter,
  NavLink,
  RouterProvider,
  Outlet,
  BrowserRouter,
} from "react-router-dom";
import Accueil from "../pages/Accueil";
import Apropos from "../pages/Apropos";
import Contact from "../pages/Contact";
import Produits from "../pages/Produits/Produits";
import DetailsProduits from "../pages/Produits/DetailsProduits";
import "./Header.css";

export default function Header() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Accueil />,
        },
        {
          path: "Apropos",
          element: <Apropos />,
        },
        {
          path: "Produits",
          element: <Produits />,
        },
        {
          path: "Produits/:id",
          element: <DetailsProduits />,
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
            Accueil
          </NavLink>
          <NavLink to="Produits" className="nav-link">
            Produits
          </NavLink>
          <NavLink to="Apropos" className="nav-link">
            Apropos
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
