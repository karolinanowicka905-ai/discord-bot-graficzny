const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('realizacje')
    .setDescription('Pokazuje ostatnie wykonane prace'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Ostatnie Realizacje')
      .setDescription('Najnowsze projekty wykonane przez nasz zespół')
      .addFields(
        { name: '1️⃣ Logo dla XYZ', value: 'Ukończone - 10.06.2026', inline: false },
        { name: '2️⃣ Strona WWW', value: 'Ukończone - 09.06.2026', inline: false },
        { name: '3️⃣ Miniatury (10 szt)', value: 'Ukończone - 08.06.2026', inline: false },
        { name: '4️⃣ Redesign Bannera', value: 'W realizacji...', inline: false }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
