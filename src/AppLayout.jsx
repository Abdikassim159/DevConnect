function AppLayout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="pt-16 md:pt-20"> {/* Add padding equal to navbar height */}
        {children}
      </main>
    </div>
  );
}
export default AppLayout