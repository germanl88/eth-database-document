// Wallets de prueba de Anvil con sus claves privadas
export const ANVIL_WALLETS = [
  {
    "address": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    "privateKey": "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    "name": "Wallet 1"
  },
  {
    "address": "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    "privateKey": "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d",
    "name": "Wallet 2"
  },
  {
    "address": "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    "privateKey": "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a",
    "name": "Wallet 3"
  },
  {
    "address": "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
    "privateKey": "0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6",
    "name": "Wallet 4"
  },
  {
    "address": "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65",
    "privateKey": "0x47e179ec197488593b187f80a00eb0da91f1b9d0b13f8733639f19c30a34926a",
    "name": "Wallet 5"
  },
  {
    "address": "0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc",
    "privateKey": "0x8b3a350cf5c34c9194ca85829a2df0ec3153be0318b5e2d3348e872092edffba",
    "name": "Wallet 6"
  },
  {
    "address": "0x976EA74026E726554dB657fA54763abd0C3a0aa9",
    "privateKey": "0x92db14e403b83dfe3df233f83dfa3a0d7096f21ca9b0d6d6b8d88b2b4ec1564e",
    "name": "Wallet 7"
  },
  {
    "address": "0x14dC79964da2C08b23698B3D3cc7Ca32193d9955",
    "privateKey": "0x4bbbf85ce3377467afe5d46f804f221813b2bb87f24d81f60f1fcdbf7cbf4356",
    "name": "Wallet 8"
  },
  {
    "address": "0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f",
    "privateKey": "0xdbda1821b80551c9d65939329250298aa3472ba22feea921c0cf5d620ea67b97",
    "name": "Wallet 9"
  },
  {
    "address": "0xa0Ee7A142d267C1f36714E4a8F75612F20a79720",
    "privateKey": "0x2a871d0798f97d79848a013d4936a73bf4cc922c825d33c1cf7073dff6d409c6",
    "name": "Wallet 10"
  }
];

export const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || "http://127.0.0.1:8545";

if (!process.env.NEXT_PUBLIC_CONTRACT_ADDRESS) {
  console.warn("NEXT_PUBLIC_CONTRACT_ADDRESS is not defined in environment variables. Application may not function correctly.");
}
export const DOCUMENT_REGISTRY_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x5fbdb2315678afecb367f032d93f642f64180aa3";

// ABI del contrato DocumentRegistry
export const DOCUMENT_REGISTRY_ABI = [
  {
    type: "function",
    name: "storeDocumentHash",
    inputs: [
      { name: "_hash", type: "bytes32" },
      { name: "_timestamp", type: "uint256" },
      { name: "_signature", type: "bytes" },
      { name: "_signer", type: "address" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "verifyDocument",
    inputs: [
      { name: "_hash", type: "bytes32" },
      { name: "_signer", type: "address" },
      { name: "_signature", type: "bytes" }
    ],
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "getDocumentInfo",
    inputs: [{ name: "_hash", type: "bytes32" }],
    outputs: [
      {
        components: [
          { name: "hash", type: "bytes32" },
          { name: "timestamp", type: "uint256" },
          { name: "signer", type: "address" },
          { name: "signature", type: "bytes" }
        ],
        name: "",
        type: "tuple"
      }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "isDocumentStored",
    inputs: [{ name: "_hash", type: "bytes32" }],
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getDocumentCount",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getDocumentHashByIndex",
    inputs: [{ name: "_index", type: "uint256" }],
    outputs: [{ name: "", type: "bytes32" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getAllDocumentHashes",
    inputs: [],
    outputs: [{ name: "", type: "bytes32[]" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getDocumentHashRange",
    inputs: [
      { name: "_start", type: "uint256" },
      { name: "_end", type: "uint256" }
    ],
    outputs: [{ name: "", type: "bytes32[]" }],
    stateMutability: "view"
  },
  {
    type: "event",
    name: "DocumentStored",
    inputs: [
      { name: "documentHash", type: "bytes32", indexed: true },
      { name: "signer", type: "address", indexed: true },
      { name: "timestamp", type: "uint256", indexed: false }
    ]
  },
  {
    type: "event",
    name: "DocumentVerified",
    inputs: [
      { name: "documentHash", type: "bytes32", indexed: true },
      { name: "signer", type: "address", indexed: true },
      { name: "isValid", type: "bool", indexed: false }
    ]
  }
];
