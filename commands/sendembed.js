const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sendembed')
    .setDescription('Send an embed message to a selected channel.')
    .addChannelOption(option =>
      option
        .setName('channel')
        .setDescription('The channel to send the embed')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('json')
        .setDescription('The embed JSON string')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  
  async execute(interaction) {
    const channel = interaction.options.getChannel('channel');
    const jsonString = interaction.options.getString('json');

    // Check if channel is text-based
    if (!channel.isTextBased()) {
      return interaction.reply({ content: '❌ Please select a text-based channel.', ephemeral: true });
    }

    // Check bot permissions
    const botMember = interaction.guild.members.me;
    const botPermissions = channel.permissionsFor(botMember);
    if (!botPermissions.has('SendMessages') || !botPermissions.has('EmbedLinks')) {
      return interaction.reply({ content: `❌ I need permissions to send messages and embeds in ${channel}.`, ephemeral: true });
    }

    let embedData;
    try {
      embedData = JSON.parse(jsonString);
    } catch (error) {
      return interaction.reply({ content: '❌ Invalid JSON string provided.', ephemeral: true });
    }

    // Embed data should be an object or inside embeds array
    // For simplicity, allow user to pass { embeds: [ ... ] } or just an embed object
    let embedsToSend = [];

    if (embedData.embeds && Array.isArray(embedData.embeds)) {
      embedsToSend = embedData.embeds.map(e => EmbedBuilder.from(e));
    } else {
      embedsToSend = [EmbedBuilder.from(embedData)];
    }

    try {
      await channel.send({ embeds: embedsToSend });
      await interaction.reply({ content: `✅ Embed sent successfully in ${channel}.`, ephemeral: true });
    } catch (error) {
      console.error('Error sending embed:', error);
      await interaction.reply({ content: '❌ Failed to send embed.', ephemeral: true });
    }
  }
};
