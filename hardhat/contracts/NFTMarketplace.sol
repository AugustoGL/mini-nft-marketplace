// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NFTMarketplace is Ownable, ERC721URIStorage {
    constructor() ERC721("NombreColeccion", "SIMBOLO") Ownable(msg.sender) {}

    struct NFTItem {
        uint id;
        uint price;
        bool listed;
    }

    uint256 private nextTokenId;

    event NFTMinted(uint tokenId, address owner);
    event NFTListed(uint tokenId, uint price);
    event NFTSold(uint tokenId, address buyer, uint cost);

    mapping(uint => NFTItem) public tokenToNFT;

    function mintNFT(string memory _url) public {
        nextTokenId++;
        uint256 newId = nextTokenId;
        _safeMint(msg.sender, newId);
        _setTokenURI(newId, _url);
        tokenToNFT[newId] = NFTItem(newId, 0, false);
        emit NFTMinted(newId, msg.sender);
    }

    function listNFT(uint _price, uint _tokenId) public {
        require(ownerOf(_tokenId) == msg.sender, "No eres el dueno del NFT");
        tokenToNFT[_tokenId] = NFTItem(_tokenId, _price, true);
        emit NFTListed(_tokenId, _price);
    }

    function buyNFT(uint _tokenId) public payable {
        require(tokenToNFT[_tokenId].listed == true, "El NFT no esta en venta");
        require(msg.value == tokenToNFT[_tokenId].price, "No tienes suficiente ether");
        address seller = ownerOf(_tokenId);
        _transfer(seller, msg.sender, _tokenId);
        tokenToNFT[_tokenId].listed = false; // primero (effects)
        (bool success, ) = payable(seller).call{value: msg.value}(""); // despues (interactions)
        require(success, "El pago fallo");
        emit NFTSold(_tokenId, msg.sender, msg.value);
    }
}
