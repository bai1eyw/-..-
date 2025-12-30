const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('notify')
    .setDescription('Notify a specific group (Announcements, Quickdrops, Partner, Giveaway, Market).')
    .addStringOption(option =>
      option
        .setName('type')
        .setDescription('Which group do you want to notify?')
        .setRequired(true)
        .addChoices(
          { name: 'Announcements', value: 'announcements' },
          { name: 'Quickdrops', value: 'quickdrops' },
          { name: 'Partner', value: 'partner' },
          { name: 'Giveaway', value: 'giveaway' },
          { name: 'Market', value: 'market' }
        )
    )
    .setDMPermission(false), // Guild only

  async execute(interaction) {
    // Replace with your actual helper role ID
    const HELPER_ROLE_ID = '1445136250532139173';

    // Check if user has the helper role
    const member = await interaction.guild.members.fetch(interaction.user.id);
    if (!member.roles.cache.has(HELPER_ROLE_ID)) {
      return interaction.reply({ content: '❌ You do not have permission to use this command.', ephemeral: true });
    }

    const type = interaction.options.getString('type');

    // Map ping types to role IDs (Replace with your actual server role IDs)
    const roleMap = {
      announcements: '1450851983371145376',
      quickdrops: '1450851757327515713',
      Gambling: '1450851803267600457',
      giveaway: '1450851687504941096',
      Live: '1450852071275495476'
    };

    // Map ping types to display messages
    const messageMap = {
      announcements: '🔔 **Announcement Notification!**',
      quickdrops: '⚡ **Quickdrop Notification!**',
      Gambling: '🤝 **Gambling Notification!**',
      giveaway: '🎉 **Giveaway Notification!**',
      Live: '📷 **Live Notification!**'
    };

    const roleId = roleMap[type];
    const notifyMessage = messageMap[type];

    if (!roleId) {
      return interaction.reply({ content: '❌ Role ID for this notification type is not set.', ephemeral: true });
    }

    const role = interaction.guild.roles.cache.get(roleId);
    if (!role) {
      return interaction.reply({ content: '❌ Could not find the role in this server.', ephemeral: true });
    }

    // Send message + ping role
    await interaction.reply({
      content: `${notifyMessage} ${role}`,
      allowedMentions: { roles: [roleId] }
    });
  }
};