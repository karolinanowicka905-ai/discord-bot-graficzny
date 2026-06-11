module.exports = {
  name: 'guildMemberUpdate',
  async execute(oldMember, newMember, client) {
    // Sprawdź czy boost się zmienił
    const oldBoosts = oldMember.premiumSince;
    const newBoosts = newMember.premiumSince;

    // Jeśli użytkownik wbił boost
    if (!oldBoosts && newBoosts) {
      const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
      
      const boostChannel = newMember.guild.channels.cache.find(ch => ch.name === 'boosty');
      
      if (boostChannel) {
        const embed = new EmbedBuilder()
          .setColor('#FF73FA')
          .setTitle('🚀 BOOST!')
          .setDescription(`${newMember.user.username} wbił boost dla serwera!`)
          .setThumbnail(newMember.user.displayAvatarURL())
          .addFields(
            { name: '🎁 Nagroda', value: 'Rola boostera + role customs', inline: false },
            { name: '🙏 Dziękujemy!', value: 'Twój wkład jest bezcenny dla naszej społeczności' }
          )
          .setFooter({ text: `Boost od: ${newMember.user.username}` });

        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setCustomId('claim_boost_reward')
            .setLabel('📦 Odbierz nagrodę')
            .setStyle(ButtonStyle.Success)
        );

        await boostChannel.send({ embeds: [embed], components: [row] });

        // Nadaj rolę boostera
        const boosterRole = newMember.guild.roles.cache.find(r => r.name === 'Booster');
        if (boosterRole) {
          await newMember.roles.add(boosterRole);
        }
      }
    }
  },
};
