const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('konkurs')
    .setDescription('Tworzenie konkursów (giveaway)')
    .addStringOption(option =>
      option.setName('nagroda').setDescription('Co wygrywa się w konkursie?').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('czas').setDescription('Czas trwania w minutach').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('zwycięzcy').setDescription('Liczba zwycięzców').setRequired(true)
    ),

  async execute(interaction) {
    const prize = interaction.options.getString('nagroda');
    const duration = interaction.options.getInteger('czas');
    const winners = interaction.options.getInteger('zwycięzcy');
    const endTime = Date.now() + duration * 60000;

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🎉 KONKURS')
      .setDescription(`**Nagroda:** ${prize}\n**Zwycięzców:** ${winners}\n**Koniec:** <t:${Math.floor(endTime / 1000)}:R>`)
      .setFooter({ text: 'Kliknij przycisk poniżej aby wziąć udział!' });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('giveaway_join')
        .setLabel('🎁 Weź Udział')
        .setStyle(ButtonStyle.Green)
    );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};
