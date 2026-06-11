const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('Ustawia slowmode kanału')
    .addIntegerOption(option =>
      option.setName('sekundy').setDescription('Sekundy między wiadomościami').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const seconds = interaction.options.getInteger('sekundy');

    try {
      await interaction.channel.setRateLimitPerUser(seconds);
      await interaction.reply(`✅ Slowmode ustawiony na ${seconds} sekund`);
    } catch (error) {
      await interaction.reply({ content: '❌ Błąd!', ephemeral: true });
    }
  },
};
