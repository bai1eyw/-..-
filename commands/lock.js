const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('lock')
    .setDescription('Lock the current channel so members cannot send messages')
    .setDefaultMemberPermissions(0) // No default permission, check roles in code
    .setDMPermission(false),

  async execute(interaction) {
    const STAFF_ROLE_ID = '1445136092088107210';
    const HELPER_ROLE_ID = '1445136250532139173';

    // Check if user has staff or helper role
    const member = await interaction.guild.members.fetch(interaction.user.id);
    if (
      !member.roles.cache.has(STAFF_ROLE_ID) &&
      !member.roles.cache.has(HELPER_ROLE_ID)
    ) {
      return interaction.reply({ content: '❌ You do not have permission to use this command.', ephemeral: true });
    }

    await interaction.reply({ content: '🔒 Locking channel...', ephemeral: false });

    const channel = interaction.channel;
    const everyoneRole = interaction.guild.roles.everyone;

    try {
      // Deny SendMessages for @everyone
      await channel.permissionOverwrites.edit(everyoneRole, { SendMessages: false });
      // Allow SendMessages for staff and helper roles
      await channel.permissionOverwrites.edit(STAFF_ROLE_ID, { SendMessages: true });
      await channel.permissionOverwrites.edit(HELPER_ROLE_ID, { SendMessages: true });

      await interaction.editReply({ content: '🔒 Channel locked. Only staff and helpers can send messages.' });
    } catch (err) {
      await interaction.editReply({ content: '❌ Failed to lock the channel.' });
    }
  }
};