const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Nadaje ostrzeżenie')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(true)
    )
    .addStringOption(option =>
      option.setName('powód').setDescription('Powód').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const reason = interaction.options.getString('powód');

    await interaction.reply(`⚠️ ${user.username} otrzymał ostrzeżenie.\n**Powód:** ${reason}`);
  },
};
