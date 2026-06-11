const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const Log = require('../models/Log');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('logs')
    .setDescription('Pokaż logi moderacji')
    .addUserOption(option =>
      option.setName('użytkownik').setDescription('Użytkownik').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const user = interaction.options.getUser('użytkownik');
    const query = user ? { target: user.id } : {};
    const logs = await Log.find(query).sort({ timestamp: -1 }).limit(10);

    if (logs.length === 0) {
      return await interaction.reply({
        content: '📝 Brak logów',
        ephemeral: true,
      });
    }

    const fields = logs.map(log => ({
      name: `${log.action} | ${new Date(log.timestamp).toLocaleString('pl-PL')}`,
      value: `**Moderator:** ${log.moderator}\n**Target:** ${log.target}\n**Powód:** ${log.reason || 'Brak'}`,
      inline: false,
    }));

    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('📝 Logi Moderacji')
      .addFields(fields);

    await interaction.reply({ embeds: [embed] });
  },
};
