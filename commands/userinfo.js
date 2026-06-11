const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Wyświetla info o użytkowniku')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(false)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id);

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle(`Info o ${user.username}`)
      .setThumbnail(user.displayAvatarURL())
      .addFields(
        { name: '📝 Nazwa', value: user.username, inline: true },
        { name: '🆔 ID', value: user.id, inline: true },
        { name: '📅 Konto utworzone', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>` },
        { name: '📅 Dołączył', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>` },
        { name: '🏷️ Role', value: member.roles.cache.map(r => r.toString()).join(', ') || 'Brak' }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
