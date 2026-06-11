const { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Tworzenie własnych embedów'),

  async execute(interaction) {
    const modal = new ModalBuilder()
      .setCustomId('embed_creator')
      .setTitle('Tworzenie Embeda');

    const titleInput = new TextInputBuilder()
      .setCustomId('embed_title')
      .setLabel('Tytuł')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const descriptionInput = new TextInputBuilder()
      .setCustomId('embed_description')
      .setLabel('Opis')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);

    const row1 = new ActionRowBuilder().addComponents(titleInput);
    const row2 = new ActionRowBuilder().addComponents(descriptionInput);

    modal.addComponents(row1, row2);
    await interaction.showModal(modal);
  },
};
