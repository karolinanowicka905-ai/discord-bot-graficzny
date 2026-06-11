module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot) return;

    // Jeśli kanał to liczenie
    if (message.channel.name === 'liczenie') {
      const { EmbedBuilder } = require('discord.js');
      
      // Pobierz ostatnią wiadomość
      const lastMessage = (await message.channel.messages.fetch({ limit: 2 })).reverse().find((m, i) => i !== 0);
      
      // Sprawdź czy ta sama osoba pisze
      if (lastMessage && lastMessage.author.id === message.author.id) {
        const embed = new EmbedBuilder()
          .setColor('#FF0000')
          .setTitle('❌ Błąd')
          .setDescription(`${message.author.username}, nie możesz pisać dwa razy z rzędu!`);
        
        await message.reply({ embeds: [embed], ephemeral: true });
        await message.delete();
        return;
      }

      // Pobierz liczbę z ostatniej wiadomości
      let expectedNumber = 1;
      if (lastMessage && !isNaN(lastMessage.content)) {
        expectedNumber = parseInt(lastMessage.content) + 1;
      }

      // Sprawdź czy liczba jest poprawna
      if (isNaN(message.content) || parseInt(message.content) !== expectedNumber) {
        const embed = new EmbedBuilder()
          .setColor('#FF0000')
          .setTitle('❌ Błędna liczba!')
          .setDescription(`Oczekiwana liczba: **${expectedNumber}**\nWpisana liczba: **${message.content}**\n\n🔄 Licznik został resetowany!`);
        
        await message.reply({ embeds: [embed] });
        await message.delete();
        return;
      }

      // Liczba jest poprawna
      const embed = new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Poprawnie!')
        .setDescription(`${message.author.username} wpisał: **${message.content}**`);
      
      await message.react('✅');
    }
  },
};
