module.exports = {
  id: 'giveaway_enter',
  async execute(interaction) {
    const { EmbedBuilder } = require('discord.js');
    const Giveaway = require('../models/Giveaway');

    const giveaway = await Giveaway.findOne({ messageId: interaction.message.id });

    if (!giveaway) {
      return await interaction.reply({
        content: '❌ Giveaway nie znaleziony!',
        ephemeral: true,
      });
    }

    if (giveaway.participants.includes(interaction.user.id)) {
      return await interaction.reply({
        content: '❌ Już uczestniczysz!',
        ephemeral: true,
      });
    }

    if (new Date() > giveaway.endTime) {
      return await interaction.reply({
        content: '❌ Giveaway się skończył!',
        ephemeral: true,
      });
    }

    giveaway.participants.push(interaction.user.id);
    await giveaway.save();

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Uczestniczysz!')
      .setDescription(`Powodzenia! Aktualnie ${giveaway.participants.length} uczestników`);

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
