/**
 * StacksMinimint Protocol - Core blockchain interactions
 * @module stacksminimint-protocol
 */

const VERSION = '0.1.0';

/**
 * Protocol configuration
 */
const config = {
  network: 'mainnet',
  contractAddress: 'SPXXXX',
  contractName: 'stacksminimint-core'
};

/**
 * Initialize protocol connection
 */
function init(options = {}) {
  return {
    ...config,
    ...options,
    version: VERSION
  };
}

module.exports = {
  init,
  config,
  VERSION
};
