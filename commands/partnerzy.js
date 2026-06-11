const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('partnerzy')
    .setDescription('Lista partnerów serwera'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('🤝 Nasi Partnerzy')
      .setDescription('Zaufane firmy z którymi współpracujemy')
      .addFields(
        { name: '🎨 GraphicStudio', value: 'Profesjonalne grafiki', inline: false },
        { name: '💻 WebDevelopers', value: 'Tworzenie stron internetowych', inline: false },
        { name: '🤖 BotFactory', value: 'Zaawansowane boty Discord', inline: false },
        { name: '📊 Analytics Pro', value: 'Analityka i statystyki', inline: false }
      )
      .setFooter({ text: 'Dołącz do naszej sieci partnerów!' });

    await interaction.reply({ embeds: [embed] });
  },
};
