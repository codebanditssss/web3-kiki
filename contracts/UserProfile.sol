// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserProfile {
    // User profile structure
    struct Profile {
        string username;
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

    // Get username for any user
    function getUsername(address user) public view returns (string memory) {
        require(profiles[user].exists, "User not registered");
        return profiles[user].username;
    }

    // Get my own username
    function getMyUsername() public view onlyRegistered returns (string memory) {
        return profiles[msg.sender].username;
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