const User = require('../models/User');

module.exports = {
  async execute(interaction) {
    const [game, choice, userId] = interaction.customId.split('_');

    if (userId !== interaction.user.id) {
      return await interaction.reply({
        content: '❌ To nie twoja gra!',
        ephemeral: true,
      });
    }

    const { EmbedBuilder } = require('discord.js');
    const choices = { rock: '🪨', paper: '📄', scissors: '✂️' };
    const botChoice = Object.keys(choices)[Math.floor(Math.random() * 3)];

    let result = 'Remis!';
    let money = 0;

    if (
      (choice === 'rock' && botChoice === 'scissors') ||
      (choice === 'paper' && botChoice === 'rock') ||
      (choice === 'scissors' && botChoice === 'paper')
    ) {
      result = 'Wygrałeś! +100 PLN';
      money = 100;
    } else if (choice !== botChoice) {
      result = 'Przegrałeś! -50 PLN';
      money = -50;
    }

    const userDoc = await User.findOne({ userId: interaction.user.id });
    if (userDoc) {
      userDoc.money += money;
      await userDoc.save();
    }

    const embed = new EmbedBuilder()
      .setColor(money > 0 ? '#00FF00' : money < 0 ? '#FF0000' : '#FFD700')
      .setTitle('🎮 Wynik')
      .addFields(
        { name: 'Twój ruch', value: choices[choice], inline: true },
        { name: 'Mój ruch', value: choices[botChoice], inline: true },
        { name: 'Rezultat', value: result },
        { name: 'Twoje pieniądze', value: `${userDoc.money} PLN` }
      );

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
