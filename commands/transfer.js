const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('transfer')
    .setDescription('Prześlij pieniądze')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Odbiorca').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('kwota').setDescription('Kwota').setRequired(true)
    ),

  async execute(interaction) {
    const recipient = interaction.options.getUser('użytkownik');
    const amount = interaction.options.getInteger('kwota');

    if (amount <= 0) {
      return await interaction.reply({
        content: '❌ Kwota musi być większa od 0!',
        ephemeral: true,
      });
    }

    const sender = await User.findOne({ userId: interaction.user.id });
    const recipientDoc = await User.findOne({ userId: recipient.id });

    if (!sender || !recipientDoc) {
      return await interaction.reply({
        content: '❌ Użytkownik nie ma profilu!',
        ephemeral: true,
      });
    }

    if (sender.money < amount) {
      return await interaction.reply({
        content: '❌ Nie masz wystarczających pieniędzy!',
        ephemeral: true,
      });
    }

    sender.money -= amount;
    recipientDoc.money += amount;
    await sender.save();
    await recipientDoc.save();

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Transfer Wykonany')
      .addFields(
        { name: 'Wysłano do', value: recipient.username },
        { name: 'Kwota', value: `${amount} PLN` },
        { name: 'Twoje pieniądze', value: `${sender.money} PLN` }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
