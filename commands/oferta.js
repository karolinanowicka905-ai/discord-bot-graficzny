const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('oferta')
    .setDescription('Wyświetla pełną ofertę usług'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🎨 Pełna Oferta Usług')
      .addFields(
        { name: '🎨 GRAFIKA', value: 'Miniatury, Bannery, Avataray, Logo, Projekty niestandardowe', inline: false },
        { name: '💻 STRONY WWW', value: 'Responsywne, Nowoczesne, E-commerce, CMS', inline: false },
        { name: '🤖 BOTY DISCORD', value: 'Moderacja, Ekonomia, Zabawa, Niestandardowe', inline: false },
        { name: '📱 MARKETING', value: 'Banery społeczne, Materiały promocyjne, Branding', inline: false },
        { name: '✨ I WIELE WIĘCEJ!', value: 'Skontaktuj się z nami aby dowiedzieć się więcej' }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
