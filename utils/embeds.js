const { EmbedBuilder } = require('discord.js');

const createErrorEmbed = (message) => {
  return new EmbedBuilder()
    .setColor('#FF0000')
    .setTitle('❌ Błąd')
    .setDescription(message);
};

const createSuccessEmbed = (title, message) => {
  return new EmbedBuilder()
    .setColor('#00FF00')
    .setTitle(`✅ ${title}`)
    .setDescription(message);
};

const createInfoEmbed = (title, message) => {
  return new EmbedBuilder()
    .setColor('#0099FF')
    .setTitle(`ℹ️ ${title}`)
    .setDescription(message);
};

module.exports = {
  createErrorEmbed,
  createSuccessEmbed,
  createInfoEmbed,
};
