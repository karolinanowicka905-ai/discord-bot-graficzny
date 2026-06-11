# 📚 DOKUMENTACJA - PEŁNY BOT

## ✅ WSZYSTKIE FUNKCJE

### 🎮 SYSTEM EKONOMII
- `/profile` - Twój profil z doświadczeniem
- `/daily` - Nagroda dzienną (500 PLN)
- `/toprank` - Top 10 bogatych użytkowników
- `/transfer` - Prześlij pieniądze
- `/addmoney` - Admin dodaj pieniądze

### 🎁 GIVEAWAY
- `/giveaway` - Stwórz giveaway z limitem czasu
- Automatyczne losowanie zwycięzcy
- Zapisywanie uczestników

### 🎫 TICKETY (PEŁNY SYSTEM)
- `/ticket` - Tworzenie ticketu
- `/closeticket` - Zamknięcie ticketu
- Status: open, in-progress, closed
- Automatyczne zarządzanie uprawnieniami

### 🎮 MINI-GIERKI
- `/rps` - Kamień-Papier-Nożyce (z nagrodami)
- `/bet` - Obstawianie (szansa 50%)
- 🔢 Liczenie (auto-game)
- 🔤 Ostatnia litera (auto-game)

### 📝 LOGI & MODERACJA
- `/logs` - Historia akcji moderatora
- Auto-moderacja: caps lock
- Auto-moderacja: spam
- Automatyczne dodawanie doświadczenia

### 🎨 GRAFIKI & USŁUGI (41 komend)
- `/cennik`, `/promocje`, `/portfolio`
- `/status`, `/kolejka`, `/realizacje`
- I wiele więcej...

### 🛡️ MODERACJA
- `/ban`, `/kick`, `/mute`, `/warn`
- `/clear`, `/lock`, `/unlock`
- I inne...

### 🌐 DASHBOARD
- **URL:** `http://localhost:3000`
- Statystyki serwera
- Top 10 użytkowników
- Lista ticketów
- Logi moderacji

---

## 📦 INSTALACJA

```bash
# Pobierz
cd discord-bot-graficzny

# Zainstaluj paczki (WAŻNE!)
npm install
npm install mongoose node-schedule express cors

# Utwórz .env
DISCORD_TOKEN=twój_token
CLIENT_ID=id_aplikacji
GUILD_ID=id_serwera
MONGODB_URL=mongodb://localhost:27017/discord-bot
DASHBOARD_PORT=3000

# Uruchom
npm start

# Dashboard (w nowym terminalu)
npm run server
```

---

## 🗄️ BAZA DANYCH

Może być lokalna lub cloud (MongoDB Atlas):

```
MongoDB URL: mongodb://localhost:27017/discord-bot
Lub cloud: mongodb+srv://user:pass@cluster.mongodb.net/bot
```

---

## 📊 MODELE DANYCH

### User
```javascript
{
  userId: String,
  username: String,
  money: Number,
  level: Number,
  experience: Number,
  warns: Number,
  boost: Boolean,
  joinDate: Date,
  lastDaily: Date,
  inventory: [String]
}
```

### Ticket
```javascript
{
  ticketId: String,
  channelId: String,
  userId: String,
  category: String,
  status: 'open' | 'in-progress' | 'closed',
  createdAt: Date,
  closedAt: Date
}
```

### Giveaway
```javascript
{
  giveawayId: String,
  prize: String,
  winners: Number,
  participants: [String],
  endTime: Date,
  winnerIds: [String]
}
```

### Log
```javascript
{
  action: String,
  moderator: String,
  target: String,
  reason: String,
  timestamp: Date
}
```

---

## 🎯 WSZYSTKIE KOMENDY

**EKONOMIA:**
- `/profile` `/daily` `/toprank` `/transfer` `/addmoney`

**GIVEAWAY:**
- `/giveaway`

**TICKETY:**
- `/ticket` `/closeticket`

**GIERKI:**
- `/rps` `/bet`

**MODERACJA:**
- `/ban` `/unban` `/kick` `/mute` `/unmute` `/warn` `/clear` `/slowmode` `/lock` `/unlock` `/logs`

**GRAFIKI & USŁUGI:**
- `/cennik` `/promocje` `/legitcheck` `/drop` `/zaproszenia` `/nadaj` `/embed` `/konkurs` `/portfolio` `/realizacje` `/opinia` `/vouch` `/status` `/kolejka` `/pracownik` `/ranking` `/faq` `/sociale` `/regulamin` `/oferta` `/partnerzy`

**UTILITY:**
- `/userinfo` `/serverinfo` `/avatar` `/roleinfo` `/movie` `/announce` `/say`

---

## 🚀 RAZEM: **61 FUNKCJI**

✅ Kompletny system ekonomii
✅ Baza danych MongoDB
✅ Dashboard webowy
✅ Pełny system ticketów
✅ Giveaway system
✅ Mini-gierki z nagrodami
✅ Auto-moderacja
✅ Logging zdarzeń
✅ Poziomy doświadczenia
✅ I wiele więcej!

---

**Bot jest GOTOWY DO UŻYTKU!** 🎉
