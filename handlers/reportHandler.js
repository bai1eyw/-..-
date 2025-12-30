const { EmbedBuilder, ButtonBuilder, ActionRowBuilder, ButtonStyle } = require('discord.js');
const config = require('../config.json');

module.exports = async (interaction) => {
  if (!interaction.isButton()) return;

  // customId format: report_accept_<userId>-<timestamp> OR report_deny_<userId>-<timestamp>
  const [prefix, action, uniqueId] = interaction.customId.split('_');
  if (prefix !== 'report' || !['accept', 'deny'].includes(action) || !uniqueId) return;

  try {
    const guild = interaction.guild;
    if (!guild) return;

    const [userId] = uniqueId.split('-'); // Extract userId from uniqueId

    const reportedMember = await guild.members.fetch(userId).catch(() => null);
    if (!reportedMember) {
      return interaction.reply({ content: '❌ Reported user not found in this server.', ephemeral: true });
    }

    // Check if the user clicking has the staff role
    const staffRole = guild.roles.cache.get(config.STAFF_ROLE_ID);
    if (!staffRole || !interaction.member.roles.cache.has(staffRole.id)) {
      return interaction.reply({ content: '❌ You do not have permission to perform this action.', ephemeral: true });
    }

    // Disable buttons after interaction to prevent multiple clicks
    const disabledRow = new ActionRowBuilder().addComponents(
      interaction.message.components[0].components.map(btn =>
        ButtonBuilder.from(btn).setDisabled(true)
      )
    );

    // Update embed color and footer depending on accept/deny
    const oldEmbed = interaction.message.embeds[0];
    if (!oldEmbed) return interaction.reply({ content: '❌ Original report embed not found.', ephemeral: true });

    const newEmbed = EmbedBuilder.from(oldEmbed)
      .setColor(action === 'accept' ? 'Green' : 'Red')
      .setFooter({ text: `${action === 'accept' ? 'Accepted' : 'Denied'} by ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.message.edit({ embeds: [newEmbed], components: [disabledRow] });

    if (action === 'accept') {
      const scammerRole = guild.roles.cache.get(config.SCAMMER_ROLE_ID);
      if (scammerRole && !reportedMember.roles.cache.has(scammerRole.id)) {
        await reportedMember.roles.add(scammerRole);
      }

      try {
        await reportedMember.send(`You have been marked as a scammer in **${guild.name}** by the staff.`);
      } catch {}

      await interaction.reply({ content: `✅ Report accepted for <@${userId}>.`, ephemeral: true });
    } else {
      await interaction.reply({ content: `❌ Report denied for <@${userId}>.`, ephemeral: true });
    }
  } catch (error) {
    console.error('Error handling report button:', error);
    if (!interaction.replied) {
      await interaction.reply({ content: '❌ Error processing this action.', ephemeral: true });
    }
  }
};
