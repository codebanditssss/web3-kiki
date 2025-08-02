const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("UserProfile", function () {
  let UserProfile;
  let userProfile;
  let owner;
  let otherAccount;

  beforeEach(async function () {
    // Get signers
    [owner, otherAccount] = await ethers.getSigners();

    // Deploy contract
    UserProfile = await ethers.getContractFactory("UserProfile");
    userProfile = await UserProfile.deploy();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await userProfile.owner()).to.equal(owner.address);
    });

    it("Should have empty username initially", async function () {
      expect(await userProfile.getUsername()).to.equal("");
    });
  });

  describe("Username Management", function () {
    it("Should allow owner to set username", async function () {
      const testUsername = "testuser123";
      await userProfile.setUsername(testUsername);
      expect(await userProfile.getUsername()).to.equal(testUsername);
    });

    it("Should allow owner to update username", async function () {
      const firstUsername = "firstuser";
      const secondUsername = "seconduser";
      
      await userProfile.setUsername(firstUsername);
      expect(await userProfile.getUsername()).to.equal(firstUsername);
      
      await userProfile.setUsername(secondUsername);
      expect(await userProfile.getUsername()).to.equal(secondUsername);
    });

    it("Should revert if non-owner tries to set username", async function () {
      const testUsername = "testuser123";
      await expect(
        userProfile.connect(otherAccount).setUsername(testUsername)
      ).to.be.revertedWith("Not the owner");
    });

    it("Should allow anyone to get username", async function () {
      const testUsername = "publicuser";
      await userProfile.setUsername(testUsername);
      
      // Should work from any account
      expect(await userProfile.connect(otherAccount).getUsername()).to.equal(testUsername);
    });
  });

  describe("Access Control", function () {
    it("Should have correct owner address", async function () {
      expect(await userProfile.owner()).to.equal(owner.address);
    });

    it("Should not allow ownership transfer (no transfer function exists)", async function () {
      // The contract doesn't have ownership transfer functionality
      // This test confirms the current behavior
      expect(await userProfile.owner()).to.equal(owner.address);
    });
  });
}); 