'use strict';

/**
 * Instagram-FCA - Unofficial Instagram Chat API for Node.js
 * Similar to fca (Facebook Chat API) but for Instagram
 * 
 * @author Gtajisan <ffjisan804@gmail.com>
 * @github https://github.com/Gtajisan
 * @license MIT
 * @version 1.0.0
 */

const login = require('./src/login');
const utils = require('./utils');

/**
 * Main login function - Entry point for Instagram-FCA
 * 
 * @param {Object} credentials - Login credentials
 * @param {string} [credentials.username] - Instagram username
 * @param {string} [credentials.password] - Instagram password
 * @param {Array} [credentials.appState] - Session cookies (like fca appState)
 * @param {Object} [options] - Configuration options
 * @param {boolean} [options.autoReconnect=true] - Auto reconnect on disconnect
 * @param {boolean} [options.randomUserAgent=true] - Use random user agent
 * @param {string} [options.proxy] - Proxy URL (http/https/socks5)
 * @param {boolean} [options.autoMarkRead=false] - Auto mark messages as read
 * @param {boolean} [options.selfListen=false] - Listen to own messages
 * @param {boolean} [options.emitReady=true] - Emit ready event
 * @param {number} [options.listenTimeout=60000] - Listen timeout in ms
 * @param {boolean} [options.updatePresence=false] - Update online presence
 * @param {string} [options.bypassRegion] - Bypass region restrictions
 * @param {Function} [callback] - Optional callback (Promise also supported)
 * @returns {Promise<API>} API instance
 * 
 * @example
 * // Using appState (recommended)
 * const api = await login({ appState: require('./appstate.json') });
 * 
 * @example
 * // Using username/password
 * const api = await login({ 
 *   username: 'your_username', 
 *   password: 'your_password' 
 * });
 * 
 * @example
 * // With options
 * const api = await login({ appState }, {
 *   autoReconnect: true,
 *   randomUserAgent: true,
 *   proxy: 'socks5://127.0.0.1:1080'
 * });
 */
function instagramFCA(credentials, options, callback) {
  // Handle callback/promise pattern like fca
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  
  options = Object.assign({
    autoReconnect: true,
    randomUserAgent: true,
    autoMarkRead: false,
    selfListen: false,
    emitReady: true,
    listenTimeout: 60000,
    updatePresence: false,
    forceLogin: false,
    logLevel: 'info'
  }, options);

  // Return promise or use callback
  const loginPromise = login(credentials, options);
  
  if (callback) {
    loginPromise
      .then(api => callback(null, api))
      .catch(err => callback(err));
    return;
  }
  
  return loginPromise;
}

// Export main function
module.exports = instagramFCA;

// Also export as named exports for convenience
module.exports.login = instagramFCA;
module.exports.utils = utils;

// Export version info
module.exports.version = require('./package.json').version;
module.exports.author = 'Gtajisan <ffjisan804@gmail.com>';
