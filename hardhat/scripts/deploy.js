const { ethers } = require("hardhat");

async function main() {
  const NFTMarketplace = await ethers.getContractFactory("NFTMarketplace");
  const contrato = await NFTMarketplace.deploy();

  await contrato.waitForDeployment();

  console.log("Contrato deployado en:", await contrato.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});