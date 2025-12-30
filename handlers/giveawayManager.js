const giveaways = {}; // Store participants per giveaway (messageId: [userIds])

module.exports = {
  addParticipant: (messageId, userId) => {
    if (!giveaways[messageId]) giveaways[messageId] = [];
    if (giveaways[messageId].includes(userId)) return true; // Already entered
    giveaways[messageId].push(userId);
    return true;
  },
  getParticipants: (messageId) => giveaways[messageId] || [],
  endGiveaway: (messageId) => delete giveaways[messageId]
};
