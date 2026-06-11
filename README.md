# 🤖 Discord Bot Graficzny

Profesjonalny bot Discord do serwera graficznego z pełnym systemem Events i Commands.

## 📦 Instalacja

### Wymagania
- Node.js v16+
- npm

### Kroki

1. **Sklonuj repo**
```bash
git clone https://github.com/karolinanowicka905-ai/discord-bot-graficzny.git
cd discord-bot-graficzny
```

2. **Zainstaluj zależności**
```bash
npm install
```

3. **Stwórz plik `.env`**
```bash
cp .env.example .env
```

4. **Uzupełnij dane w `.env`**
```
DISCORD_TOKEN=twój_token_bota
CLIENT_ID=id_aplikacji
GUILD_ID=id_serwera_testowego
```

5. **Uruchom bota**
```bash
npm start
```

## 📂 Struktura Projektu

```
.
├── index.js              # Main bot file
├── package.json          # Dependencies
├── .env.example          # Env template
├── commands/             # Slash commands
├── events/               # Bot events
├── buttons/              # Button interactions
├── modals/               # Modal forms
└── README.md             # This file
```

## 🎨 Dostępne Komendy

### Zarządzanie
- `/cennik` - Wyświetla cennik usług
- `/userinfo` - Info o użytkowniku
- `/serverinfo` - Info o serwerze

### Moderacja
- `/ban` - Banuje użytkownika
- `/kick` - Wyrzuca użytkownika
- `/mute` - Wycisza użytkownika
- `/warn` - Nadaje ostrzeżenie
- `/clear` - Usuwa wiadomości

## 🚀 W Przygotowaniu

- ✅ Propozycje z głosowaniem
- ✅ System liczenia
- ✅ Ostatnia litera
- ✅ Daily Question
- ✅ Tickety
- ✅ Boosy
- ✅ Giveaway

## 📝 Licencja

MIT
