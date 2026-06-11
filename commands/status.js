const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('status')
    .setDescription('Status realizacji zamówienia'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('📊 Status Zamówienia')
      .addFields(
        { name: '📝 ID Zamówienia', value: '#2024-001', inline: true },
        { name: '👤 Klient', value: interaction.user.username, inline: true },
        { name: '📅 Data złożenia', value: '10.06.2026', inline: true },
        { name: '⏱️ Deadline', value: '15.06.2026', inline: true },
        { name: '📈 Postęp', value: '██████░░░░ 60%', inline: false },
        { name: '📋 Etap', value: 'W przygotowaniu wersji finalnej', inline: false }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
