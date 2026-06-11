const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot) return;

    // Jeśli wiadomość zawiera #sugestia
    if (message.channel.name === 'propozycje' && message.content) {
      const embed = new EmbedBuilder()
        .setColor('#FFA500')
        .setTitle('💡 Propozycja')
        .setDescription(message.content)
        .setAuthor({ name: message.author.username, iconURL: message.author.displayAvatarURL() })
        .setFooter({ text: 'Głosuj aby wyrazić opinię' });

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('suggest_yes')
          .setEmoji('✅')
          .setStyle(ButtonStyle.Green),
        new ButtonBuilder()
          .setCustomId('suggest_no')
          .setEmoji('❌')
          .setStyle(ButtonStyle.Red)
      );

      await message.reply({ embeds: [embed], components: [row] });
      await message.delete();
    }
  },
};
