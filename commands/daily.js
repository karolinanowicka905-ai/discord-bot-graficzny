const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('daily')
    .setDescription('Odbierz nagrodę dzienną'),

  async execute(interaction) {
    const userDoc = await User.findOne({ userId: interaction.user.id });

    if (!userDoc) {
      const newUser = new User({
        userId: interaction.user.id,
        username: interaction.user.username,
        money: 1000,
        lastDaily: new Date(),
      });
      await newUser.save();

      const embed = new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Pierwsza Nagroda!')
        .setDescription('Otrzymałeś 1000 PLN za rejestrację!');

      return await interaction.reply({ embeds: [embed] });
    }

    const now = new Date();
    const lastDaily = userDoc.lastDaily ? new Date(userDoc.lastDaily) : null;

    if (lastDaily && now - lastDaily < 24 * 60 * 60 * 1000) {
      const timeLeft = new Date(lastDaily.getTime() + 24 * 60 * 60 * 1000);
      return await interaction.reply({
        content: `⏳ Możesz odebrać nagrodę za <t:${Math.floor(timeLeft.getTime() / 1000)}:R>`,
        ephemeral: true,
      });
    }

    userDoc.money += 500;
    userDoc.lastDaily = now;
    await userDoc.save();

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('✅ Nagroda Dzienną Odebrana!')
      .setDescription('Otrzymałeś **500 PLN**')
      .addFields({ name: '💰 Twoje pieniądze', value: `${userDoc.money} PLN` });

    await interaction.reply({ embeds: [embed] });
  },
};
