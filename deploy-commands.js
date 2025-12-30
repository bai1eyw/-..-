require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

// Track command names to detect duplicates
const commandNames = new Set();

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));

  if (command.data) {
    const cmdName = command.data.name;

    if (commandNames.has(cmdName)) {
      console.warn(`⚠️ Duplicate command name skipped: ${cmdName} (file: ${file})`);
      continue; // skip adding this duplicate command
    }

    commandNames.add(cmdName);
    commands.push(command.data.toJSON());
  }
}

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('⏳ Refreshing application (/) commands...');
    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );
    console.log('✅ Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error(error);
  }
})();
