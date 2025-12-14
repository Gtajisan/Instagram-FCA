'use strict';

/**
 * AppState Login Example
 * Login using saved session cookies
 * 
 * @author Gtajisan <ffjisan804@gmail.com>
 */

const login = require('../index');
const fs = require('fs');
const path = require('path');

const APPSTATE_PATH = path.join(__dirname, 'appstate.json');

async function main() {
  // Check if appState exists
  if (!fs.existsSync(APPSTATE_PATH)) {
    console.log('appstate.json not found!');
    console.log('Please create appstate.json with your Instagram cookies.');
    console.log('\nExample format:');
    console.log(JSON.stringify([
      { key: 'sessionid', value: 'your_session_id', domain: '.instagram.com' },
      { key: 'csrftoken', value: 'your_csrf_token', domain: '.instagram.com' },
      { key: 'ds_user_id', value: 'your_user_id', domain: '.instagram.com' }
    ], null, 2));
    return;
  }

  try {
    const appState = JSON.parse(fs.readFileSync(APPSTATE_PATH, 'utf8'));
    
    console.log('Logging in with appState...');
    
    const api = await login({ appState }, {
      autoReconnect: true,
      randomUserAgent: true
    });
    
    console.log('Login successful!');
    console.log('User ID:', api.getCurrentUserID());
    
    // Get some threads
    const { threads } = await api.getThreadList(5);
    console.log('\nRecent threads:');
    threads.forEach(t => {
      console.log(`- ${t.name || t.threadID}: ${t.participants.length} participants`);
    });
    
    // Save updated appState
    api.saveAppState(APPSTATE_PATH);
    console.log('\nAppState saved!');
    
  } catch (error) {
    console.error('Login failed:', error.message);
    if (error.message.includes('expired')) {
      console.log('Your appState has expired. Please generate a new one.');
    }
  }
}

main();
