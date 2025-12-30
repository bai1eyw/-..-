const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unlock')
    .setDescription('Unlock the current channel so members can send messages again')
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

    await interaction.reply({ content: '🔓 Unlocking channel...', ephemeral: false });

    const channel = interaction.channel;
    const everyoneRole = interaction.guild.roles.everyone;

    try {
      // Reset SendMessages for @everyone, staff, and helper roles
      await channel.permissionOverwrites.edit(everyoneRole, { SendMessages: null });
      await channel.permissionOverwrites.edit(STAFF_ROLE_ID, { SendMessages: null });
      await channel.permissionOverwrites.edit(HELPER_ROLE_ID, { SendMessages: null });

      await interaction.editReply({ content: '🔓 Channel unlocked. Everyone can send messages again.' });
    } catch (err) {
      await interaction.editReply({ content: '❌ Failed to unlock the channel.' });
    }
  }
};