const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('profile')
    .setDescription('Twój profil')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(false)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik') || interaction.user;
    const userDoc = await User.findOne({ userId: user.id });

    if (!userDoc) {
      return await interaction.reply({
        content: '❌ Ten użytkownik nie ma profilu!',
        ephemeral: true,
      });
    }

    const nextLevelXP = userDoc.level * 100;
    const progressBar = '█'.repeat(Math.floor((userDoc.experience / nextLevelXP) * 10)) + '░'.repeat(10 - Math.floor((userDoc.experience / nextLevelXP) * 10));

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle(`Profil - ${user.username}`)
      .setThumbnail(user.displayAvatarURL())
      .addFields(
        { name: '💰 Pieniądze', value: `${userDoc.money} PLN`, inline: true },
        { name: '⭐ Level', value: `${userDoc.level}`, inline: true },
        { name: '⚠️ Warny', value: `${userDoc.warns}`, inline: true },
        { name: '📊 Doświadczenie', value: `${userDoc.experience}/${nextLevelXP}\n${progressBar}`, inline: false },
        { name: '🚀 Boost', value: userDoc.boost ? 'Tak ✅' : 'Nie ❌', inline: true },
        { name: '📅 Do członka od', value: `<t:${Math.floor(userDoc.joinDate.getTime() / 1000)}:R>` }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
