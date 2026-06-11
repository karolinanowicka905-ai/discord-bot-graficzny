const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const Giveaway = require('../models/Giveaway');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('giveaway')
    .setDescription('Stwórz giveaway')
    .addStringOption(option =>
      option.setName('nagroda').setDescription('Nagroda').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('czas').setDescription('Czas w minutach').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('zwycięzcy').setDescription('Liczba zwycięzców').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const prize = interaction.options.getString('nagroda');
    const duration = interaction.options.getInteger('czas');
    const winners = interaction.options.getInteger('zwycięzcy');
    const endTime = new Date(Date.now() + duration * 60000);

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🎁 GIVEAWAY')
      .setDescription(`**Nagroda:** ${prize}\n**Zwycięzców:** ${winners}\n**Koniec:** <t:${Math.floor(endTime.getTime() / 1000)}:R>`)
      .setFooter({ text: 'Kliknij przycisk poniżej' });

    const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('giveaway_enter')
        .setLabel('🎉 Weź Udział')
        .setStyle(ButtonStyle.Green)
    );

    const message = await interaction.reply({ embeds: [embed], components: [row], fetchReply: true });

    const giveaway = new Giveaway({
      giveawayId: message.id,
      messageId: message.id,
      channelId: interaction.channel.id,
      prize,
      winners,
      endTime,
      participants: [],
    });
    await giveaway.save();

    // Zaplanuj koniec giveaway'u
    setTimeout(async () => {
      const finishedGiveaway = await Giveaway.findOne({ giveawayId: message.id });
      if (finishedGiveaway && finishedGiveaway.participants.length > 0) {
        const shuffled = finishedGiveaway.participants.sort(() => 0.5 - Math.random());
        const selectedWinners = shuffled.slice(0, winners);
        finishedGiveaway.winnerIds = selectedWinners;
        finishedGiveaway.completed = true;
        await finishedGiveaway.save();

        const winnerEmbed = new EmbedBuilder()
          .setColor('#00FF00')
          .setTitle('✅ GIVEAWAY SKOŃCZONY')
          .setDescription(`**Nagroda:** ${prize}\n**Zwycięzcy:** ${selectedWinners.map(id => `<@${id}>`).join(', ')}`);

        await interaction.channel.send({ embeds: [winnerEmbed] });
      }
    }, duration * 60000);
  },
};
