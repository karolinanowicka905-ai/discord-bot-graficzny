module.exports = {
  id: 'suggest_no',
  async execute(interaction) {
    const message = interaction.message;
    
    // Dodaj reaction
    await message.react('❌');
    await interaction.reply({ content: '❌ Zagłosowałeś "przeciw"', ephemeral: true });
  },
};
