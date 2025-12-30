const { SlashCommandBuilder } = require('discord.js');
const giveawayManager = require('../handlers/giveawayManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('reroll')
    .setDescription('Reroll winners for a finished giveaway')
    .addStringOption(option =>
      option.setName('message_id')
        .setDescription('Message ID of the giveaway')
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('winners')
        .setDescription('Number of winners to reroll')
        .setRequired(true)
    ),

  async execute(interaction) {
    const messageId = interaction.options.getString('message_id');
    const numWinners = interaction.options.getInteger('winners');

    const giveaway = giveawayManager.getGiveaway(messageId);
    if (!giveaway) {
      return interaction.reply({ content: '❌ Could not find a giveaway with that ID.', ephemeral: true });
    }

    const participants = giveaway.participants;
    if (!participants || participants.length === 0) {
      return interaction.reply({ content: '⚠️ No participants were found for this giveaway.', ephemeral: true });
    }

    const selectedWinners = [];
    for (let i = 0; i < numWinners && participants.length > 0; i++) {
      const randomIndex = Math.floor(Math.random() * participants.length);
      selectedWinners.push(`<@${participants.splice(randomIndex, 1)[0]}>`);
    }

    await interaction.reply(`🔄 New winners: ${selectedWinners.join(', ')}`);
  }
};
