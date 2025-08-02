// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserProfile {
    string private username;
    address public owner;

    // Events
    event UsernameSet(address indexed user, string username, uint256 timestamp);
    event UsernameUpdated(address indexed user, string oldUsername, string newUsern)





    constructor() {
        owner = msg.sender;
    }

    function setUsername(string memory _username) public {
        require(msg.sender == owner, "Not the owner");
        username = _username;
    }

    function getUsername() public view returns (string memory) {
        return username;
    }
} 