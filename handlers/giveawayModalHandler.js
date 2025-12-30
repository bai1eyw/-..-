const { EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } = require('discord.js');
const ms = require('ms');

module.exports = async (interaction, client) => {
  if (!interaction.isModalSubmit() || interaction.customId !== 'giveaway_modal') return;

  const durationStr = interaction.fields.getTextInputValue('duration');
  const winnersStr = interaction.fields.getTextInputValue('winners');
  const prize = interaction.fields.getTextInputValue('prize');
  const description = interaction.fields.getTextInputValue('description') || 'No additional info';

  const winners = parseInt(winnersStr);
  const durationMs = ms(durationStr);

  if (!durationMs || durationMs < 10000 || isNaN(winners) || winners < 1) {
    return interaction.reply({ content: '❌ Please provide a valid duration (e.g., 10m, 1h, 2d) and at least 1 winner.', ephemeral: true });
  }

  const endTime = Date.now() + durationMs;

  const embed = new EmbedBuilder()
    .setTitle(prize)
    .setDescription(`${description}\n\n**Winners:** ${winners}\n**Hosted by:** <@${interaction.user.id}>\n**Ends:** <t:${Math.floor(endTime / 1000)}:R>`)
    .setFooter({ text: `Started on ${new Date().toLocaleString()}` })
    .setColor('Random');

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('join_giveaway')
      .setLabel('Enter Giveaway')
      .setStyle(ButtonStyle.Success)
  );

  const message = await interaction.reply({ embeds: [embed], components: [row], fetchReply: true });

  // You can add your giveawayManager logic here if needed
};