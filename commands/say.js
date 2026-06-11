const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Bot wysyła wiadomość')
    .addStringOption(option =>
      option.setName('wiadomość').setDescription('Treść wiadomości').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const message = interaction.options.getString('wiadomość');
    await interaction.channel.send(message);
    await interaction.reply({ content: '✅ Wiadomość wysłana!', ephemeral: true });
  },
};
