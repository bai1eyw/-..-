const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction) {
    if (interaction.isButton() && interaction.customId.startsWith('join_giveaway_')) {
      const giveaway = interaction.client.giveaways.get(interaction.message.id);
      if (!giveaway) return interaction.reply({ content: 'This giveaway has ended.', ephemeral: true });

      if (giveaway.participants.has(interaction.user.id)) {
        return interaction.reply({ content: 'You have already joined this giveaway!', ephemeral: true });
      }

      giveaway.participants.add(interaction.user.id);
      await interaction.reply({ content: 'You have joined the giveaway! 🎉', ephemeral: true });

      // Update entries count in embed
      const embed = EmbedBuilder.from(giveaway.message.embeds[0]);
      const updatedDescription = embed.data.description.replace(/Entries:\s+\d+/, `Entries: ${giveaway.participants.size}`);
      embed.setDescription(updatedDescription);
      await giveaway.message.edit({ embeds: [embed] });
    }

    if (interaction.isChatInputCommand()) {
      const command = interaction.client.commands.get(interaction.commandName);
      if (!command) return;

      try {
        await command.execute(interaction);
      } catch (error) {
        console.error(error);
        await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
      }
    }
  },
};
