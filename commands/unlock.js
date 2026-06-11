const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unlock')
    .setDescription('Odblokuje kanał')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    try {
      await interaction.channel.permissionOverwrites.edit(interaction.guild.id, {
        SendMessages: null,
      });
      await interaction.reply('🔓 Kanał został odblokowany');
    } catch (error) {
      await interaction.reply({ content: '❌ Błąd!', ephemeral: true });
    }
  },
};
