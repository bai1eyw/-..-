const {
  Client,
  GatewayIntentBits,
  Partials,
  Collection,
  Events
} = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel]
});

// ─── Load Commands ──────────────────────────────────────────────
client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
if (fs.existsSync(commandsPath)) {
  const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));
  for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    if (command.data && command.execute) {
      client.commands.set(command.data.name, command);
      console.log(`✅ Loaded command: ${command.data.name}`);
    } else {
      console.warn(`⚠️ Skipped invalid command file: ${file}`);
    }
  }
} else {
  console.warn('⚠️ Commands folder not found.');
}

// ─── Load Events ────────────────────────────────────────────────
const eventsPath = path.join(__dirname, 'events');
if (fs.existsSync(eventsPath)) {
  const eventFiles = fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'));
  for (const file of eventFiles) {
    const event = require(path.join(eventsPath, file));
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
    console.log(`✅ Loaded event: ${event.name}`);
  }
} else {
  console.warn('⚠️ Events folder not found.');
}

// ─── Load Handlers ──────────────────────────────────────────────
client.handlers = {};
const handlersPath = path.join(__dirname, 'handlers');
if (fs.existsSync(handlersPath)) {
  const handlerFiles = fs.readdirSync(handlersPath).filter(f => f.endsWith('.js'));
  for (const file of handlerFiles) {
    const handlerName = path.parse(file).name.toLowerCase();
    client.handlers[handlerName] = require(path.join(handlersPath, file));
    console.log(`✅ Loaded handler: ${handlerName}`);
  }
} else {
  console.warn('⚠️ Handlers folder not found.');
}

console.log('Loaded handlers:', Object.keys(client.handlers));

// ─── Ready Event ────────────────────────────────────────────────
client.once(Events.ClientReady, () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
  try {
    client.user.setActivity('Donutsmp.net', { type: 0 });
    console.log('✅ Status set!');
  } catch (err) {
    console.error('❌ Failed to set status:', err);
  }
});

// ─── Interaction Handling ────────────────────────────────────────
client.on(Events.InteractionCreate, async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) {
        return interaction.reply({ content: '❌ Command not found.', ephemeral: true });
      }
      await command.execute(interaction, client);
    } else if (interaction.isButton()) {
      // Main ticket/report button handler
      const buttonHandler = client.handlers['buttonhandler'];
      if (buttonHandler) await buttonHandler(interaction, client);

      // Giveaway join button handler
      const giveawayButtonHandler = client.handlers['giveawaybuttonhandler'];
      if (giveawayButtonHandler) await giveawayButtonHandler(interaction, client);

      // Report handler (if you have one)
      const reportHandler = client.handlers['reporthandler'];
      if (reportHandler) await reportHandler(interaction, client);
    } else if (interaction.isModalSubmit()) {
      // Giveaway modal handler
      const modalHandler = client.handlers['giveawaymodalhandler'];
      if (modalHandler) await modalHandler(interaction, client);
    }
    // Add more interaction types as needed
  } catch (error) {
    console.error('❌ Interaction error:', error);
    if (interaction.deferred || interaction.replied) {
      await interaction.followUp({ content: '❌ There was an error handling your interaction.', ephemeral: true });
    } else {
      await interaction.reply({ content: '❌ There was an error handling your interaction.', ephemeral: true });
    }
  }
});

// ─── Login ───────────────────────────────────────────────────────
client.login(process.env.TOKEN);