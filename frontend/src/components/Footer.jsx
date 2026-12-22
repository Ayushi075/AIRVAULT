/*
import { Link } from 'react-router-dom';

function Footer() {
  return */
    {/*<footer className="bg-blue-950 text-white py-10 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {/* Brand 
        <div>
          <h2 className="text-2xl font-bold mb-3">AirVault</h2>
          <p className="text-gray-300">
            Your trusted storage solution.
          </p>
        </div>

        {/* Quick Links 
        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>

          <div className="flex flex-col gap-2">
            <Link to="/" className="hover:text-blue-300">Home</Link>
            <Link to="/about" className="hover:text-blue-300">About</Link>
            <Link to="/services" className="hover:text-blue-300">Services</Link>
            <Link to="/contact" className="hover:text-blue-300">Contact</Link>
          </div>
        </div>

        {/* Business Details 
        <div>
          <h3 className="font-bold mb-3">Business Details</h3>
          <p>Guildford</p>
          <p>ABN: [Insert official ABN]</p>
        </div>

      </div>

      <div className="text-center mt-8 border-t border-gray-600 pt-5">
        © {new Date().getFullYear()} AirVault. All Rights Reserved.
      </div>

    </footer>*/}
/*  );
}

export default Footer; */


import { Link } from 'react-router-dom';

function Footer() {

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <footer className="bg-blue-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Air<span className="text-blue-400">Vault</span>
            </h2>

            <p className="text-gray-300 leading-7">
              Your trusted storage solution.
              Secure, convenient and reliable
              storage services for your needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-5">
              Contact Us
            </h3>

            <div className="space-y-3 text-gray-300">
              <p>Location: Guildford</p>
              <p>Phone: [Business Phone]</p>
              <p>Email: [Business Email]</p>
            </div>
          </div>

          {/* Business Details */}
          <div>
            <h3 className="text-lg font-bold mb-5">
              Business Details
            </h3>

            <p className="text-gray-300 mb-3">
              AirVault
            </p>

            <p className="text-gray-300">
              ABN: [Official ABN]
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-blue-800 mt-12 pt-6 text-center">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} AirVault.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
