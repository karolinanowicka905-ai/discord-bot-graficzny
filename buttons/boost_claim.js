module.exports = {
  id: 'claim_boost_reward',
  async execute(interaction) {
    const { EmbedBuilder } = require('discord.js');
    
    // Sprawdź czy ma już rolę boostera
    const boosterRole = interaction.guild.roles.cache.find(r => r.name === 'Booster');
    
    if (interaction.member.roles.cache.has(boosterRole?.id)) {
      return await interaction.reply({
        content: '✅ Już posiadasz nagrodę za boost!',
        ephemeral: true,
      });
    }

    // Nadaj nagrodę
    await interaction.member.roles.add(boosterRole);

    const embed = new EmbedBuilder()
      .setColor('#FF73FA')
      .setTitle('🎁 Nagroda Odbrana')
      .setDescription('Dziękujemy za boost! Otrzymałeś rolę Booster i dostęp do specjalnych kanałów.');

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
