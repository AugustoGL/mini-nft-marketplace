import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Marketplace from './pages/Marketplace';
import MintNFT from './pages/MintNFT';
import Profile from './pages/Profile';
import { WalletProvider } from './context/WalletContext';
import './App.css';

function App() {
  return (
        <WalletProvider>
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Marketplace />} />
            <Route path="/mint" element={<MintNFT />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
    </WalletProvider>
  );
}

export default App;