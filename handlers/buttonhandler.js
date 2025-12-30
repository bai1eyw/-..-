const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

module.exports = async (interaction, client) => {
  if (!interaction.isButton()) return;

  // Handle close ticket button
  if (interaction.customId === 'close_ticket') {
    await interaction.reply({ content: '🔒 Closing and deleting this ticket...', ephemeral: true });
    setTimeout(() => {
      interaction.channel.delete().catch(() => {});
    }, 2000);
    return;
  }

  // Ticket category IDs
  const categories = {
    ticket_support: '1455610702629965875',
    ticket_giveaway: '1455610761702277312',
    ticket_partner: '1455610834515529880',
    ticket_sellspawner: '1455610915625107466',
    ticket_buyspawner: '1455610915625107466'
  };

  // Channel name prefixes
  const channelNames = {
    ticket_support: 'support-',
    ticket_giveaway: 'giveaway-',
    ticket_partner: 'partner-',
    ticket_sellspawner: 'sellspawner-',
    ticket_buyspawner: 'buyspawner-'
  };

  const type = interaction.customId;
  const categoryId = categories[type];
  const namePrefix = channelNames[type];

  if (!categoryId || !namePrefix) {
    return interaction.reply({ content: '❓ Unknown button.', ephemeral: true });
  }

  // Check if user already has a ticket open in this category
  const existing = interaction.guild.channels.cache.find(
    c => c.parentId === categoryId && c.topic === `Ticket for ${interaction.user.id}`
  );
  if (existing) {
    return interaction.reply({ content: `❗ You already have a ticket open: <#${existing.id}>`, ephemeral: true });
  }

  // Staff and allowed role IDs to allow in tickets
  const allowedRoles = [
    '1445125772829393018', // Staff
    '1453762306793275442', // Use this instead of helper role
    '1445136092088107210',
    '1445136050144940154',
    '1445135936328302643',
    '1446416549295423588',
    '1449111696437153833',
    '1450770691103395871'
  ];

  // Create permission overwrites
  const permissionOverwrites = [
    {
      id: interaction.guild.roles.everyone,
      deny: ['ViewChannel']
    },
    {
      id: interaction.user.id,
      allow: ['ViewChannel', 'SendMessages', 'AttachFiles', 'ReadMessageHistory']
    }
  ];

  for (const roleId of allowedRoles) {
    permissionOverwrites.push({
      id: roleId,
      allow: ['ViewChannel', 'SendMessages', 'AttachFiles', 'ReadMessageHistory']
    });
  }

  // Reply immediately to avoid Discord timeout
  await interaction.reply({ content: '⏳ Creating your ticket...', ephemeral: true });

  // Create the ticket channel
  const channel = await interaction.guild.channels.create({
    name: `${namePrefix}${interaction.user.username}`,
    type: 0, // 0 = GuildText
    parent: categoryId,
    topic: `Ticket for ${interaction.user.id}`,
    permissionOverwrites
  });

  // Follow up with the ticket link
  await interaction.followUp({ content: `✅ Ticket created: <#${channel.id}>`, ephemeral: true });

  // Send the embed (no mentions in embed)
  const ticketEmbed = new EmbedBuilder()
    .setColor(0x5865F2)
    .setDescription(
      `Thank you for contacting support.\nPlease describe your issue and wait for a response.`
    );

  await channel.send({ embeds: [ticketEmbed] });

  // Send a spoiler message pinging the user, staff, and allowed role
  await channel.send({
    content: `||<@${interaction.user.id}>  <@&1453762306793275442>||`,
    allowedMentions: { users: [interaction.user.id], roles: ['1445125772829393018', '1453762306793275442'] }
  });

  const closeButton = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('close_ticket')
      .setLabel('Close Ticket')
      .setStyle(ButtonStyle.Danger)
      .setEmoji('🔒')
  );

  await channel.send({ components: [closeButton] });
};