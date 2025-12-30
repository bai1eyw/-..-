// handlers/leaveHandler.js
const { EmbedBuilder } = require('discord.js');

module.exports = async (interaction, client) => {
  if (!interaction.isButton()) return;
  const { customId } = interaction;
  if (!['leave_accept', 'leave_decline'].includes(customId)) return;

  await interaction.deferUpdate();
  const accepted = customId === 'leave_accept';

  // Update the embed
  const embed = EmbedBuilder.from(interaction.message.embeds[0])
    .setColor(accepted ? 0x00FF00 : 0xFF0000)
    .addFields({ name: 'Status', value: accepted ? '✅ Accepted' : '❌ Declined' });

  await interaction.message.edit({ embeds: [embed], components: [] });

  // DM the user
  const userId = interaction.message.embeds[0].fields
    .find(f => f.name === 'Requested by').value.match(/\d+/)[0];

  const user = await client.users.fetch(userId).catch(() => null);
  if (user) {
    user.send(
      `Your leave request has been **${accepted ? 'accepted' : 'declined'}**.`
    ).catch(console.error);
  }
};
