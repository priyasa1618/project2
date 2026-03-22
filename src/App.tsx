import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { DogGallery } from './pages/DogGallery';
import CatGallery from './pages/CatGallery';
import './App.css';

function Home() {
  return <div className="p-8 text-xl">Welcome to the Dog & Cat App!</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
  <Link to="/">Home</Link>
  <Link to="/dogs">Dog Gallery</Link>
  <Link to="/cats">Cat Gallery</Link>
</nav>

      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dogs" element={<DogGallery />} />
        <Route path="/cats" element={<CatGallery />} />
      </Routes>
    </BrowserRouter>
  );
}