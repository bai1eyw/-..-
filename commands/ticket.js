const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, ButtonBuilder, ButtonStyle, ActionRowBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sendpanel')
    .setDescription('Send the ticket panel to a selected channel')
    .addChannelOption(option =>
      option
        .setName('channel')
        .setDescription('Select the channel to send the panel to')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    try {
      const channel = interaction.options.getChannel('channel');

      if (!channel || channel.type !== ChannelType.GuildText) {
        return interaction.reply({ content: '❌ Invalid channel selected.', ephemeral: true });
      }

      // --- Main Support Panel Embed ---
      const supportEmbed = new EmbedBuilder()
        .setColor(0x5865F2)
        .setAuthor({ name: ' hindo and stevo | Support Tickets', iconURL: 'https://media.discordapp.net/attachments/1455353438551408652/1455605126818693254/IMG_6641.jpg?ex=6955556a&is=695403ea&hm=06279cbb24023c45e58bfa64699c3b94461c6edbb7dfde27d21d3f54a917eb3c&=&format=webp&width=883&height=883' })
        .setDescription(
          `Tickets are used to provide support to members of this discord!\nPlease don't waste time with tickets and try to respond quickly.\n\n` +
          `**🛟 Support**\nDo you have questions, issues, or need help? Our staff-team is here to support you – just open a ticket, and we'll respond as soon as possible.\n\n` +
          `**🎉 Giveaway Claim**\nHave you won one of  hindo and stevo giveaways? Congrats. Open a ticket to claim your prize.\n\n` +
          `**🤝 Partner**\nInterested in partnering with  hindo and stevo?\nIf yes, make a Ticket.`
        );

      // First row of buttons
      const row1 = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('ticket_support')
          .setLabel('Support')
          .setStyle(ButtonStyle.Primary)
          .setEmoji('🛟'),
        new ButtonBuilder()
          .setCustomId('ticket_giveaway')
          .setLabel('Giveaway Claim')
          .setStyle(ButtonStyle.Primary)
          .setEmoji('🎉'),
        new ButtonBuilder()
          .setCustomId('ticket_partner')
          .setLabel('Partner')
          .setStyle(ButtonStyle.Primary)
          .setEmoji('🤝')
      );

      // --- Spawner Ticket Panel Embed ---
      const spawnerEmbed = new EmbedBuilder()
        .setColor(0x2ECC71)
        .setAuthor({ name: ' hindo and stevo', iconURL: 'https://media.discordapp.net/attachments/1455353438551408652/1455605126818693254/IMG_6641.jpg?ex=6955556a&is=695403ea&hm=06279cbb24023c45e58bfa64699c3b94461c6edbb7dfde27d21d3f54a917eb3c&=&format=webp&width=883&height=883' })
        .setDescription(
          `**Buy-Spawner:** You buy Spawner from us.\n` +
          `**Sell-Spawner:** You sell Spawner to us.`
        );

      // Second row of buttons
      const row2 = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('ticket_sellspawner')
          .setLabel('Sell-Spawner')
          .setStyle(ButtonStyle.Success)
          .setEmoji('♻️'),
        new ButtonBuilder()
          .setCustomId('ticket_buyspawner')
          .setLabel('Buy-Spawner')
          .setStyle(ButtonStyle.Success)
          .setEmoji('🛒')
      );

      // Send both panels
      await channel.send({ embeds: [supportEmbed], components: [row1] });
      await channel.send({ embeds: [spawnerEmbed], components: [row2] });

      await interaction.reply({ content: '✅ Ticket panels sent!', ephemeral: true });
    } catch (error) {
      console.error('❌ Error in panel.js:', error);
      if (!interaction.replied) {
        await interaction.reply({ content: '❌ Failed to send ticket panels.', ephemeral: true });
      }
    }
  }
};