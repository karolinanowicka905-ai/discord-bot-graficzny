const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sociale')
    .setDescription('Wszystkie media społecznościowe'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle('📱 Nasze Media Społecznościowe')
      .addFields(
        { name: '📺 YouTube', value: 'https://youtube.com/@channel', inline: false },
        { name: '📸 Instagram', value: 'https://instagram.com/profile', inline: false },
        { name: '𝕏 Twitter', value: 'https://twitter.com/account', inline: false },
        { name: '💼 LinkedIn', value: 'https://linkedin.com/company', inline: false },
        { name: '🌐 Strona WWW', value: 'https://example.com', inline: false }
      )
      .setFooter({ text: 'Obserwuj nas na wszystkich platformach!' });

    await interaction.reply({ embeds: [embed] });
  },
};
