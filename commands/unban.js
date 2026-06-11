const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Odbanowanie użytkownika')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik do odbanowania').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');

    try {
      await interaction.guild.bans.remove(user);
      await interaction.reply(`✅ ${user.username} został odbanowany`);
    } catch (error) {
      await interaction.reply({ content: '❌ Nie mogę odbanować tego użytkownika!', ephemeral: true });
    }
  },
};
