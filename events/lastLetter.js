module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot) return;

    // Jeśli kanał to ostatnia litera
    if (message.channel.name === 'ostatnia-litera') {
      const { EmbedBuilder } = require('discord.js');
      
      const word = message.content.trim().toLowerCase();
      
      // Sprawdź czy to słowo
      if (word.length === 0 || /[^a-ząćęłńóśźż]/.test(word)) {
        await message.delete();
        const embed = new EmbedBuilder()
          .setColor('#FF0000')
          .setTitle('❌ To nie jest słowo!')
          .setDescription('Wpisz prawidłowe słowo bez znaków specjalnych');
        
        await message.reply({ embeds: [embed], ephemeral: true });
        return;
      }

      // Pobierz ostatnią wiadomość
      const lastMessage = (await message.channel.messages.fetch({ limit: 2 })).reverse().find((m, i) => i !== 0);
      
      // Sprawdź czy ta sama osoba pisze
      if (lastMessage && lastMessage.author.id === message.author.id) {
        await message.delete();
        const embed = new EmbedBuilder()
          .setColor('#FF0000')
          .setTitle('❌ Nie możesz pisać dwa razy z rzędu!')
          .setDescription(`${message.author.username}, poczekaj na inną osobę!`);
        
        await message.reply({ embeds: [embed], ephemeral: true });
        return;
      }

      // Sprawdź ostatnią literę poprzedniego słowa
      if (lastMessage && !lastMessage.author.bot) {
        const lastWord = lastMessage.content.trim().toLowerCase();
        const lastLetter = lastWord[lastWord.length - 1];
        const firstLetter = word[0];

        if (lastLetter !== firstLetter) {
          await message.delete();
          const embed = new EmbedBuilder()
            .setColor('#FF0000')
            .setTitle('❌ Błędna litera!')
            .setDescription(`Poprzednie słowo: **${lastWord}**\nKończy się na: **${lastLetter}**\nTwoje słowo musi zaczynać się na: **${lastLetter}**`);
          
          await message.reply({ embeds: [embed], ephemeral: true });
          return;
        }
      }

      // Słowo jest poprawne
      const embed = new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Poprawnie!')
        .setDescription(`${message.author.username}: **${word}**\nEnczy się na: **${word[word.length - 1]}**`);
      
      await message.react('✅');
    }
  },
};
