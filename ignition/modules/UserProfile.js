// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://hardhat.org/ignition

const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("UserProfileModule", (m) => {
  const userProfile = m.contract("UserProfile");

  return { userProfile };
}); 