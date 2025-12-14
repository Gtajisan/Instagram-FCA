'use strict';

/**
 * Echo Bot Example
 * Simple bot that echoes back messages
 * 
 * @author Gtajisan <ffjisan804@gmail.com>
 */

const login = require('../index');

// Load appState from file or use credentials
const credentials = {
  // Option 1: AppState (recommended)
  // appState: require('./appstate.json')
  
  // Option 2: Username/Password
  // username: 'your_username',
  // password: 'your_password'
};

const options = {
  autoReconnect: true,
  randomUserAgent: true,
  autoMarkRead: true,
  selfListen: false,
  listenInterval: 3000
};

async function main() {
  try {
    console.log('Starting Instagram Echo Bot...');
    
    // For demo, we'll show the structure
    console.log('To use this bot:');
    console.log('1. Get your appState from Instagram cookies');
    console.log('2. Save it as appstate.json');
    console.log('3. Uncomment the appState line above');
    console.log('4. Run: node echo-bot.js');
    
    // Uncomment below when you have credentials
    /*
    const api = await login(credentials, options);
    
    console.log('Logged in as:', api.getCurrentUserID());
    
    // Listen for ready event
    api.on('ready', () => {
      console.log('Bot is ready!');
    });
    
    // Listen for errors
    api.on('error', (err) => {
      console.error('Error:', err.message);
    });
    
    // Start listening for messages
    api.listen((err, event) => {
      if (err) {
        console.error('Listen error:', err.message);
        return;
      }
      
      console.log(`[${event.threadID}] ${event.senderID}: ${event.body}`);
      
      // Echo the message back
      if (event.body) {
        api.sendMessage(`Echo: ${event.body}`, event.threadID);
      }
    });
    
    // Health check every minute
    setInterval(() => {
      const health = api.getHealthMetrics();
      console.log('[HEALTH]', health.status, 'uptime:', Math.floor(health.uptime / 1000), 's');
    }, 60000);
    */
    
  } catch (error) {
    console.error('Failed to start bot:', error.message);
    process.exit(1);
  }
}

main();
