import { expect } from "chai";
import { ethers } from "hardhat";

describe("NFTMarketplace", function () {
  let contrato: any;
  let owner: any;
  let otraCuenta: any;
  let tokenId: any;

  beforeEach(async function () {
    [owner, otraCuenta] = await ethers.getSigners();

    const NFTMarketplaceFactory = await ethers.getContractFactory(
      "NFTMarketplace"
    );
    contrato = await NFTMarketplaceFactory.deploy();
    await contrato.waitForDeployment();

    // Mint compartido por todos los describe: siempre hay un NFT recien
    // minteado (tokenId) listo para usar en cualquier it de este archivo.
    const tokenURI = "https://imgs.search.brave.com/...";
    const tx = await contrato.connect(owner).mintNFT(tokenURI);
    const receipt = await tx.wait();

    const evento = receipt.logs
      .map((log: any) => contrato.interface.parseLog(log))
      .find((parsedLog: any) => parsedLog?.name === "NFTMinted");

    tokenId = evento.args.tokenId;
  });

  describe("mintNFT", function () {
    it("Mintear un NFT y verificar que el propietario sea correcto", async function () {
      expect(await contrato.ownerOf(tokenId)).to.equal(owner.address);
    });
  });

  describe("listNFT", function () {
    it("Debería listar un NFT y verificar que esté listado correctamente", async function () {
      const price = 3;
      await contrato.connect(owner).listNFT(price, tokenId);

      const nftItem = await contrato.tokenToNFT(tokenId);
      expect(nftItem.price).to.equal(price);
      expect(await contrato.ownerOf(tokenId)).to.equal(owner.address);
      expect(nftItem.listed).to.equal(true);
    });

    it("No deberia dejar si alguien que no es el dueño intenta listarlo", async function () {
      const price = 3;
      await expect(
        contrato.connect(otraCuenta).listNFT(price, tokenId)
      ).to.be.revertedWith("No eres el dueno del NFT");
    });
  });

  describe("buyNFT", function () {
    const price = 3;

    it("Debería comprar un NFT y verificar que el propietario sea correcto", async function () {
      await contrato.connect(owner).listNFT(price, tokenId);

      const buyTx = await contrato
        .connect(otraCuenta)
        .buyNFT(tokenId, { value: price });
      await buyTx.wait();

      expect(await contrato.ownerOf(tokenId)).to.equal(otraCuenta.address);

      const nftItem = await contrato.tokenToNFT(tokenId);
      expect(nftItem.listed).to.equal(false);
    });

    it("Debería revertir si se manda menos ETH del precio", async function () {
      await contrato.connect(owner).listNFT(price, tokenId);

      await expect(
        contrato.connect(otraCuenta).buyNFT(tokenId, { value: price - 1 })
      ).to.be.revertedWith("No tienes suficiente ether");
    });

    it("Debería revertir si el NFT no está listado", async function () {
      // Ojo: aca NO llamamos listNFT antes, a proposito
      await expect(
        contrato.connect(otraCuenta).buyNFT(tokenId, { value: price })
      ).to.be.revertedWith("El NFT no esta en venta");
    });
  });
});