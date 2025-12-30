const { Collection } = require('discord.js');

// In-memory storage for giveaway entries (reset on bot restart)
const giveawayEntries = new Collection();

module.exports = async (interaction, client) => {
  if (!interaction.isButton()) return;
  if (interaction.customId !== 'join_giveaway') return;

  const messageId = interaction.message.id;
  const userId = interaction.user.id;

  // Initialize entry array for this giveaway if not present
  if (!giveawayEntries.has(messageId)) {
    giveawayEntries.set(messageId, []);
  }

  const entries = giveawayEntries.get(messageId);

  if (entries.includes(userId)) {
    return interaction.reply({ content: '❗ You have already joined this giveaway!', ephemeral: true });
  }

  entries.push(userId);
  giveawayEntries.set(messageId, entries);

  return interaction.reply({ content: '✅ You have entered the giveaway!', ephemeral: true });
};