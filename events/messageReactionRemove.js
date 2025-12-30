module.exports = {
  name: 'messageReactionRemove',
  async execute(reaction, user, client) {
    if (user.bot) return;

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
      await member.roles.remove(roleObj.roleId);
    } catch (error) {
      console.error('Failed to remove role:', error);
    }
  },
};
