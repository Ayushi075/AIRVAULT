/*import { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-900">
          AirVault
        </Link>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-5 absolute md:static top-full left-0 w-full md:w-auto bg-white p-5 md:p-0 shadow-md md:shadow-none`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

          <a
            href="tel:+61000000000"
            className="bg-blue-900 text-white px-5 py-2 rounded-lg text-center"
          >
            Call Us
          </a>
        </div>

      </nav>
    </header>
  );
}

export default Header;*/


import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      <nav className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-[1fr_auto_1fr] items-center">

        {/* Logo - Left */}
        <NavLink to="/" className="text-3xl font-bold text-blue-950 justify-self-start">
          Air<span className="text-blue-600">Vault</span>
        </NavLink>

        {/* Navigation - Center */}
        <div className="hidden md:flex items-center justify-center gap-10">

          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `font-medium text-lg transition ${
                  isActive
                    ? 'text-blue-700 border-b-2 border-blue-700 pb-1'
                    : 'text-gray-700 hover:text-blue-700'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* Call Button - Right */}
        <a
          href="tel:+61000000000"
          className="hidden md:block justify-self-end bg-blue-900 text-white px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Call Us
        </a>

        {/* Mobile Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden col-start-3 justify-self-end text-3xl text-blue-950"
        >
          {menuOpen ? '×' : '☰'}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t p-6 flex flex-col gap-5">

          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 hover:text-blue-700"
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href="tel:+61000000000"
            className="bg-blue-900 text-white text-center py-3 rounded-lg"
          >
            Call Us
          </a>

        </div>
      )}

    </header>
  );
}

export default Header;
