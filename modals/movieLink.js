const { EmbedBuilder } = require('discord.js');

module.exports = {
  id: 'movie_link_modal',
  async execute(interaction) {
    const url = interaction.fields.getTextInputValue('movie_url');
    const title = interaction.fields.getTextInputValue('movie_title');

    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle(`🎥 ${title}`)
      .setURL(url)
      .setDescription('Kliknij aby obejrzeć film na YouTube');

    await interaction.reply({ embeds: [embed] });
  },
};
