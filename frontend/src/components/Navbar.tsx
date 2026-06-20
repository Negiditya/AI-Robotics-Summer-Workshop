const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          <span className="text-orange-500">Kid</span>
          <span className="text-pink-500">rove</span>
        </h1>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#details" className="hover:text-orange-500">
            Details
          </a>

          <a href="#outcomes" className="hover:text-orange-500">
            Outcomes
          </a>

          <a href="#faq" className="hover:text-orange-500">
            FAQ
          </a>
        </nav>

        <a
          href="#register"
          className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition"
        >
          Enroll Now
        </a>
      </div>
    </header>
  );
};

export default Navbar;
