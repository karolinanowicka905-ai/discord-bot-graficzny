module.exports = {
  id: 'suggest_yes',
  async execute(interaction) {
    const message = interaction.message;
    
    // Dodaj reaction
    await message.react('✅');
    await interaction.reply({ content: '✅ Zagłosowałeś "za"', ephemeral: true });
  },
};
