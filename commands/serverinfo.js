const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Wyświetla info o serwerze'),

  async execute(interaction) {
    const guild = interaction.guild;

    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle(guild.name)
      .setThumbnail(guild.iconURL())
      .addFields(
        { name: '🆔 ID', value: guild.id, inline: true },
        { name: '👥 Członkowie', value: `${guild.memberCount}`, inline: true },
        { name: '📅 Utworzony', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>` },
        { name: '💬 Kanały', value: `${guild.channels.cache.size}`, inline: true },
        { name: '🏷️ Role', value: `${guild.roles.cache.size}`, inline: true },
        { name: '🎉 Boosy', value: `${guild.premiumSubscriptionCount}`, inline: true }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
