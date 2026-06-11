const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kolejka')
    .setDescription('Pokazuje aktualną kolejkę zamówień'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('📋 Kolejka Zamówień')
      .addFields(
        { name: '1️⃣ Logo', value: 'Termin: 12.06.2026', inline: false },
        { name: '2️⃣ Miniatury (5 szt)', value: 'Termin: 14.06.2026', inline: false },
        { name: '3️⃣ Banner', value: 'Termin: 16.06.2026', inline: false },
        { name: '4️⃣ Avatar', value: 'Termin: 18.06.2026', inline: false },
        { name: '⏳ Przewidywany czas oczekiwania', value: '~5 dni roboczych' }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
