# Document Registry DApp

A decentralized application (DApp) for signing, verifying, and storing document hashes on the Ethereum blockchain. This project ensures document integrity and authenticity without storing the actual files on-chain, featuring a premium, dashboard-style user interface with dual-theme support.

## 🌟 Features

-   **Digital Signature**: Sign documents using your Ethereum wallet private key.
-   **On-Chain Verification**: Store document hashes and signatures on the blockchain.
-   **Client-Side Hashing**: Files are hashed in the browser for privacy; only the hash is sent to the network.
-   **Verification**: Upload a document to verify who signed it and when.
-   **Premium Dashboard UI**: A structured, frame-based layout optimized for productivity and ease of navigation.
-   **Theme Support**: Seamless interface adaptation for both Corporate (Light) and Premium (Dark) environments.
-   **Modern Tech Stack**: Built with Next.js 14 App Router, TypeScript, and Tailwind CSS.
-   **Local Development**: Fully integrated with Foundry/Anvil for local blockchain testing.

## 🏗 Architecture

The project is divided into two main parts:

-   `sc/`: **Smart Contracts**. Solidity code managed with Foundry.
-   `dapp/`: **Frontend**. A Next.js application using Ethers.js to interact with the smart contracts.

## 📋 Prerequisites

Ensure you have the following installed:

-   [Node.js](https://nodejs.org/) (v18+)
-   [Foundry](https://getfoundry.sh/) (for Anvil and Forge)
-   [Git](https://git-scm.com/)

## 🚀 Quick Start

### 1. Start the Local Blockchain (Anvil)

Open a terminal and run:

```bash
cd sc
anvil
```

Keep this terminal running. It creates a local Ethereum environment with 10 pre-funded accounts.

### 2. Deploy the Smart Contract

Open a **second terminal** and run:

```bash
cd sc
forge script script/DeployDocumentRegistry.s.sol \
  --rpc-url http://localhost:8545 \
  --broadcast \
  --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

> **Note**: The private key above is Anvil's default Account #0 private key. **DO NOT USE THIS ON MAINNET.**

After deployment, copy the **Contract Address** from the output.

### 3. Configure the Frontend

Update the frontend with the deployed contract address.
Open `dapp/lib/config.ts` and update the address:

```typescript
export const DOCUMENT_REGISTRY_ADDRESS = "0xYourDeployedContractAddress"; // Replace with your actual address
```

### 4. Run the DApp

Open a **third terminal** and run:

```bash
cd dapp
npm install
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 📖 Usage Guide

1.  **Dashboard Navigation**: Use the sidebar to navigate between different functional frames.
2.  **Select Wallet**: Use the wallet connector in the top right to verify your connection.
3.  **Sign a Document**:
    *   Navigate to the "Sign" frame.
    *   Upload a file and confirm the transaction to simple-sign and register the hash.
4.  **Verify a Document**:
    *   Navigate to the "Verify" frame.
    *   Upload the file to check its registration status and signer details.
5.  **View History**: The "Documents" frame lists all documents registered on the contract.

## 🛠 Project Structure

```
.
├── dapp/               # Next.js Frontend
│   ├── app/            # Next.js 14 App Router pages
│   ├── components/     # React UI Components
│   ├── lib/            # Utilities & Config (config.ts location)
│   └── public/         # Static assets
├── sc/                 # Foundry Smart Contracts
│   ├── src/            # Contracts
│   ├── script/         # Deployment scripts
│   └── test/           # Tests
└── README.md           # Project Documentation
```

## 🧪 Testing

### Smart Contracts
Run Foundry tests:
```bash
cd sc
forge test
```

### Frontend
Check for type errors:
```bash
cd dapp
npm run type-check
```

## 📝 License

This project is licensed under the MIT License.
