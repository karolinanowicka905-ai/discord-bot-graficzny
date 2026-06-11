const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Wycisza użytkownika')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('czas').setDescription('Czas w sekundach').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const time = interaction.options.getInteger('czas') * 1000;

    try {
      await interaction.guild.members.cache.get(user.id).timeout(time);
      await interaction.reply(`✅ ${user.username} został wyciszony na ${time / 1000} sekund`);
    } catch (error) {
      await interaction.reply({ content: '❌ Błąd!', ephemeral: true });
    }
  },
};
