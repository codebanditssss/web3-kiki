const { expect } = require("chai");
const { ethers } = require("hardhat");
const { anyValue } = require("@nomicfoundation/hardhat-chai-matchers/withArgs");

describe("UserProfile", function () {
  let UserProfile;
  let userProfile;
  let owner;
  let user1;
  let user2;

  beforeEach(async function () {
    // Get signers
    [owner, user1, user2] = await ethers.getSigners();

    // Deploy contract
    UserProfile = await ethers.getContractFactory("UserProfile");
    userProfile = await UserProfile.deploy();
  });

  describe("User Registration", function () {
    it("Should allow users to register", async function () {
      await userProfile.connect(user1).registerUser();
      expect(await userProfile.isRegistered(user1.address)).to.be.true;
    });

    it("Should not allow double registration", async function () {
      await userProfile.connect(user1).registerUser();
      await expect(
        userProfile.connect(user1).registerUser()
      ).to.be.revertedWith("User already registered");
    });

    it("Should emit UserRegistered event", async function () {
      await expect(userProfile.connect(user1).registerUser())
        .to.emit(userProfile, "UserRegistered")
        .withArgs(user1.address, anyValue);
    });
  });

  describe("Username Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should allow registered user to set username", async function () {
      const testUsername = "testuser123";
      await userProfile.connect(user1).setMyUsername(testUsername);
      expect(await userProfile.connect(user1).getMyUsername()).to.equal(testUsername);
    });

    it("Should allow registered user to update username", async function () {
      const firstUsername = "firstuser";
      const secondUsername = "seconduser";
      
      await userProfile.connect(user1).setMyUsername(firstUsername);
      expect(await userProfile.connect(user1).getMyUsername()).to.equal(firstUsername);
      
      await userProfile.connect(user1).setMyUsername(secondUsername);
      expect(await userProfile.connect(user1).getMyUsername()).to.equal(secondUsername);
    });

    it("Should revert if non-registered user tries to set username", async function () {
      const testUsername = "testuser123";
      await expect(
        userProfile.connect(user2).setMyUsername(testUsername)
      ).to.be.revertedWith("User not registered");
    });

    it("Should allow anyone to get username of registered user", async function () {
      const testUsername = "publicuser";
      await userProfile.connect(user1).setMyUsername(testUsername);
      
      expect(await userProfile.getUsername(user1.address)).to.equal(testUsername);
    });

    it("Should revert when getting username of non-registered user", async function () {
      await expect(
        userProfile.getUsername(user2.address)
      ).to.be.revertedWith("User not registered");
    });
  });

  describe("Profile Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
      await userProfile.connect(user1).setMyUsername("testuser");
    });

    it("Should return correct profile data", async function () {
      const profile = await userProfile.getUserProfile(user1.address);
      expect(profile.username).to.equal("testuser");
      expect(profile.exists).to.be.true;
      expect(profile.createdAt).to.be.gt(0);
    });

    it("Should return correct my profile data", async function () {
      const profile = await userProfile.connect(user1).getMyProfile();
      expect(profile.username).to.equal("testuser");
      expect(profile.exists).to.be.true;
      expect(profile.createdAt).to.be.gt(0);
    });
  });

  describe("User Statistics", function () {
    it("Should track registered users correctly", async function () {
      expect(await userProfile.getTotalUsers()).to.equal(0);
      
      await userProfile.connect(user1).registerUser();
      expect(await userProfile.getTotalUsers()).to.equal(1);
      
      await userProfile.connect(user2).registerUser();
      expect(await userProfile.getTotalUsers()).to.equal(2);
    });

    it("Should return all registered users", async function () {
      await userProfile.connect(user1).registerUser();
      await userProfile.connect(user2).registerUser();
      
      const allUsers = await userProfile.getAllUsers();
      expect(allUsers).to.include(user1.address);
      expect(allUsers).to.include(user2.address);
      expect(allUsers.length).to.equal(2);
    });
  });

  describe("Input Validation", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should revert with empty username", async function () {
      await expect(
        userProfile.connect(user1).setMyUsername("")
      ).to.be.revertedWith("Username cannot be empty");
    });

    it("Should revert with username too long", async function () {
      const longUsername = "a".repeat(51); // 51 characters
      await expect(
        userProfile.connect(user1).setMyUsername(longUsername)
      ).to.be.revertedWith("Username too long (max 50 characters)");
    });

    it("Should revert with username starting with space", async function () {
      await expect(
        userProfile.connect(user1).setMyUsername(" testuser")
      ).to.be.revertedWith("Username cannot start with space");
    });
  });
});