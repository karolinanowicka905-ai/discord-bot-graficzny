const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('zaproszenia')
    .setDescription('Pokazuje statystykę zaproszonych osób'),

  async execute(interaction) {
    const member = interaction.member;
    const invites = await interaction.guild.invites.fetch();
    const userInvites = invites.filter(inv => inv.inviter.id === member.user.id);
    
    const totalInvites = userInvites.reduce((acc, inv) => acc + inv.uses, 0);

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('📊 Statystyka Zaproszień')
      .setThumbnail(member.user.displayAvatarURL())
      .addFields(
        { name: '👤 Użytkownik', value: member.user.username, inline: true },
        { name: '📈 Zaproszeni', value: `${totalInvites}`, inline: true },
        { name: '🔗 Aktywne zaproszenia', value: `${userInvites.size}`, inline: true },
        { name: '📅 Dołączył', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>` }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
