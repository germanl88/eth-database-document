// SPDX-License-Identifier: MIT
pragma solidity ^0.8.23;

/**
 * @title DocumentRegistry
 * @dev Contract to store and verify documents on blockchain with digital signatures
 */
contract DocumentRegistry {
    // Structure to store document information
    struct Document {
        bytes32 hash;
        uint256 timestamp;
        address signer;
        bytes signature;
    }

    // Mappings
    mapping(bytes32 => Document) public documents;
    bytes32[] public documentHashes;

    // Events
    event DocumentStored(
        bytes32 indexed documentHash,
        address indexed signer,
        uint256 timestamp
    );

    event DocumentVerified(
        bytes32 indexed documentHash,
        address indexed signer,
        bool isValid
    );

    // Modifiers
    modifier onlyValidHash(bytes32 _hash) {
        require(_hash != bytes32(0), "Invalid document hash");
        _;
    }

    modifier onlyValidSignature(bytes memory _signature) {
        require(_signature.length == 65, "Invalid signature length");
        _;
    }

    modifier documentNotExists(bytes32 _hash) {
        require(
            documents[_hash].signer == address(0),
            "Document already exists"
        );
        _;
    }

    modifier documentExists(bytes32 _hash) {
        require(
            documents[_hash].signer != address(0),
            "Document does not exist"
        );
        _;
    }

    // Functions

    /**
     * @dev Stores the hash of a document along with its signature
     * @param _hash Document hash
     * @param _timestamp Document timestamp
     * @param _signature Digital signature of the document
     * @param _signer Address of the signer
     */
    function storeDocumentHash(
        bytes32 _hash,
        uint256 _timestamp,
        bytes memory _signature,
        address _signer
    )
        external
        onlyValidHash(_hash)
        onlyValidSignature(_signature)
        documentNotExists(_hash)
    {
        require(_signer != address(0), "Invalid signer address");
        require(_timestamp > 0, "Invalid timestamp");

        // Create document
        Document memory newDocument = Document({
            hash: _hash,
            timestamp: _timestamp,
            signer: _signer,
            signature: _signature
        });

        // Store document
        documents[_hash] = newDocument;
        documentHashes.push(_hash);

        emit DocumentStored(_hash, _signer, _timestamp);
    }

    /**
     * @dev Verifies if a signature corresponds to a specific document
     * @param _hash Document hash
     * @param _signer Address of the supposed signer
     * @param _signature Signature to verify
     * @return true if the signature is valid
     */
    function verifyDocument(
        bytes32 _hash,
        address _signer,
        bytes memory _signature
    )
        external
        onlyValidHash(_hash)
        onlyValidSignature(_signature)
        documentExists(_hash)
        returns (bool)
    {
        require(_signer != address(0), "Invalid signer address");

        Document storage doc = documents[_hash];

        // Verify that the signer matches
        if (doc.signer != _signer) {
            emit DocumentVerified(_hash, _signer, false);
            return false;
        }

        // Verify that the signature matches
        bool signatureValid = compareSignatures(doc.signature, _signature);

        emit DocumentVerified(_hash, _signer, signatureValid);
        return signatureValid;
    }

    /**
     * @dev Gets complete document information
     * @param _hash Document hash
     * @return Document structure with document information
     */
    function getDocumentInfo(
        bytes32 _hash
    )
        external
        view
        onlyValidHash(_hash)
        documentExists(_hash)
        returns (Document memory)
    {
        return documents[_hash];
    }

    /**
     * @dev Verifies if a document is stored
     * @param _hash Document hash
     * @return true if the document exists
     */
    function isDocumentStored(
        bytes32 _hash
    ) external view onlyValidHash(_hash) returns (bool) {
        return documents[_hash].signer != address(0);
    }

    /**
     * @dev Gets the total number of stored documents
     * @return Number of documents
     */
    function getDocumentCount() external view returns (uint256) {
        return documentHashes.length;
    }

    /**
     * @dev Gets the hash of a document by its index
     * @param _index Document index
     * @return Hash of the document at the specified position
     */
    function getDocumentHashByIndex(
        uint256 _index
    ) external view returns (bytes32) {
        require(_index < documentHashes.length, "Index out of bounds");
        return documentHashes[_index];
    }

    /**
     * @dev Gets all document hashes
     * @return Array with all document hashes
     */
    function getAllDocumentHashes() external view returns (bytes32[] memory) {
        return documentHashes;
    }

    /**
     * @dev Gets documents by range
     * @param _start Start index
     * @param _end End index (exclusive)
     * @return Array with hashes in the specified range
     */
    function getDocumentHashRange(
        uint256 _start,
        uint256 _end
    ) external view returns (bytes32[] memory) {
        require(_start <= _end, "Invalid range");
        require(_end <= documentHashes.length, "End index out of bounds");

        bytes32[] memory result = new bytes32[](_end - _start);
        for (uint256 i = _start; i < _end; i++) {
            result[i - _start] = documentHashes[i];
        }
        return result;
    }

    /**
     * @dev Compares two signatures
     * @param _sig1 First signature
     * @param _sig2 Second signature
     * @return true if signatures are identical
     */
    function compareSignatures(
        bytes memory _sig1,
        bytes memory _sig2
    ) internal pure returns (bool) {
        if (_sig1.length != _sig2.length) {
            return false;
        }

        for (uint256 i = 0; i < _sig1.length; i++) {
            if (_sig1[i] != _sig2[i]) {
                return false;
            }
        }

        return true;
    }
}
