const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rps')
    .setDescription('Gra Kamień-Papier-Nożyce'),

  async execute(interaction) {
    const choices = ['🪨 Kamień', '📄 Papier', '✂️ Nożyce'];
    const botChoice = choices[Math.floor(Math.random() * 3)];

    const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`rps_rock_${interaction.user.id}`)
        .setLabel('🪨 Kamień')
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId(`rps_paper_${interaction.user.id}`)
        .setLabel('📄 Papier')
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId(`rps_scissors_${interaction.user.id}`)
        .setLabel('✂️ Nożyce')
        .setStyle(ButtonStyle.Primary)
    );

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('🎮 Kamień-Papier-Nożyce')
      .setDescription('Wybierz swój ruch!');

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};
