const { EmbedBuilder, ChannelType, PermissionFlagsBits } = require('discord.js');

module.exports = {
  id: 'ticket_modal',
  async execute(interaction) {
    const category = interaction.fields.getTextInputValue('ticket_category');
    const description = interaction.fields.getTextInputValue('ticket_description');
    const user = interaction.user;

    // Waliduj kategorię
    const validCategories = ['zakup', 'pomoc', 'reklamacja', 'współpraca'];
    if (!validCategories.includes(category.toLowerCase())) {
      return await interaction.reply({
        content: '❌ Niepoprawna kategoria! Wybierz: Zakup, Pomoc, Reklamacja, Współpraca',
        ephemeral: true,
      });
    }

    const guild = interaction.guild;
    const categoryChannel = guild.channels.cache.find(
      (ch) => ch.type === ChannelType.GuildCategory && ch.name === 'tickety'
    );

    // Utwórz kategorię jeśli nie istnieje
    let ticketCategory = categoryChannel;
    if (!ticketCategory) {
      ticketCategory = await guild.channels.create({
        name: 'tickety',
        type: ChannelType.GuildCategory,
      });
    }

    // Utwórz kanał ticketu
    const ticketChannel = await guild.channels.create({
      name: `ticket-${user.username}`,
      type: ChannelType.GuildText,
      parent: ticketCategory.id,
      permissionOverwrites: [
        {
          id: guild.id,
          deny: [PermissionFlagsBits.ViewChannel],
        },
        {
          id: user.id,
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
        },
        {
          id: guild.roles.cache.find((r) => r.name === 'Moderator')?.id || guild.id,
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
        },
      ],
    });

    // Wyślij wiadomość w tickecie
    const embed = new EmbedBuilder()
      .setColor('#0099FF')
      .setTitle('🎟️ Nowy Ticket')
      .addFields(
        { name: '📝 Kategoria', value: category, inline: true },
        { name: '👤 Użytkownik', value: user.username, inline: true },
        { name: '📄 Opis', value: description },
        { name: '⏰ Data', value: new Date().toLocaleString('pl-PL') }
      )
      .setFooter({ text: 'Moderator odpowie jak najszybciej' });

    await ticketChannel.send({ embeds: [embed] });

    // Odpowiedź do użytkownika
    await interaction.reply({
      content: `✅ Ticket został utworzony! Sprawdź: <#${ticketChannel.id}>`,
      ephemeral: true,
    });
  },
};
