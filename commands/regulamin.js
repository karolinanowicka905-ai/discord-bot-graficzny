const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('regulamin')
    .setDescription('Wyświetla regulamin serwera'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle('📜 Regulamin Serwera')
      .addFields(
        { name: '1️⃣ Szanuj innych', value: 'Brak hejtowania i dyskryminacji', inline: false },
        { name: '2️⃣ Bez NSFW', value: 'Zakazana zawartość dla dorosłych', inline: false },
        { name: '3️⃣ Bez spamu', value: 'Nie wysyłaj wiadomości w spam', inline: false },
        { name: '4️⃣ Bez ścam\'ów', value: 'Oszuści będą wyrzuceni', inline: false },
        { name: '5️⃣ Słuchaj moderacji', value: 'Decyzje moderatorów są ostateczne', inline: false }
      )
      .setFooter({ text: 'Naruszenie regulaminu = ban' });

    await interaction.reply({ embeds: [embed] });
  },
};
