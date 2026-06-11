const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nadaj')
    .setDescription('Nadaje rolę użytkownikowi')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(true)
    )
    .addRoleOption(option =>
      option.setName('rola').setDescription('Rola do nadania').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const role = interaction.options.getRole('rola');
    const member = await interaction.guild.members.fetch(user.id);

    try {
      await member.roles.add(role);
      await interaction.reply(`✅ ${user.username} otrzymał rolę ${role.name}`);
    } catch (error) {
      await interaction.reply({ content: '❌ Nie mogę nadać tej roli!', ephemeral: true });
    }
  },
};
