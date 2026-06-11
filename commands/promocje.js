const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('promocje')
    .setDescription('Wyświetla aktualne promocje'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FF6B6B')
      .setTitle('🎉 Aktualne Promocje')
      .setThumbnail(interaction.guild.iconURL())
      .addFields(
        { name: '🎨 Grafika -30%', value: 'Wszystkie usługi graficzne taniej!', inline: false },
        { name: '💻 Strony WWW -20%', value: 'Tworzymy nowoczesne strony', inline: false },
        { name: '🤖 Boty -25%', value: 'Automacja dla Twojego serwera', inline: false },
        { name: '⏰ Ważne do', value: '31.12.2026', inline: false }
      )
      .setFooter({ text: 'Skontaktuj się z zespołem aby dowiedzieć się więcej' });

    await interaction.reply({ embeds: [embed] });
  },
};
