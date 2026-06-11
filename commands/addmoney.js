const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const User = require('../models/User');
const Log = require('../models/Log');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('addmoney')
    .setDescription('Dodaj pieniądze użytkownikowi')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('kwota').setDescription('Kwota').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const amount = interaction.options.getInteger('kwota');

    let userDoc = await User.findOne({ userId: user.id });
    if (!userDoc) {
      userDoc = new User({
        userId: user.id,
        username: user.username,
      });
    }

    userDoc.money += amount;
    await userDoc.save();

    // Logowanie
    await Log.create({
      action: 'ADD_MONEY',
      moderator: interaction.user.username,
      target: user.id,
      reason: `Dodano ${amount} PLN`,
    });

    await interaction.reply(`✅ Dodano ${amount} PLN dla ${user.username}`);
  },
};
