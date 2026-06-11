const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('vouch')
    .setDescription('Wystawia vouch dla użytkownika')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ VOUCH')
      .setThumbnail(user.displayAvatarURL())
      .setDescription(`${interaction.user.username} potwierdza: ${user.username} jest godny zaufania!`);

    await interaction.reply({ embeds: [embed] });
  },
};
