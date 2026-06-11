const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('closeticket')
    .setDescription('Zamknij ticket')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const channel = interaction.channel;

    // Sprawdź czy to kanał ticketu
    if (!channel.name.startsWith('ticket-')) {
      return await interaction.reply({
        content: '❌ To nie jest kanał ticketu!',
        ephemeral: true,
      });
    }

    await interaction.reply('🗑️ Zamykam ticket za 5 sekund...');

    setTimeout(async () => {
      await channel.delete();
    }, 5000);
  },
};
