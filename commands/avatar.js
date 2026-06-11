const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('Wyświetla avatar użytkownika')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(false)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik') || interaction.user;

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle(`Avatar - ${user.username}`)
      .setImage(user.displayAvatarURL({ size: 1024 }))
      .setURL(user.displayAvatarURL());

    await interaction.reply({ embeds: [embed] });
  },
};
