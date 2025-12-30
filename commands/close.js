const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('close')
    .setDescription('Close the current ticket channel')
    .setDefaultMemberPermissions(PermissionFlagsBits.SendMessages) // Allow all to see, restrict in code
    .setDMPermission(false), // Only in guild

  async execute(interaction) {
    // Replace with your actual helper role ID
    const HELPER_ROLE_ID = '1453762306793275442';

    // Only allow in ticket channels (checks topic)
    if (!interaction.channel.topic || !interaction.channel.topic.startsWith('Ticket for')) {
      return interaction.reply({ content: '❌ This command can only be used in a ticket channel.', ephemeral: true });
    }

    // Check if user has the helper role
    const member = await interaction.guild.members.fetch(interaction.user.id);
    const isHelper = member.roles.cache.has(HELPER_ROLE_ID);

    if (!isHelper) {
      return interaction.reply({ content: '❌ You do not have permission to close this ticket.', ephemeral: true });
    }

    await interaction.reply({ content: '🔒 Closing and deleting this ticket...', ephemeral: true });
    setTimeout(() => {
      interaction.channel.delete().catch(() => {});
    }, 2000);
  }
};