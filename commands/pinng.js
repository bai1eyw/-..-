const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Shows bot latency'),
  async execute(interaction) {
    const start = Date.now();
    const msg = await interaction.reply({ content: 'Pinging...', fetchReply: true });
    const latency = Date.now() - start;
    const api = Math.round(interaction.client.ws.ping);
    await interaction.editReply(`🏓 Pong! Latency is ${latency} ms. API: ${api} ms.`);
  },
};
