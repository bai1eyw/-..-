const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const config = require('../config.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('report')
    .setDescription('Report a scammer with proof.')
    .addUserOption(opt =>
      opt.setName('user')
        .setDescription('User to report')
        .setRequired(true))
    .addStringOption(opt =>
      opt.setName('scammedfor')
        .setDescription('What did they scam you for?')
        .setRequired(true))
    .addStringOption(opt =>
      opt.setName('proof')
        .setDescription('Proof of scam')
        .setRequired(true)),

  async execute(interaction) {
    const scammer = interaction.options.getUser('user');
    const scammedFor = interaction.options.getString('scammedfor');
    const proof = interaction.options.getString('proof');

    // Embed for report
    const embed = new EmbedBuilder()
      .setTitle('🚨 New Scam Report')
      .setColor('Orange')
      .setThumbnail(scammer.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: 'Reported User', value: `<@${scammer.id}> (ID: ${scammer.id})` },
        { name: 'Scammed For', value: scammedFor },
        { name: 'Proof', value: proof },
        { name: 'Reported By', value: `<@${interaction.user.id}>` }
      )
      .setTimestamp();

    // Unique ID for buttons: scammerID + timestamp (to allow multiple reports on same user)
    const uniqueId = `${scammer.id}-${Date.now()}`;

    const buttons = new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setCustomId(`report_accept_${uniqueId}`)
          .setLabel('Accept')
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId(`report_deny_${uniqueId}`)
          .setLabel('Deny')
          .setStyle(ButtonStyle.Danger)
      );

    const reportChannel = interaction.guild.channels.cache.get(config.REPORT_CHANNEL_ID);
    if (!reportChannel) {
      return interaction.reply({ content: '❌ Report channel not found. Please contact staff.', ephemeral: true });
    }

    try {
      await reportChannel.send({ embeds: [embed], components: [buttons] });
      await interaction.reply({ content: '✅ Your report has been submitted to the staff.', ephemeral: true });
    } catch (error) {
      console.error('Failed to send report:', error);
      await interaction.reply({ content: '❌ Failed to send the report. Try again later.', ephemeral: true });
    }
  },
};
