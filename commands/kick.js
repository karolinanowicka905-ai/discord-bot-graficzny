const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Wyrzuca użytkownika')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik do wyrzucenia').setRequired(true)
    )
    .addStringOption(option =>
      option.setName('powód').setDescription('Powód').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const reason = interaction.options.getString('powód') || 'Brak powodu';

    try {
      await interaction.guild.members.kick(user, reason);
      await interaction.reply(`✅ ${user.username} został wyrzucony.\n**Powód:** ${reason}`);
    } catch (error) {
      await interaction.reply({ content: '❌ Nie mogę wyrzucić tego użytkownika!', ephemeral: true });
    }
  },
};
