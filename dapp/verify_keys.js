const { ethers } = require("ethers");

const wallets = [
    {
        address: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
        privateKey: "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
        name: "Wallet 1"
    },
    {
        address: "0x70997970C51812e339D9B73b0245ad59cc5ECeA3",
        privateKey: "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d",
        name: "Wallet 2"
    },
    {
        address: "0x3C44CdDdB6a900c6671B36Be7ea1cce61f798D3b",
        privateKey: "0x5de4111afa1a4b94908f83103db1fb1289e8e9c3a8b5d94f12b2c5d6e7f8a9b",
        name: "Wallet 3"
    },
    {
        address: "0x90F79bf6EB2c4f870365E785982E1f101E93b906",
        privateKey: "0x7c852118294e51e653712a81e05ca316a405b5c951514e5da27f9e3f3cf2d9c2",
        name: "Wallet 4"
    }
];

console.log("Checking wallet pairs (Updated Check)...");
let errors = 0;

wallets.forEach(w => {
    try {
        const wallet = new ethers.Wallet(w.privateKey);
        if (wallet.address.toLowerCase() !== w.address.toLowerCase()) {
            console.error(`MISMATCH for ${w.name}!`);
            console.error(`  Config Address: ${w.address}`);
            console.error(`  Actual Derived: ${wallet.address}`);
            errors++;
        } else {
            console.log(`OK: ${w.name}`);
        }
    } catch (e) {
        console.error(`INVALID KEY for ${w.name}:`, e.message);
        errors++;
    }
});

if (errors === 0) {
    console.log("All checked wallets are valid.");
} else {
    console.log(`Found ${errors} errors.`);
}
