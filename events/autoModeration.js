const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const User = require('../models/User');

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot) return;

    // Auto-moderacja: Caps lock
    const caps = (message.content.match(/[A-Z]/g) || []).length;
    const total = (message.content.match(/[a-zA-Z]/g) || []).length;

    if (total > 5 && caps / total > 0.7) {
      await message.reply('⚠️ Mniej caps locka!');
      return;
    }

    // Auto-moderacja: Spam
    const recentMessages = await message.channel.messages.fetch({ limit: 3 });
    const userMessages = recentMessages.filter(m => m.author.id === message.author.id).size;
    if (userMessages >= 3) {
      await message.reply('⚠️ Powoli z wiadomościami!');
      return;
    }

    // Dodaj doświadczenie
    const userDoc = await User.findOne({ userId: message.author.id });
    if (userDoc) {
      userDoc.experience += Math.floor(Math.random() * 10) + 1;
      
      // Levelup
      if (userDoc.experience >= userDoc.level * 100) {
        userDoc.level += 1;
        userDoc.experience = 0;
        const embed = new EmbedBuilder()
          .setColor('#00FF00')
          .setTitle('⭐ LEVEL UP!')
          .setDescription(`${message.author.username} osiągnął level ${userDoc.level}!`);
        await message.reply({ embeds: [embed] });
      }
      
      await userDoc.save();
    }
  },
};
