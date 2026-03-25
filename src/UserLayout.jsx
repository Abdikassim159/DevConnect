import React from "react";
import Navbar from "./Navbar";

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}