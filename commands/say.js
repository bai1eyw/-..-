const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Make the bot say a simple message in a channel.')
    .addChannelOption(option =>
      option.setName('channel')
        .setDescription('Channel to send the message in')
        .setRequired(true)
        .addChannelTypes(ChannelType.GuildText)
    )
    .addStringOption(option =>
      option.setName('message')
        .setDescription('Message for the bot to say')
        .setRequired(true)
    ),
  async execute(interaction) {
    // Staff only
    if (
      !interaction.member.permissions.has(PermissionFlagsBits.ManageMessages) &&
      !interaction.member.permissions.has(PermissionFlagsBits.Administrator)
    ) {
      return interaction.reply({
        content: "❌ You do not have permission to use this command.",
        ephemeral: true,
      });
    }

    const channel = interaction.options.getChannel('channel');
    const message = interaction.options.getString('message');

    await channel.send(message);

    await interaction.reply({
      content: `✅ Message sent in <#${channel.id}>.`,
      ephemeral: true,
    });
  }
};