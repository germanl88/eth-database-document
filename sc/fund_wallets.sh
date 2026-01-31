#!/bin/bash
RPC="http://localhost:8545"
# Wallet 1 Private Key (Sender)
PRIV_KEY="0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"

# Wallets 3 to 10
WALLETS=(
"0x3C44CdDdB6a900c6671B36Be7ea1cce61f798D3b"
"0x90F79bf6EB2c4f870365E785982E1f101E93b906"
"0x15d34AAf54267DB7D7c367839AAf71A3EC3d68112"
"0x1CBd3b2770909D4e10f157cABC84C7264073C9Ea"
"0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f"
"0xa0Ee7A142d267C1f36714E4a8F75759e323F0688"
"0xBcd4042DE499790882D2b1b2ECE4c196C330D07d"
"0x71bE63f3384f5fb98991eACcB473C1EADAD0e4C6"
)

echo "Starting fund transfer..."

for addr in "${WALLETS[@]}"; do
  echo "Funding $addr with 100 ETH..."
  /home/germa/.foundry/bin/cast send --rpc-url $RPC --private-key $PRIV_KEY $addr --value 100ether
done

echo "All wallets funded!"
