module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    // Ignoruj wiadomości od botów
    if (message.author.bot) return;

    // Przykład: Prefix commands (opcjonalnie)
    if (message.content.startsWith('!')) {
      const args = message.content.slice(1).split(/ +/);
      const command = args.shift().toLowerCase();
      
      // Logowanie
      console.log(`Komenda: ${command}, Autor: ${message.author.username}`);
    }
  },
};
