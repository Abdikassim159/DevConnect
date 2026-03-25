// src/Layout.jsx
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  const location = useLocation();

  // Hide footer on any /profile route (including nested)
  const hideFooter = location.pathname.startsWith("/profile");

  return (
    <>
      <Navbar />
      <main>{children}</main>
      {!hideFooter && <Footer />}
    </>
  );
}