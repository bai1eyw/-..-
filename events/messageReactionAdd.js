module.exports = {
  name: 'messageReactionAdd',
  async execute(reaction, user, client) {
    if (user.bot) return;

    // Make sure reaction is cached
    if (reaction.partial) {
      try {
        await reaction.fetch();
      } catch {
        return;
      }
    }

    const roles = client.reactionRoles?.get(reaction.message.id);
    if (!roles) return;

    const roleObj = roles.find(r => r.emoji === reaction.emoji.name);
    if (!roleObj) return;

    const guild = reaction.message.guild;
    if (!guild) return;

    const member = await guild.members.fetch(user.id);
    if (!member) return;

    try {
      await member.roles.add(roleObj.roleId);
    } catch (error) {
      console.error('Failed to add role:', error);
    }
  },
};
