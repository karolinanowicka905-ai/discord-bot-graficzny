const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('faq')
    .setDescription('Najczęściej zadawane pytania'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('❓ FAQ - Najczęściej Zadawane Pytania')
      .addFields(
        { name: 'Jaki jest czas realizacji?', value: 'Zwykle 5-7 dni roboczych', inline: false },
        { name: 'Czy można poprawiać?', value: 'Tak, 2 bezpłatne poprawy', inline: false },
        { name: 'Jakie są metody płatności?', value: 'Transfery, BLIK, Stripe', inline: false },
        { name: 'Czy są rabaty dla stałych klientów?', value: 'Tak, 15% zniżki od 5 zamówienia', inline: false },
        { name: 'Mogę anulować zamówienie?', value: 'Tak, w ciągu 24h od złożenia', inline: false }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
