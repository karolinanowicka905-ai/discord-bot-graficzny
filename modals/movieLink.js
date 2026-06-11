const { EmbedBuilder } = require('discord.js');

module.exports = {
  id: 'movie_modal',
  async execute(interaction) {
    const title = interaction.fields.getTextInputValue('movie_title');
    const url = interaction.fields.getTextInputValue('movie_url');

    // Sprawdź czy to YouTube
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      return await interaction.reply({
        content: '❌ Link musi być z YouTube!',
        ephemeral: true,
      });
    }

    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle(`🎬 ${title}`)
      .setURL(url)
      .setDescription('Kliknij aby obejrzeć film')
      .setFooter({ text: `Dodane przez: ${interaction.user.username}` });

    await interaction.reply({ embeds: [embed] });
  },
};
