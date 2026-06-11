const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('lock')
    .setDescription('Blokuje kanał')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    try {
      await interaction.channel.permissionOverwrites.edit(interaction.guild.id, {
        SendMessages: false,
      });
      await interaction.reply('🔒 Kanał został zablokowany');
    } catch (error) {
      await interaction.reply({ content: '❌ Błąd!', ephemeral: true });
    }
  },
};
