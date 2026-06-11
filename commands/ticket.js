const { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ticket')
    .setDescription('Utwórz ticket'),

  async execute(interaction) {
    const modal = new ModalBuilder()
      .setCustomId('ticket_modal')
      .setTitle('Tworzenie Ticketu');

    const categoryInput = new TextInputBuilder()
      .setCustomId('ticket_category')
      .setLabel('Kategoria (Zakup/Pomoc/Reklamacja/Wspólpraca)')
      .setStyle(TextInputStyle.Short)
      .setRequired(true);

    const descriptionInput = new TextInputBuilder()
      .setCustomId('ticket_description')
      .setLabel('Opisz swój problem')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true);

    const row1 = new ActionRowBuilder().addComponents(categoryInput);
    const row2 = new ActionRowBuilder().addComponents(descriptionInput);

    modal.addComponents(row1, row2);
    await interaction.showModal(modal);
  },
};
