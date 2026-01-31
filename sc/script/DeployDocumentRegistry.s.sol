// SPDX-License-Identifier: MIT
pragma solidity 0.8.23;

import {Script} from "forge-std/Script.sol";
import {DocumentRegistry} from "../src/DocumentRegistry.sol";

/**
 * @title DeployDocumentRegistry
 * @dev Script para desplegar DocumentRegistry
 */
contract DeployDocumentRegistry is Script {
    function setUp() public {}

    function run() external {
        vm.startBroadcast();

        // Desplegar DocumentRegistry
        DocumentRegistry documentRegistry = new DocumentRegistry();

        vm.stopBroadcast();

        // Log de la dirección desplegada (descomentar para ver)
        // console.log("DocumentRegistry deployed at:", address(documentRegistry));
    }
}
