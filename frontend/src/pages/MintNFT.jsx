import { useState } from 'react';
import './MintNFT.css';
import { useWalletContext } from '../context/WalletContext';

function MintNFT() {
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const { contract } = useWalletContext();

  async function handleMint(e) {
    e.preventDefault();
    if (!url || !name) {
      setStatus({ type: 'danger', msg: 'Completá todos los campos.' });
      return;
    }
    try {
      if (!contract) {
        setStatus({ type: 'danger', msg: 'Conectá tu wallet primero.' });
        return;
      }
      setLoading(true);
      const tx = await contract.mintNFT(url);
      await tx.wait();
      setStatus({ type: 'success', msg: `NFT "${name}" minteado con éxito!` });
      setUrl('');
      setName('');
    } catch (err) {
      console.error(err);
      setStatus({ type: 'danger', msg: 'Error al mintear el NFT.' });
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="mint-page">
      <div className="page-header">
        <h1 className="page-title">Crear <span>NFT</span></h1>
        <p className="page-subtitle">Minteá tu NFT en la blockchain</p>
      </div>

      <div className="mint-layout">
        <div className="mint-preview-col">
          <div className="mint-preview">
            {url ? (
              <img src={url} alt="preview" className="preview-img" onError={e => e.target.style.display = 'none'} />
            ) : (
              <div className="preview-placeholder">
                <span className="preview-icon">◈</span>
                <span className="preview-text">Preview de tu NFT</span>
              </div>
            )}
          </div>
          {url && name && (
            <div className="preview-label">{name}</div>
          )}
        </div>

        <div className="mint-form-col">
          <form onSubmit={handleMint}>
            {status && (
              <div className={`alert alert-${status.type}`}>{status.msg}</div>
            )}

            <div className="form-group">
              <label className="form-label">Nombre del NFT</label>
              <input
                type="text"
                className="form-input"
                placeholder="ej: Cosmic Void #001"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">URL de la imagen</label>
              <input
                type="text"
                className="form-input"
                placeholder="https://..."
                value={url}
                onChange={e => setUrl(e.target.value)}
              />
              <span className="form-hint">
                Usá una URL pública o subí tu imagen a IPFS primero
              </span>
            </div>

            <div className="form-info">
              <div className="info-row">
                <span className="info-label">Red</span>
                <span className="info-value">Sepolia Testnet</span>
              </div>
              <div className="info-row">
                <span className="info-label">Gas estimado</span>
                <span className="info-value">~0.002 ETH</span>
              </div>
              <div className="info-row">
                <span className="info-label">Estado inicial</span>
                <span className="info-value">No listado</span>
              </div>
            </div>

            <button type="submit" className="btn-mint" disabled={loading}>
              {loading ? (
                <span className="loading-text">
                  <span className="spinner"></span> Minteando...
                </span>
              ) : (
                '◈ Mintear NFT'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MintNFT;