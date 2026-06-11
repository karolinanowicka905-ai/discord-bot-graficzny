const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ranking')
    .setDescription('Ranking najlepszych klientów'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🏆 Ranking Klientów')
      .addFields(
        { name: '🥇 1. User123', value: '15 zamówień | 4500 PLN', inline: false },
        { name: '🥈 2. GraphicLover', value: '12 zamówień | 3600 PLN', inline: false },
        { name: '🥉 3. DesignFan', value: '10 zamówień | 3000 PLN', inline: false },
        { name: '4️⃣ ProClient', value: '8 zamówień | 2400 PLN', inline: false },
        { name: '5️⃣ ArtSupporter', value: '6 zamówień | 1800 PLN', inline: false }
      )
      .setFooter({ text: 'Top sprzedaży tego miesiąca' });

    await interaction.reply({ embeds: [embed] });
  },
};
