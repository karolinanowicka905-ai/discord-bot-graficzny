const { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('movie')
    .setDescription('Dodaj film do kanału filmów'),

  async execute(interaction) {
    const modal = new ModalBuilder()
      .setCustomId('movie_modal')
      .setTitle('Dodaj Film');

    const titleInput = new TextInputBuilder()
      .setCustomId('movie_title')
      .setLabel('Tytuł filmu')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const urlInput = new TextInputBuilder()
      .setCustomId('movie_url')
      .setLabel('Link YouTube')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const row1 = new ActionRowBuilder().addComponents(titleInput);
    const row2 = new ActionRowBuilder().addComponents(urlInput);

    modal.addComponents(row1, row2);
    await interaction.showModal(modal);
  },
};
