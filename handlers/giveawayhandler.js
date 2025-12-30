const giveawayManager = require('./giveawayManager'); // import manager here

module.exports = async (interaction, client) => {
  if (interaction.customId !== 'join_giveaway') return;

  const giveaway = giveawayManager.giveaways[interaction.message.id];
  if (!giveaway) {
    return interaction.reply({ content: '❌ Giveaway not found.', ephemeral: true });
  }

  if (Date.now() > giveaway.endTime) {
    return interaction.reply({ content: '❌ Giveaway ended.', ephemeral: true });
  }

  if (giveaway.entries.includes(interaction.user.id)) {
    return interaction.reply({ content: 'You already entered!', ephemeral: true });
  }

  giveaway.entries.push(interaction.user.id);
  return interaction.reply({ content: 'You have entered the giveaway!', ephemeral: true });
};
