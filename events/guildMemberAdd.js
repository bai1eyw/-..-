const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member) {
    const WELCOME_CHANNEL_ID = '1445881086973448283'; // Replace with your welcome channel ID

    const welcomeChannel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
    if (!welcomeChannel) return console.error('❌ Welcome channel not found!');

    const memberCount = member.guild.memberCount;

    const welcomeEmbed = new EmbedBuilder()
      .setColor('#0099ff') // nice blue color, change if you want
      .setTitle(`👋 Welcome, ${member.user.username}!`)
      .setDescription(
        `Welcome to **hindo and stevo Giveaways!**\n` +
        `➡️ You are member **${memberCount}**!\n\n` +
        `🎁 **Giveaways:** ➡️ <#1445533299949830266>\n` +
        `💬 **General:** ➡️ <#1445531824901197924>\n` +
        `🤝 **Vouches:** ➡️ <#1445532082045452368>`
      )
      .setFooter({ text: `Enjoy your stay, ${member.user.username}!` })
      .setTimestamp();

    try {
      // Send the embed and mention the user
      await welcomeChannel.send({ content: `${member}`, embeds: [welcomeEmbed] });
      console.log(`✅ Welcomed ${member.user.tag} with embed`);
    } catch (error) {
      console.error('❌ Error sending welcome embed:', error);
    }
  },
};
