import React from "react";
import AdminNavbar from "./AdminNavbar";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col pt-16"> {/* pt-16 because navbar is fixed */}
      <AdminNavbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}