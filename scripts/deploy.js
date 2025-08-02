const hre = require("hardhat");

async function main() {
  const UserProfile = await hre.ethers.getContractFactory("UserProfile");
  const userProfile = await UserProfile.deploy(); // no args to constructor
  await userProfile.waitForDeployment(); // replaces .deployed()

  console.log(`Contract deployed to: ${await userProfile.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
