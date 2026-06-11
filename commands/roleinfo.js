const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roleinfo')
    .setDescription('Informacje o roli')
    .addRoleOption(option =>
      option.setName('rola').setDescription('Rola').setRequired(true)
    ),

  async execute(interaction) {
    const role = interaction.options.getRole('rola');
    const members = interaction.guild.members.cache.filter(m => m.roles.cache.has(role.id));

    const embed = new EmbedBuilder()
      .setColor(role.color || '#0099FF')
      .setTitle(`Info o ${role.name}`)
      .addFields(
        { name: '🆔 ID', value: role.id, inline: true },
        { name: '👥 Członkowie', value: `${members.size}`, inline: true },
        { name: '📅 Utworzona', value: `<t:${Math.floor(role.createdTimestamp / 1000)}:R>` },
        { name: '📍 Pozycja', value: `${role.position}`, inline: true },
        { name: '🔓 Mentowalna', value: role.mentionable ? 'Tak' : 'Nie', inline: true }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
