const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('drop')
    .setDescription('Losowanie nagrody na kanale drop'),

  async execute(interaction) {
    const rewards = [
      { emoji: '💰', name: '10% zniżki', value: 0.1 },
      { emoji: '🎁', name: 'Darmowa miniaturka', value: 0.2 },
      { emoji: '👤', name: 'Darmowy avatar', value: 0.3 },
      { emoji: '💳', name: '5 PLN na saldo', value: 0.4 },
    ];

    const random = Math.random();
    let selectedReward = rewards[0];
    
    for (let reward of rewards) {
      if (random <= reward.value) {
        selectedReward = reward;
        break;
      }
    }

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('🎰 DROP NAGRODY')
      .setDescription(`Wylosowana nagroda: **${selectedReward.emoji} ${selectedReward.name}**`)
      .setFooter({ text: `Nagroda dla: ${interaction.user.username}` });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('claim_reward')
        .setLabel('Odebrać nagrodę')
        .setStyle(ButtonStyle.Green)
    );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};
