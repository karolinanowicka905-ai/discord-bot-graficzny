const { EmbedBuilder } = require('discord.js');

module.exports = {
  id: 'verify_button',
  async execute(interaction) {
    const verifiedRole = interaction.guild.roles.cache.find(r => r.name === 'Zweryfikowany');

    if (!verifiedRole) {
      return await interaction.reply({ content: '❌ Rola weryfikacji nie istnieje!', ephemeral: true });
    }

    if (interaction.member.roles.cache.has(verifiedRole.id)) {
      return await interaction.reply({ content: '✅ Już jesteś zweryfikowany!', ephemeral: true });
    }

    await interaction.member.roles.add(verifiedRole);

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Weryfikacja')
      .setDescription('Zostałeś pomyślnie zweryfikowany!');

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
