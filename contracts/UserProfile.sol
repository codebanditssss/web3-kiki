// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserProfile {
    string private username;
    address public owner;

    // Events
    event UsernameSet(address indexed user, string username, uint256 timestamp);
    event UsernameUpdated(address indexed user, string oldUsername, string newUsername, uint256 timestamp);
    event OwnerChanged(address indexed oldOwner, address indexed newOwner, uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }

    function setUsername(string calldata _username) public {
        // Input validation
        require(bytes(_username).length > 0, "Username cannot be empty");
        require(bytes(_username).length <= 50, "Username too long (max 50 characters)");
        require(bytes(_username).length > 0 && bytes(_username)[0] != 0x20, "Username cannot start with space");
        
        require(msg.sender == owner, "Not the owner");
        
        // Check if username is being set for the first time or updated
        bool isUpdate = bytes(username).length > 0;
        string memory oldUsername = username;
        
        username = _username;
        
        // Emit appropriate event
        if (isUpdate) {
            emit UsernameUpdated(msg.sender, oldUsername, _username, block.timestamp);
        } else {
            emit UsernameSet(msg.sender, _username, block.timestamp);
        }
    }

    function getUsername() public view returns (string memory) {
        return username;
    }
}