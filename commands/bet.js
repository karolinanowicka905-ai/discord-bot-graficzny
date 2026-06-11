const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bet')
    .setDescription('Obstawiaj na losowy wynik')
    .addIntegerOption(option =>
      option.setName('kwota').setDescription('Kwota do obstawienia').setRequired(true)
    ),

  async execute(interaction) {
    const amount = interaction.options.getInteger('kwota');
    const userDoc = await User.findOne({ userId: interaction.user.id });

    if (!userDoc) {
      return await interaction.reply({
        content: '❌ Nie masz profilu!',
        ephemeral: true,
      });
    }

    if (userDoc.money < amount) {
      return await interaction.reply({
        content: '❌ Nie masz wystarczających pieniędzy!',
        ephemeral: true,
      });
    }

    const won = Math.random() > 0.5;
    const winnings = Math.floor(amount * (won ? 1.5 : -1));
    userDoc.money += winnings;
    await userDoc.save();

    const embed = new EmbedBuilder()
      .setColor(won ? '#00FF00' : '#FF0000')
      .setTitle(won ? '✅ WYGRAŁEŚ!' : '❌ PRZEGRAŁEŚ!')
      .addFields(
        { name: 'Stawka', value: `${amount} PLN`, inline: true },
        { name: 'Wygrana', value: `${won ? '+' : ''}${winnings} PLN`, inline: true },
        { name: 'Twoje pieniądze', value: `${userDoc.money} PLN` }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
