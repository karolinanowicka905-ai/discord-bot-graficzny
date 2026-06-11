module.exports = {
  id: 'giveaway_join',
  async execute(interaction) {
    const { EmbedBuilder } = require('discord.js');
    
    // TODO: Implementacja uczestnictwa w giveaway
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('✅ Uczestniczysz w konkursie!')
      .setDescription('Powodzenia! Wyniki zostaną ogłoszone wkrótce.');

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
