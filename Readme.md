# Ξ Mini NFT Marketplace ![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=flat&logo=ethereum&logoColor=white)
Marketplace de NFTs construido con Solidity y Hardhat, con frontend en React. Permite mintear, listar y comprar NFTs.

Este proyecto fue mi primer contacto real con el flujo completo de desarrollo Web3. La idea fue aprender a escribir el contrato hasta deployarlo en una testnet pública, verificarlo, testearlo y conectarlo a una interfaz.

## Contrato deployado

- **Red**: Sepolia
- **Dirección**: `0xEe1b3038ea40B55aEA10CFd9B81bCc7455587bCe`
- **Verificación en Etherscan**: https://sepolia.etherscan.io/address/0xEe1b3038ea40B55aEA10CFd9B81bCc7455587bCe

## Stack

- ![Solidity](https://img.shields.io/badge/Solidity-363636?style=flat&logo=solidity&logoColor=white)
- ![OpenZeppelin](https://img.shields.io/badge/OpenZeppelin-4E5EE4?style=flat&logo=openzeppelin&logoColor=white)
- ![Hardhat](https://img.shields.io/badge/Hardhat-FFF04D?style=flat&logo=hardhat&logoColor=black)
- ![ethers.js](https://img.shields.io/badge/ethers.js-2535A0?style=flat&logo=ethers&logoColor=white)
- ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
- ![Mocha](https://img.shields.io/badge/Mocha-8D6748?style=flat&logo=mocha&logoColor=white)
- ![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)

## Funcionalidades

- **Mint**: cualquier usuario puede mintear su propio NFT con una URL de metadata.
- **Listar**: el dueño de un NFT puede ponerlo en venta a un precio en ETH.
- **Comprar**: cualquier usuario puede comprar un NFT listado, pagando el precio exacto. El pago va directo al vendedor.

## Testing

Suite de tests con Hardhat + Mocha + Chai, cubriendo camino feliz y casos de error (reverts) para `mintNFT`, `listNFT` y `buyNFT`. Además ya visto con coverage.

```bash
npx hardhat test
npx hardhat coverage
```

**Cobertura actual**: 100% statements / funciones / líneas, 87.5% branches.

## Limitaciones

- **No existe función `unlistNFT`**: hoy no hay forma de sacar de lista a un NFT propio.
- **Falta test del pago fallido en `buyNFT`**: el `require(success, "El pago fallo")` no está cubierto por ningún test, porque simularlo es más avanzado de lo que pensé, pero es el próximo paso a aprender. Es el branch faltante en el coverage (87.5%), pendiente de solucionar.
- **El frontend consulta eventos históricos con un `fromBlock` fijo** (el bloque de deploy). Es una solución para este proyecto en específico, pero la idea es aprender a usar The Graph.

## Cómo correrlo localmente

### En la carpeta `hardhat`

```bash
npm install

npx hardhat compile

npx hardhat test

npx hardhat run scripts/deploy.ts --network sepolia
```

### En la carpeta `frontend`

```bash
npm install

npm run dev
```

Variables de entorno necesarias:
- `SEPOLIA_RPC_URL`
- `PRIVATE_KEY`
- `ETHERSCAN_API_KEY`