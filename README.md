# Web3Kiki - User Profile Smart Contract

This project demonstrates a basic Hardhat use case with a UserProfile smart contract that allows users to set and retrieve usernames.

## Features

- **UserProfile Contract**: Simple smart contract for managing usernames
- **Access Control**: Only the contract owner can set the username
- **Public Read Access**: Anyone can read the username

## Quick Start

Try running some of the following tasks:

```shell
# Compile contracts
npm run compile

# Run tests
npm run test

# Deploy contract
npm run deploy

# Start local node
npm run node

# Deploy using Hardhat Ignition
npx hardhat ignition deploy ./ignition/modules/UserProfile.js
```

## Contract Functions

- `setUsername(string memory _username)` - Set username (owner only)
- `getUsername()` - Get current username (public)
- `owner` - Get contract owner address (public)
