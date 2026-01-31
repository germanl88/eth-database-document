const { ethers } = require('ethers');

async function main() {
    const mnemonic = "test test test test test test test test test test test junk";
    const wallet = ethers.Wallet.fromPhrase(mnemonic);

    console.log("Generating first 10 Anvil wallets...\n");

    const wallets = [];

    for (let i = 0; i < 10; i++) {
        // Derivation path for standard account "i"
        const path = `m/44'/60'/0'/0/${i}`;
        const childWallet = ethers.HDNodeWallet.fromPhrase(mnemonic, null, path);

        wallets.push({
            address: childWallet.address,
            privateKey: childWallet.privateKey,
            name: `Wallet ${i + 1}`
        });
    }

    console.log(JSON.stringify(wallets, null, 2));
}

main().catch(console.error);
