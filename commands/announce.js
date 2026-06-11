const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Wysyła ogłoszenie')
    .addStringOption(option =>
      option.setName('tytuł').setDescription('Tytuł ogłoszenia').setRequired(true)
    )
    .addStringOption(option =>
      option.setName('treść').setDescription('Treść ogłoszenia').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const title = interaction.options.getString('tytuł');
    const content = interaction.options.getString('treść');

    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle(`📢 ${title}`)
      .setDescription(content)
      .setTimestamp();

    await interaction.channel.send({ embeds: [embed] });
    await interaction.reply({ content: '✅ Ogłoszenie wysłane!', ephemeral: true });
  },
};
