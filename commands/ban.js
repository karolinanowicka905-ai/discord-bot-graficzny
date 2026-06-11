const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Banuje użytkownika')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik do zbanowania').setRequired(true)
    )
    .addStringOption(option =>
      option.setName('powód').setDescription('Powód banu').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const reason = interaction.options.getString('powód') || 'Brak powodu';

    try {
      await interaction.guild.members.ban(user, { reason });
      await interaction.reply(`✅ ${user.username} został zbanowany.\n**Powód:** ${reason}`);
    } catch (error) {
      await interaction.reply({ content: '❌ Nie mogę zbanować tego użytkownika!', ephemeral: true });
    }
  },
};
