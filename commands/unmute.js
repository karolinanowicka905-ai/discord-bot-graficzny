const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unmute')
    .setDescription('Zdjęcie wyciszenia')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');

    try {
      await interaction.guild.members.cache.get(user.id).timeout(null);
      await interaction.reply(`✅ ${user.username} został odwyciszony`);
    } catch (error) {
      await interaction.reply({ content: '❌ Błąd!', ephemeral: true });
    }
  },
};
