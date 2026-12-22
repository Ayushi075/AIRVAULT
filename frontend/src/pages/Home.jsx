import Button from '../components/Button';
import Input from '../components/Input';
import { useState } from 'react';

function Home() {
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">

      <section className="text-center py-24 px-6">

        <h1 className="text-4xl md:text-6xl font-bold text-blue-950 mb-5">
          Welcome to AirVault
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Your trusted storage solution.
        </p>

        <div className="max-w-md mx-auto text-left">
          <Input
            label="Your Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Button onClick={() => alert(`Welcome ${name}!`)}>
            Get Started
          </Button>
        </div>

      </section>

    </div>
  );
}

export default Home;