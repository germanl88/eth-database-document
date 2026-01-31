// SPDX-License-Identifier: MIT
pragma solidity 0.8.23;

import {Test} from "forge-std/Test.sol";
import {DocumentRegistry} from "../src/DocumentRegistry.sol";

/**
 * @title DocumentRegistryTest
 * @dev Tests para el contrato DocumentRegistry
 */
contract DocumentRegistryTest is Test {
    DocumentRegistry public registry;
    address public testUser = address(0x1);
    address public testUser2 = address(0x2);

    bytes32 public testHash1 = keccak256(abi.encodePacked("document1"));
    bytes32 public testHash2 = keccak256(abi.encodePacked("document2"));

    bytes public testSignature =
        abi.encodePacked(bytes32(0), bytes32(0), uint8(0));

    function setUp() public {
        registry = new DocumentRegistry();
        vm.label(testUser, "TestUser");
        vm.label(testUser2, "TestUser2");
    }

    // Tests para storeDocumentHash
    function test_StoreDocumentHash() public {
        uint256 timestamp = block.timestamp;

        registry.storeDocumentHash(testHash1, timestamp, testSignature, testUser);

        assertTrue(registry.isDocumentStored(testHash1));
        assertEq(registry.getDocumentCount(), 1);
    }

    function test_StoreDocumentHash_InvalidHash() public {
        vm.expectRevert("Invalid document hash");
        registry.storeDocumentHash(
            bytes32(0),
            block.timestamp,
            testSignature,
            testUser
        );
    }

    function test_StoreDocumentHash_InvalidSignatureLength() public {
        bytes memory invalidSig = abi.encodePacked(bytes32(0));

        vm.expectRevert("Invalid signature length");
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            invalidSig,
            testUser
        );
    }

    function test_StoreDocumentHash_InvalidSigner() public {
        vm.expectRevert("Invalid signer address");
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            address(0)
        );
    }

    function test_StoreDocumentHash_InvalidTimestamp() public {
        vm.expectRevert("Invalid timestamp");
        registry.storeDocumentHash(testHash1, 0, testSignature, testUser);
    }

    function test_StoreDocumentHash_DuplicateDocument() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );

        vm.expectRevert("Document already exists");
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
    }

    function test_StoreMultipleDocuments() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
        registry.storeDocumentHash(
            testHash2,
            block.timestamp + 1,
            testSignature,
            testUser2
        );

        assertEq(registry.getDocumentCount(), 2);
    }

    // Tests para verifyDocument
    function test_VerifyDocument_Valid() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );

        bool isValid = registry.verifyDocument(testHash1, testUser, testSignature);
        assertTrue(isValid);
    }

    function test_VerifyDocument_InvalidSigner() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );

        bool isValid =
            registry.verifyDocument(testHash1, testUser2, testSignature);
        assertFalse(isValid);
    }

    function test_VerifyDocument_NonExistent() public {
        vm.expectRevert("Document does not exist");
        registry.verifyDocument(testHash1, testUser, testSignature);
    }

    function test_VerifyDocument_InvalidSignatureLength() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );

        bytes memory invalidSig = abi.encodePacked(bytes32(0));

        vm.expectRevert("Invalid signature length");
        registry.verifyDocument(testHash1, testUser, invalidSig);
    }

    // Tests para getDocumentInfo
    function test_GetDocumentInfo() public {
        uint256 timestamp = block.timestamp;

        registry.storeDocumentHash(
            testHash1,
            timestamp,
            testSignature,
            testUser
        );

        DocumentRegistry.Document memory doc =
            registry.getDocumentInfo(testHash1);

        assertEq(doc.hash, testHash1);
        assertEq(doc.timestamp, timestamp);
        assertEq(doc.signer, testUser);
    }

    function test_GetDocumentInfo_NonExistent() public {
        vm.expectRevert("Document does not exist");
        registry.getDocumentInfo(testHash1);
    }

    // Tests para isDocumentStored
    function test_IsDocumentStored_True() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );

        assertTrue(registry.isDocumentStored(testHash1));
    }

    function test_IsDocumentStored_False() public view {
        assertFalse(registry.isDocumentStored(testHash1));
    }

    // Tests para getDocumentCount
    function test_GetDocumentCount_Empty() public view{
        assertEq(registry.getDocumentCount(), 0);
    }

    function test_GetDocumentCount_Multiple() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
        registry.storeDocumentHash(
            testHash2,
            block.timestamp + 1,
            testSignature,
            testUser2
        );

        assertEq(registry.getDocumentCount(), 2);
    }

    // Tests para getDocumentHashByIndex
    function test_GetDocumentHashByIndex() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
        registry.storeDocumentHash(
            testHash2,
            block.timestamp + 1,
            testSignature,
            testUser2
        );

        assertEq(registry.getDocumentHashByIndex(0), testHash1);
        assertEq(registry.getDocumentHashByIndex(1), testHash2);
    }

    function test_GetDocumentHashByIndex_OutOfBounds() public {
        vm.expectRevert("Index out of bounds");
        registry.getDocumentHashByIndex(0);
    }

    // Tests para getAllDocumentHashes
    function test_GetAllDocumentHashes() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
        registry.storeDocumentHash(
            testHash2,
            block.timestamp + 1,
            testSignature,
            testUser2
        );

        bytes32[] memory hashes = registry.getAllDocumentHashes();
        assertEq(hashes.length, 2);
        assertEq(hashes[0], testHash1);
        assertEq(hashes[1], testHash2);
    }

    // Tests para getDocumentHashRange
    function test_GetDocumentHashRange() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
        registry.storeDocumentHash(
            testHash2,
            block.timestamp + 1,
            testSignature,
            testUser2
        );

        bytes32[] memory hashes = registry.getDocumentHashRange(0, 2);
        assertEq(hashes.length, 2);
        assertEq(hashes[0], testHash1);
        assertEq(hashes[1], testHash2);
    }

    function test_GetDocumentHashRange_Partial() public {
        registry.storeDocumentHash(
            testHash1,
            block.timestamp,
            testSignature,
            testUser
        );
        registry.storeDocumentHash(
            testHash2,
            block.timestamp + 1,
            testSignature,
            testUser2
        );

        bytes32[] memory hashes = registry.getDocumentHashRange(0, 1);
        assertEq(hashes.length, 1);
        assertEq(hashes[0], testHash1);
    }

    function test_GetDocumentHashRange_InvalidRange() public {
        vm.expectRevert("Invalid range");
        registry.getDocumentHashRange(1, 0);
    }

    function test_GetDocumentHashRange_OutOfBounds() public {
        vm.expectRevert("End index out of bounds");
        registry.getDocumentHashRange(0, 10);
    }
}
