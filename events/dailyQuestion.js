const schedule = require('node-schedule');
const { EmbedBuilder } = require('discord.js');

let dailyQuestionIndex = 0;
const questions = [
  'Jakie jest Twoje ulubione hobby?',
  'Jaki jest Twój ulubiony film?',
  'Co oznacza dla Ciebie sukces?',
  'Jaki jest Twój ulubiony gatunek muzyki?',
  'Jeśli mógłbyś podróżować do dowolnego miejsca, dokąd byś poszedł?',
  'Jakie są Twoje długoterminowe cele?',
  'Jakie nowe umiejętności chciałbyś się nauczyć?',
  'Kto jest Twoim największym inspiratorem?',
  'Jakie jest Twoje najlepsze wspomnienie?',
  'Jak spędzasz idealny dzień?',
];

module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    // Codziennie o 08:00
    schedule.scheduleJob('0 8 * * *', async () => {
      console.log('📅 Wysyłam Daily Question...');

      // Pobierz wszystkie serwery
      client.guilds.cache.forEach(async (guild) => {
        const questionChannel = guild.channels.cache.find(ch => ch.name === 'pytanie-dnia');
        
        if (questionChannel) {
          const question = questions[dailyQuestionIndex % questions.length];
          
          const embed = new EmbedBuilder()
            .setColor('#FFD700')
            .setTitle('📅 Pytanie Dnia')
            .setDescription(question)
            .setTimestamp()
            .setFooter({ text: 'Odpowiadaj w wątku poniżej!' });

          const message = await questionChannel.send({ embeds: [embed] });
          
          // Utwórz wątek
          await message.startThread({
            name: `Pytanie: ${question.substring(0, 50)}...`,
            autoArchiveDuration: 60,
          });

          dailyQuestionIndex++;
        }
      });
    });
  },
};
