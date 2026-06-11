const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Usuwa wiadomości')
    .addIntegerOption(option =>
      option.setName('liczba').setDescription('Liczba wiadomości do usunięcia').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const amount = interaction.options.getInteger('liczba');

    if (amount < 1 || amount > 100) {
      return await interaction.reply({ content: '❌ Podaj liczbę od 1 do 100!', ephemeral: true });
    }

    await interaction.channel.bulkDelete(amount);
    await interaction.reply({ content: `✅ Usunięto ${amount} wiadomości!`, ephemeral: true });
  },
};
