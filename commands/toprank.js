const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('toprank')
    .setDescription('Top 10 użytkowników'),

  async execute(interaction) {
    const topUsers = await User.find().sort({ money: -1 }).limit(10);

    const fields = topUsers.map((user, index) => ({
      name: `${index + 1}. ${user.username}`,
      value: `💰 ${user.money} PLN | ⭐ Level ${user.level}`,
      inline: false,
    }));

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🏆 TOP 10 Bogatych')
      .addFields(fields);

    await interaction.reply({ embeds: [embed] });
  },
};
