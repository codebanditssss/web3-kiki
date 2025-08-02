// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserProfile {
    // Enhanced user profile structure
    struct Profile {
        string username;
        string bio;
        uint256 age;
        string location;
        string socialLinks;
        string profilePicture;
        bool exists;
        uint256 createdAt;
    }

    // Mapping from address to profile
    mapping(address => Profile) public profiles;
    
    // Array to track all registered users
    address[] public registeredUsers;

    // Events
    event UserRegistered(address indexed user, uint256 timestamp);
    event UsernameSet(address indexed user, string username, uint256 timestamp);
    event UsernameUpdated(address indexed user, string oldUsername, string newUsername, uint256 timestamp);
    event BioUpdated(address indexed user, string bio, uint256 timestamp);
    event AgeUpdated(address indexed user, uint256 age, uint256 timestamp);
    event LocationUpdated(address indexed user, string location, uint256 timestamp);
    event SocialLinksUpdated(address indexed user, string socialLinks, uint256 timestamp);
    event ProfilePictureUpdated(address indexed user, string profilePicture, uint256 timestamp);

    // Check if user is registered
    modifier onlyRegistered() {
        require(profiles[msg.sender].exists, "User not registered");
        _;
    }

    // Register a new user
    function registerUser() public {
        require(!profiles[msg.sender].exists, "User already registered");
        
        profiles[msg.sender] = Profile({
            username: "",
            bio: "",
            age: 0,
            location: "",
            socialLinks: "",
            profilePicture: "",
            exists: true,
            createdAt: block.timestamp
        });
        
        registeredUsers.push(msg.sender);
        emit UserRegistered(msg.sender, block.timestamp);
    }

    // Set username for the calling user
    function setMyUsername(string calldata _username) public onlyRegistered {
        // Input validation
        require(bytes(_username).length > 0, "Username cannot be empty");
        require(bytes(_username).length <= 50, "Username too long (max 50 characters)");
        require(bytes(_username).length > 0 && bytes(_username)[0] != 0x20, "Username cannot start with space");
        
        // Check if username is being set for the first time or updated
        bool isUpdate = bytes(profiles[msg.sender].username).length > 0;
        string memory oldUsername = profiles[msg.sender].username;
        
        profiles[msg.sender].username = _username;
        
        // Emit appropriate event
        if (isUpdate) {
            emit UsernameUpdated(msg.sender, oldUsername, _username, block.timestamp);
        } else {
            emit UsernameSet(msg.sender, _username, block.timestamp);
        }
    }

    // Set bio for the calling user
    function setMyBio(string calldata _bio) public onlyRegistered {
        require(bytes(_bio).length <= 500, "Bio too long (max 500 characters)");
        
        profiles[msg.sender].bio = _bio;
        emit BioUpdated(msg.sender, _bio, block.timestamp);
    }

    // Set age for the calling user
    function setMyAge(uint256 _age) public onlyRegistered {
        require(_age >= 13, "Age must be at least 13");
        require(_age <= 120, "Age must be reasonable (max 120)");
        
        profiles[msg.sender].age = _age;
        emit AgeUpdated(msg.sender, _age, block.timestamp);
    }

    // Set location for the calling user
    function setMyLocation(string calldata _location) public onlyRegistered {
        require(bytes(_location).length <= 100, "Location too long (max 100 characters)");
        
        profiles[msg.sender].location = _location;
        emit LocationUpdated(msg.sender, _location, block.timestamp);
    }

    // Set social links for the calling user
    function setMySocialLinks(string calldata _socialLinks) public onlyRegistered {
        require(bytes(_socialLinks).length <= 300, "Social links too long (max 300 characters)");
        
        profiles[msg.sender].socialLinks = _socialLinks;
        emit SocialLinksUpdated(msg.sender, _socialLinks, block.timestamp);
    }

    // Set profile picture URL for the calling user
    function setMyProfilePicture(string calldata _profilePicture) public onlyRegistered {
        require(bytes(_profilePicture).length <= 200, "Profile picture URL too long (max 200 characters)");
        
        profiles[msg.sender].profilePicture = _profilePicture;
        emit ProfilePictureUpdated(msg.sender, _profilePicture, block.timestamp);
    }

    // Get username for any user
    function getUsername(address user) public view returns (string memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].username;
    }

    // Get my own username
    function getMyUsername() public view onlyRegistered returns (string memory) {
        return profiles[msg.sender].username;
    }

    // Get bio for any user
    function getBio(address user) public view returns (string memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].bio;
    }

    // Get my own bio
    function getMyBio() public view onlyRegistered returns (string memory) {
        return profiles[msg.sender].bio;
    }

    // Get age for any user
    function getAge(address user) public view returns (uint256) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].age;
    }

    // Get my own age
    function getMyAge() public view onlyRegistered returns (uint256) {
        return profiles[msg.sender].age;
    }

    // Get location for any user
    function getLocation(address user) public view returns (string memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].location;
    }

    // Get my own location
    function getMyLocation() public view onlyRegistered returns (string memory) {
        return profiles[msg.sender].location;
    }

    // Get social links for any user
    function getSocialLinks(address user) public view returns (string memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].socialLinks;
    }

    // Get my own social links
    function getMySocialLinks() public view onlyRegistered returns (string memory) {
        return profiles[msg.sender].socialLinks;
    }

    // Get profile picture for any user
    function getProfilePicture(address user) public view returns (string memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].profilePicture;
    }

    // Get my own profile picture
    function getMyProfilePicture() public view onlyRegistered returns (string memory) {
        return profiles[msg.sender].profilePicture;
    }

    // Get profile for any user
    function getUserProfile(address user) public view returns (Profile memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user];
    }

    // Get my own profile
    function getMyProfile() public view onlyRegistered returns (Profile memory) {
        return profiles[msg.sender];
    }

    // Get all registered users
    function getAllUsers() public view returns (address[] memory) {
        return registeredUsers;
    }

    // Get total number of registered users
    function getTotalUsers() public view returns (uint256) {
        return registeredUsers.length;
    }

    // Check if address is registered
    function isRegistered(address user) public view returns (bool) {
        return profiles[user].exists;
    }
}