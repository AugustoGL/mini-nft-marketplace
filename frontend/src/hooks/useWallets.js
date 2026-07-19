import { useState } from 'react';
import { ethers } from 'ethers';
import { ADDRESS, ABI, DEPLOY_BLOCK } from '../contracts';


export function useWallet() {


    const [account, setAccount] = useState('');
    const [error, setError] = useState(null);
    const [contract, setContract] = useState(null);

    async function connectWallet() {
        if (!window.ethereum) {
            setError('No se detectó MetaMask. Por favor, instala MetaMask e intenta nuevamente.');
            return;
        }
        const aux = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(aux[0]);

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        setContract(new ethers.Contract(ADDRESS, ABI, signer));
    }

    // NUEVO: recorre el rango de bloques en tandas de <10.000 para
    // evitar el límite que imponen los proveedores RPC (Alchemy, Infura, etc.)
    async function queryFilterBatched(contractInstance, filter, fromBlock, toBlock, batchSize = 9000) {
        let allEvents = [];
        for (let start = fromBlock; start <= toBlock; start += batchSize) {
            const end = Math.min(start + batchSize - 1, toBlock);
            const events = await contractInstance.queryFilter(filter, start, end);
            allEvents = allEvents.concat(events);
        }
        return allEvents;
    }

    async function getMyNFTs() {
        if (!contract) {
            setError('Conectá tu wallet primero.');
            return [];
        }
        try {
            const currentBlock = await contract.runner.provider.getBlockNumber();
            const filter = contract.filters.NFTMinted();
            const events = await queryFilterBatched(contract, filter, DEPLOY_BLOCK, currentBlock);
            const myEvents = events.filter(e =>
                e.args.owner.toLowerCase() === account.toLowerCase()
            );
            return await Promise.all(myEvents.map(async e => {
                const uri = await contract.tokenURI(e.args.tokenId);
                const nftData = await contract.tokenToNFT(e.args.tokenId);
                return {
                    tokenId: e.args.tokenId,
                    uri,
                    listed: nftData.listed,
                    price: nftData.price,
                };
            }));
        } catch (err) {
            console.error(err);
            setError('Error al cargar los NFTs.');
            return [];
        }
    }

    async function getListedNFTs() {
        if (!contract) {
            setError('Conectá tu wallet primero.');
            return [];
        }
        try {
            const currentBlock = await contract.runner.provider.getBlockNumber();
            const filter = contract.filters.NFTMinted();
            const events = await queryFilterBatched(contract, filter, DEPLOY_BLOCK, currentBlock);
            const listedEvents = [];
            for (const e of events) {
                const nftData = await contract.tokenToNFT(e.args.tokenId);
                if (nftData.listed) {
                    const uri = await contract.tokenURI(e.args.tokenId);
                    listedEvents.push({
                        tokenId: e.args.tokenId,
                        uri,
                        listed: nftData.listed,
                        price: nftData.price,
                        owner: e.args.owner,
                    });
                }
            }
            return listedEvents;
        } catch (err) {
            console.error(err);
            setError('Error al cargar los NFTs listados.');
            return [];
        }
    }

    async function listNFT(tokenId, price) {
        if (!contract) {
            setError('Conectá tu wallet primero.');
            return;
        }
        try {

            const priceInWei = ethers.parseEther(price);
            const tx = await contract.listNFT(priceInWei, tokenId);
            await tx.wait();
            console.log(`NFT ${tokenId} listado por ${price} ETH`);
        } catch (err) {
            console.error(err);
            setError('Error al listar el NFT.');
        }
    }

    return {
        account,
        connectWallet,
        error,
        contract,
        getMyNFTs,
        getListedNFTs,
        listNFT,
    };
}