const { SlashCommandBuilder, EmbedBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('reactionrole')
    .setDescription('Send a reaction role panel to a specified channel')
    .addChannelOption(option =>
      option.setName('channel')
        .setDescription('The channel to send the reaction role message to')
        .setRequired(true)),
  
  async execute(interaction, client) {
    // Check permissions (optional but recommended)
    if (!interaction.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
      return interaction.reply({ content: '❌ You need Manage Roles permission to use this.', ephemeral: true });
    }

    const channel = interaction.options.getChannel('channel');
    if (!channel || !channel.isTextBased()) {
      return interaction.reply({ content: '❌ Please select a valid text channel.', ephemeral: true });
    }

    // Define your reaction roles here
    // Use the emoji name and the corresponding role ID
    const reactionRoles = [
      { emoji: '🛒', roleId: '1450851687504941096', label: 'Giveaway ping' },
      { emoji: '📢', roleId: '1450851983371145376', label: 'Annoucments' },
      { emoji: '⚡', roleId: '1450851757327515713', label: 'Quickdrops' }
    ];

    // Create the embed message
    const embed = new EmbedBuilder()
      .setTitle('Reaction Role Panel')
      .setDescription(
        reactionRoles.map(r => `${r.emoji} = <@&${r.roleId}>`).join('\n')
      )
      .setColor('Blue');

    try {
      // Send the message in the target channel
      const message = await channel.send({ embeds: [embed] });

      // React with all emojis
      for (const r of reactionRoles) {
        await message.react(r.emoji);
      }

      // Save the reaction role data in client map for role assignment/removal
      client.reactionRoles.set(message.id, reactionRoles);

      await interaction.reply({ content: `✅ Reaction role panel sent in ${channel}.`, ephemeral: true });
    } catch (error) {
      console.error(error);
      await interaction.reply({ content: '❌ Failed to send the reaction role panel.', ephemeral: true });
    }
  }
};
