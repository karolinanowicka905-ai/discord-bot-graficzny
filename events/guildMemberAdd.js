const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member, client) {
    const guild = member.guild;
    const welcomeChannel = guild.channels.cache.find(ch => ch.name === 'powitania');

    if (!welcomeChannel) return;

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('👋 Witaj na naszym serwerze!')
      .setDescription(`Witaj ${member.user.username}!`)
      .addFields(
        { name: '📊 Liczba członków', value: `${guild.memberCount}`, inline: true },
        { name: '🔒 Zweryfikuj się', value: 'Kliknij przycisk poniżej', inline: true }
      )
      .setThumbnail(member.user.displayAvatarURL())
      .setFooter({ text: guild.name });

    const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('verify_button')
        .setLabel('✅ Zweryfikuj się')
        .setStyle(ButtonStyle.Green)
    );

    await welcomeChannel.send({ embeds: [embed], components: [row] });

    const startRole = guild.roles.cache.find(r => r.name === 'Członek');
    if (startRole) {
      await member.roles.add(startRole);
    }
  },
};
