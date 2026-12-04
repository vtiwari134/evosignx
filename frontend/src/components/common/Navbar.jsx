const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 border-b bg-white">
      <h1 className="text-4xl font-bold text-blue-600">
        eSign
      </h1>

      <div className="flex gap-10 text-gray-600">
        <a href="#">Help</a>
        <a href="#">Security</a>
        <a href="#">Contact Support</a>
      </div>

      <button className="bg-blue-700 text-white px-6 py-3 rounded-md font-semibold">
        Enterprise Portal
      </button>
    </nav>
  );
};

export default Navbar;