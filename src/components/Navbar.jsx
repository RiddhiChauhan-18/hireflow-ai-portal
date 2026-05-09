function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-5 absolute top-0 left-0 z-50">
      
      <h1 className="text-2xl font-bold text-blue-700">
        HireFlow
      </h1>

      <div className="hidden md:flex gap-6 text-gray-700 font-medium">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">About</a>
        <a href="#">Apply</a>
      </div>
    </nav>
  );
}

export default Navbar;