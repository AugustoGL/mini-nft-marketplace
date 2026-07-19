import { useEffect, useState } from 'react';
import './Profile.css';
import { useWalletContext } from '../context/WalletContext';
import { ethers } from 'ethers';

function Profile() {

  const { account, getMyNFTs, listNFT } = useWalletContext();
  const [nfts, setNfts] = useState([]);
  const [listingId, setListingId] = useState(null);
  const [listPrice, setListPrice] = useState('');

  function shortAddress(addr) {
    return `${addr.slice(0, 8)}...${addr.slice(-6)}`;
  }

  function handleListToggle(id) {
    setListingId(listingId === id ? null : id);
    setListPrice('');
  }

  async function handleConfirmList(id, price) {
    if (!price) return;
    try {
      await listNFT(id, price);
      // Reload NFTs after listing
      const myNFTs = await getMyNFTs();
      setNfts(myNFTs);
    } catch (err) {
      console.error('Error listing NFT:', err);
    }
    setListingId(null);
    setListPrice('');
  }

  function handleUnlist(id) {
    setNfts(prev => prev.map(n =>
      n.id === id ? { ...n, listed: false, price: '' } : n
    ));
  }

  useEffect(() => {
    async function loadNFTs() {
      if (!account) return;
      const myNFTs = await getMyNFTs();
      setNfts(myNFTs);
    }
    loadNFTs();
  }, [account, getMyNFTs]);

  const listedCount = nfts.filter(n => n.listed).length;

  return (
    <div>
      <div className="profile-header">
        <div className="profile-avatar">
          {account.slice(2, 4).toUpperCase()}
        </div>
        <div className="profile-info">
          <h1 className="page-title">Mi <span>Perfil</span></h1>
          <div className="wallet-address">{account && shortAddress(account)}</div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <span className="stat-value">{nfts.length}</span>
          <span className="stat-label">NFTs totales</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{listedCount}</span>
          <span className="stat-label">En venta</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{nfts.length - listedCount}</span>
          <span className="stat-label">No listados</span>
        </div>
      </div>

      <hr className="divider" />

      <h2 className="section-title">Mis NFTs</h2>

      <div className="nft-grid">
        {nfts.map(nft => (
          <div key={nft.tokenId} className="nft-card">
            <img src={nft.uri} alt={nft.tokenId} className="nft-card-img" />
            <div className="nft-card-body">
              <div className="nft-card-title">{nft.tokenId}</div>

              <div className="nft-status-row">
                <span className={`badge ${nft.listed ? 'badge-listed' : 'badge-unlisted'}`}>
                  {nft.listed ? `Ξ ${ethers.formatEther(nft.price)}` : 'No listado'}
                </span>
              </div>

              {listingId === nft.tokenId && (
                <div className="list-form">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Precio en ETH"
                    step="0.001"
                    min="0"
                    value={listPrice}
                    onChange={e => setListPrice(e.target.value)}
                    style={{ marginBottom: '8px', fontSize: '13px', padding: '8px 12px' }}
                  />
                  <div className="list-form-actions">
                    <button className="btn-primary" style={{ flex: 1 }} onClick={() => handleConfirmList(nft.tokenId, listPrice)}>
                      Confirmar
                    </button>
                    <button className="btn-outline" onClick={() => setListingId(null)}>
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              {listingId !== nft.tokenId && (
                <div style={{ marginTop: '10px' }}>
                  {nft.listed ? (
                    <button className="btn-danger" style={{ width: '100%' }} onClick={() => handleUnlist(nft.tokenId)}>
                      Retirar venta
                    </button>
                  ) : (
                    <button className="btn-accent2" style={{ width: '100%', padding: '8px' }} onClick={() => handleListToggle(nft.tokenId)}>
                      Poner en venta
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;