import { NavLink } from 'react-router-dom';
import './Navbar.css';
import { useWalletContext } from '../context/WalletContext';

function Navbar() {

  const { account, connectWallet } = useWalletContext();


  function shortAddress(addr) {
    return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">NFT<span className="logo-accent">market</span></span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            Marketplace
          </NavLink>
          <NavLink to="/mint" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Crear
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Perfil
          </NavLink>
        </div>

        <div className="navbar-wallet">
          {account ? (
            <div className="wallet-connected">
              <span className="wallet-dot"></span>
              <span className="wallet-addr">{shortAddress(account)}</span>
            </div>
          ) : (
            <button 
              className="btn-connect"
              onClick={connectWallet}
            >
              Conectar wallet
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;