const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('cennik')
    .setDescription('Wyświetla cennik usług'),

  async execute(interaction) {
    const row = new ActionRowBuilder().addComponents(
      new StringSelectMenuBuilder()
        .setCustomId('pricing_select')
        .setPlaceholder('Wybierz kategorię')
        .addOptions([
          {
            label: '🎨 Grafika',
            value: 'graphics',
          },
          {
            label: '💻 Strony WWW',
            value: 'websites',
          },
          {
            label: '🤖 Boty Discord',
            value: 'bots',
          },
        ])
    );

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('💰 Cennik Usług')
      .setDescription('Wybierz kategorię aby zobaczyć ceny');

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};
