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

    it("Should initialize profile with empty values", async function () {
      await userProfile.connect(user1).registerUser();
      const profile = await userProfile.getUserProfile(user1.address);
      expect(profile.username).to.equal("");
      expect(profile.bio).to.equal("");
      expect(profile.age).to.equal(0);
      expect(profile.location).to.equal("");
      expect(profile.socialLinks).to.equal("");
      expect(profile.profilePicture).to.equal("");
      expect(profile.exists).to.be.true;
      expect(profile.createdAt).to.be.gt(0);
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

  describe("Bio Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should allow registered user to set bio", async function () {
      const testBio = "I am a blockchain developer";
      await userProfile.connect(user1).setMyBio(testBio);
      expect(await userProfile.connect(user1).getMyBio()).to.equal(testBio);
    });

    it("Should allow registered user to update bio", async function () {
      const firstBio = "First bio";
      const secondBio = "Updated bio";
      
      await userProfile.connect(user1).setMyBio(firstBio);
      expect(await userProfile.connect(user1).getMyBio()).to.equal(firstBio);
      
      await userProfile.connect(user1).setMyBio(secondBio);
      expect(await userProfile.connect(user1).getMyBio()).to.equal(secondBio);
    });

    it("Should revert if bio is too long", async function () {
      const longBio = "a".repeat(501); // 501 characters
      await expect(
        userProfile.connect(user1).setMyBio(longBio)
      ).to.be.revertedWith("Bio too long (max 500 characters)");
    });

    it("Should emit BioUpdated event", async function () {
      const testBio = "Test bio";
      await expect(userProfile.connect(user1).setMyBio(testBio))
        .to.emit(userProfile, "BioUpdated")
        .withArgs(user1.address, testBio, anyValue);
    });
  });

  describe("Age Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should allow registered user to set valid age", async function () {
      const testAge = 25;
      await userProfile.connect(user1).setMyAge(testAge);
      expect(await userProfile.connect(user1).getMyAge()).to.equal(testAge);
    });

    it("Should allow registered user to update age", async function () {
      await userProfile.connect(user1).setMyAge(25);
      expect(await userProfile.connect(user1).getMyAge()).to.equal(25);
      
      await userProfile.connect(user1).setMyAge(26);
      expect(await userProfile.connect(user1).getMyAge()).to.equal(26);
    });

    it("Should revert if age is too young", async function () {
      await expect(
        userProfile.connect(user1).setMyAge(12)
      ).to.be.revertedWith("Age must be at least 13");
    });

    it("Should revert if age is too old", async function () {
      await expect(
        userProfile.connect(user1).setMyAge(121)
      ).to.be.revertedWith("Age must be reasonable (max 120)");
    });

    it("Should emit AgeUpdated event", async function () {
      const testAge = 25;
      await expect(userProfile.connect(user1).setMyAge(testAge))
        .to.emit(userProfile, "AgeUpdated")
        .withArgs(user1.address, testAge, anyValue);
    });
  });

  describe("Location Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should allow registered user to set location", async function () {
      const testLocation = "New York, USA";
      await userProfile.connect(user1).setMyLocation(testLocation);
      expect(await userProfile.connect(user1).getMyLocation()).to.equal(testLocation);
    });

    it("Should revert if location is too long", async function () {
      const longLocation = "a".repeat(101); // 101 characters
      await expect(
        userProfile.connect(user1).setMyLocation(longLocation)
      ).to.be.revertedWith("Location too long (max 100 characters)");
    });

    it("Should emit LocationUpdated event", async function () {
      const testLocation = "London, UK";
      await expect(userProfile.connect(user1).setMyLocation(testLocation))
        .to.emit(userProfile, "LocationUpdated")
        .withArgs(user1.address, testLocation, anyValue);
    });
  });

  describe("Social Links Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should allow registered user to set social links", async function () {
      const testSocialLinks = "Twitter: @user, Instagram: @user";
      await userProfile.connect(user1).setMySocialLinks(testSocialLinks);
      expect(await userProfile.connect(user1).getMySocialLinks()).to.equal(testSocialLinks);
    });

    it("Should revert if social links are too long", async function () {
      const longSocialLinks = "a".repeat(301); // 301 characters
      await expect(
        userProfile.connect(user1).setMySocialLinks(longSocialLinks)
      ).to.be.revertedWith("Social links too long (max 300 characters)");
    });

    it("Should emit SocialLinksUpdated event", async function () {
      const testSocialLinks = "LinkedIn: /in/user";
      await expect(userProfile.connect(user1).setMySocialLinks(testSocialLinks))
        .to.emit(userProfile, "SocialLinksUpdated")
        .withArgs(user1.address, testSocialLinks, anyValue);
    });
  });

  describe("Profile Picture Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
    });

    it("Should allow registered user to set profile picture URL", async function () {
      const testPicture = "https://example.com/avatar.jpg";
      await userProfile.connect(user1).setMyProfilePicture(testPicture);
      expect(await userProfile.connect(user1).getMyProfilePicture()).to.equal(testPicture);
    });

    it("Should revert if profile picture URL is too long", async function () {
      const longPicture = "a".repeat(201); // 201 characters
      await expect(
        userProfile.connect(user1).setMyProfilePicture(longPicture)
      ).to.be.revertedWith("Profile picture URL too long (max 200 characters)");
    });

    it("Should emit ProfilePictureUpdated event", async function () {
      const testPicture = "https://ipfs.io/avatar.png";
      await expect(userProfile.connect(user1).setMyProfilePicture(testPicture))
        .to.emit(userProfile, "ProfilePictureUpdated")
        .withArgs(user1.address, testPicture, anyValue);
    });
  });

  describe("Profile Management", function () {
    beforeEach(async function () {
      await userProfile.connect(user1).registerUser();
      await userProfile.connect(user1).setMyUsername("testuser");
      await userProfile.connect(user1).setMyBio("Test bio");
      await userProfile.connect(user1).setMyAge(25);
      await userProfile.connect(user1).setMyLocation("Test City");
      await userProfile.connect(user1).setMySocialLinks("Twitter: @test");
      await userProfile.connect(user1).setMyProfilePicture("https://test.com/avatar.jpg");
    });

    it("Should return correct complete profile data", async function () {
      const profile = await userProfile.getUserProfile(user1.address);
      expect(profile.username).to.equal("testuser");
      expect(profile.bio).to.equal("Test bio");
      expect(profile.age).to.equal(25);
      expect(profile.location).to.equal("Test City");
      expect(profile.socialLinks).to.equal("Twitter: @test");
      expect(profile.profilePicture).to.equal("https://test.com/avatar.jpg");
      expect(profile.exists).to.be.true;
      expect(profile.createdAt).to.be.gt(0);
    });

    it("Should return correct my profile data", async function () {
      const profile = await userProfile.connect(user1).getMyProfile();
      expect(profile.username).to.equal("testuser");
      expect(profile.bio).to.equal("Test bio");
      expect(profile.age).to.equal(25);
      expect(profile.location).to.equal("Test City");
      expect(profile.socialLinks).to.equal("Twitter: @test");
      expect(profile.profilePicture).to.equal("https://test.com/avatar.jpg");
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