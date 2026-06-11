const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pracownik')
    .setDescription('Informacje o grafiku')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Grafik').setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle(`Info o ${user.username}`)
      .setThumbnail(user.displayAvatarURL())
      .addFields(
        { name: '👤 Nazwa', value: user.username, inline: true },
        { name: '⭐ Rating', value: '4.9/5', inline: true },
        { name: '📊 Wykonanych prac', value: '42', inline: true },
        { name: '😊 Zadowoleni klienci', value: '40/42', inline: true },
        { name: '📝 Specjalizacja', value: 'Grafika, Logo, Bannery' },
        { name: '📞 Kontakt', value: 'Discord DM' }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
