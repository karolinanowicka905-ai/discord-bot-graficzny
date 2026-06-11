module.exports = {
  id: 'claim_reward',
  async execute(interaction) {
    const { EmbedBuilder } = require('discord.js');
    
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🎁 Nagroda Odbrana!')
      .setDescription('Twoja nagroda z dropa została przyznana!');

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
