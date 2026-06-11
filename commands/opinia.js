const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('opinia')
    .setDescription('Dodaj opinię klienta')
    .addUserOption(option =>
      option.setName('klient').setDescription('Klient').setRequired(true)
    )
    .addStringOption(option =>
      option.setName('tekst').setDescription('Treść opinii').setRequired(true)
    ),

  async execute(interaction) {
    const client = interaction.options.getUser('klient');
    const text = interaction.options.getString('tekst');

    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle('⭐ Opinia Klienta')
      .setThumbnail(client.displayAvatarURL())
      .addFields(
        { name: '👤 Klient', value: client.username },
        { name: '💭 Opinia', value: text },
        { name: '⭐ Ocena', value: '★★★★★' }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
