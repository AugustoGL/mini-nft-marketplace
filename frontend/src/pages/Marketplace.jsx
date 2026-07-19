import './Marketplace.css';
import { ethers } from 'ethers';
import { useWalletContext } from '../context/WalletContext';
import { useEffect, useState } from 'react';

function Marketplace() {

  const { contract, getListedNFTs, account } = useWalletContext();

  const [nfts, setNfts] = useState([]);

  useEffect(() => {
    async function loadListedNFTs() {
      const listedNFTs = await getListedNFTs();
      setNfts(listedNFTs);
    }
    loadListedNFTs();
  }, [getListedNFTs]);
  
async function handleBuy(nft) {
  const tx = await contract.buyNFT(nft.tokenId, { value: nft.price });
  await tx.wait();
}
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Explorar <span>NFTs</span></h1>
        <p className="page-subtitle">{nfts.length} items en venta</p>
      </div>

      <div className="nft-grid">
        {nfts.map(nft => (
          <div key={nft.tokenId} className="nft-card">
            <img
              src={nft.uri}
              alt={nft.name}
              className="nft-card-img"
            />
            <div className="nft-card-body">
              <div className="nft-card-title">{nft.tokenId.toString()}</div>
              <div className="nft-price">
                <span className="nft-price-value">Ξ {ethers.formatEther(nft.price)}</span>
                <button className="btn-primary" onClick={() => handleBuy(nft)}>
                  Comprar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marketplace;