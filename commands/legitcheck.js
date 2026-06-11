const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('legitcheck')
    .setDescription('Dodaj opinię lub potwierdzenie transakcji')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Osoba do pozytywnego oceny').setRequired(true)
    )
    .addStringOption(option =>
      option.setName('opinia').setDescription('Twoja opinia').setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const opinion = interaction.options.getString('opinia');

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Potwierdzenie Transakcji')
      .setThumbnail(user.displayAvatarURL())
      .addFields(
        { name: '👤 Użytkownik', value: `${user.username}`, inline: true },
        { name: '⭐ Ocena', value: '★★★★★', inline: true },
        { name: '📝 Opinia', value: opinion },
        { name: '📅 Data', value: `<t:${Math.floor(Date.now() / 1000)}:d>` }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
