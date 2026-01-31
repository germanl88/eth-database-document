const { ethers } = require("ethers");

const mnemonic = "test test test test test test test test test test test junk";
const hdNode = ethers.HDNodeWallet.fromPhrase(mnemonic);

console.log("Generating Anvil Wallets...");
console.log("-----------------------------------------");

for (let i = 0; i < 10; i++) {
    const wallet = hdNode.derivePath(`m/44'/60'/0'/0/${i}`);
    console.log(`Index ${i}`);
    console.log(`Address: ${wallet.address}`);
    console.log(`PrivateKey: ${wallet.privateKey}`);
    console.log("-----------------------------------------");
}
