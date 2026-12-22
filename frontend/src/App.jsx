import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<h1 className="p-10">About AirVault</h1>} />
        <Route path="/services" element={<h1 className="p-10">Our Services</h1>} />
        <Route path="/contact" element={<h1 className="p-10">Contact AirVault</h1>} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;