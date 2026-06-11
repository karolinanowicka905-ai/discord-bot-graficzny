const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('portfolio')
    .setDescription('Wyświetla portfolio grafików'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🎨 Portfolio Grafików')
      .setDescription('Prace realizowane przez nasz zespół')
      .addFields(
        { name: '🖼️ Miniatury', value: 'Profesjonalne miniatury do YouTube', inline: false },
        { name: '🎬 Bannery', value: 'Bannery do kanałów i serwera', inline: false },
        { name: '👤 Avatarary', value: 'Spersonalizowane awatary', inline: false },
        { name: '🏷️ Logo', value: 'Designerskie logotypy', inline: false }
      )
      .setFooter({ text: 'Zapraszamy do zamawiania!' });

    await interaction.reply({ embeds: [embed] });
  },
};
