import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PetList from './pages/PetList';
import PetDetails from './pages/PetDetails';
import Donate from './pages/Donate';
import Blog from './pages/Blog';
import ThenAndNow from './pages/ThenAndNow';
import Contact from './pages/Contact';
import Foster from './pages/Foster';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="container py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pets" element={<PetList />} />
            <Route path="/pets/:id" element={<PetDetails />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/then-and-now" element={<ThenAndNow />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/foster" element={<Foster />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;