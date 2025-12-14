'use strict';

/**
 * Goat Bot v2 Integration Example
 * Shows how to integrate instagram-fca with Goat Bot v2
 * 
 * @author Gtajisan <ffjisan804@gmail.com>
 */

const login = require('../index');

// Goat Bot v2 style handler
class InstagramHandler {
  constructor(config) {
    this.config = config;
    this.api = null;
    this.commands = new Map();
  }

  // Register a command
  command(name, handler) {
    this.commands.set(name.toLowerCase(), handler);
  }

  // Start the bot
  async start() {
    try {
      this.api = await login(this.config.credentials, this.config.options);
      
      console.log(`[Instagram] Logged in as ${this.api.getCurrentUserID()}`);
      
      this.api.on('ready', () => {
        console.log('[Instagram] Bot ready!');
      });
      
      this.api.listen((err, event) => {
        if (err) {
          console.error('[Instagram] Error:', err.message);
          return;
        }
        
        this.handleMessage(event);
      });
      
    } catch (error) {
      console.error('[Instagram] Failed to start:', error.message);
      throw error;
    }
  }

  // Handle incoming message
  handleMessage(event) {
    const { body, threadID, senderID } = event;
    
    if (!body) return;
    
    // Check for command prefix
    const prefix = this.config.prefix || '!';
    if (!body.startsWith(prefix)) return;
    
    const args = body.slice(prefix.length).trim().split(/\s+/);
    const commandName = args.shift().toLowerCase();
    
    const handler = this.commands.get(commandName);
    if (handler) {
      handler({
        api: this.api,
        event,
        args,
        threadID,
        senderID,
        send: (msg) => this.api.sendMessage(msg, threadID)
      });
    }
  }

  // Stop the bot
  stop() {
    if (this.api) {
      this.api.stopListening();
      console.log('[Instagram] Bot stopped');
    }
  }
}

// Example usage
async function main() {
  const bot = new InstagramHandler({
    credentials: {
      // appState: require('./appstate.json')
    },
    options: {
      autoReconnect: true,
      randomUserAgent: true
    },
    prefix: '!'
  });

  // Register commands
  bot.command('ping', ({ send }) => {
    send('Pong!');
  });

  bot.command('help', ({ send }) => {
    send('Available commands:\n!ping - Check bot status\n!help - Show this message\n!user <id> - Get user info');
  });

  bot.command('user', async ({ api, args, send }) => {
    if (!args[0]) {
      send('Usage: !user <user_id>');
      return;
    }
    
    try {
      const user = await api.getUserInfo(args[0]);
      send(`Username: ${user.username}\nFollowers: ${user.followerCount}\nPosts: ${user.postCount}`);
    } catch (err) {
      send('User not found');
    }
  });

  // Start bot
  console.log('Starting Goat Bot Instagram integration...');
  console.log('Configure your appState and uncomment the credentials above to use.');
  
  // Uncomment to start:
  // await bot.start();
}

main();
