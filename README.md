# Dezastrul de la Fukushima - Platformă Educațională

Platformă web educațională în limba română despre dezastrul nuclear de la Fukushima Daiichi din martie 2011.

## Caracteristici

### 📚 Conținut Educațional
- **Pagina Principală**: Prezentare generală a dezastrului și repere cheie
- **Istoric**: Cronologie detaliată a evenimentelor din 11-15 martie 2011
- Informații despre cutremur, tsunami și criza nucleară
- Consecințe pe termen scurt și lung
- Situația actuală și procesul de decontaminare

### 🤖 Asistent AI Integrat
- Chatbot inteligent bazat pe Netlify Functions
- Răspunde la întrebări despre Fukushima în limba română
- Informații despre cauze, consecințe, tehnologie nucleară și impact global

### 🎯 Quiz Interactiv
- 10 întrebări cu răspunsuri multiple
- Verificare instantanee a răspunsurilor
- Scor final și feedback personalizat
- Posibilitate de a relua quiz-ul

## Tehnologii Utilizate

- **Next.js** - Framework React pentru site-ul static
- **Netlify Functions** - Backend serverless pentru asistentul AI
- **Markdown** - Gestionarea conținutului
- **Tailwind CSS** - Styling
- **Stackbit** - CMS pentru editarea vizuală

## Structura Proiectului

```
/content/pages/
  - index.md          # Pagina principală
  - istoric.md        # Cronologie detaliată
  - asistent.md       # Interfață chatbot AI
  - quiz.md           # Quiz interactiv

/netlify/functions/
  - ai-assistant.js   # Funcție serverless pentru AI

/content/data/
  - header.json       # Configurare navigație
  - footer.json       # Configurare footer
  - site.json         # Configurare generală
```

## Dezvoltare Locală

```bash
# Instalare dependințe
npm install

# Pornire server de dezvoltare
npm run dev

# Sau cu Netlify CLI pentru funcții serverless
netlify dev
```

Site-ul va fi disponibil la `http://localhost:3000` (sau `http://localhost:8888` cu Netlify CLI).

## Deploy pe Netlify

Site-ul este configurat pentru deploy automat pe Netlify:

```bash
# Build pentru producție
npm run build
```

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/netlify-templates/content-ops-starter)

## Conținut Educațional

### Tematici Acoperite
- Contextul geologic și seismic al Japoniei
- Centrala nucleară Fukushima Daiichi
- Cutremurul Tōhoku de magnitudine 9.1
- Tsunami-ul devastator
- Topirea nucleului în 3 reactoare
- Exploziile de hidrogen
- Evacuarea a peste 154,000 de persoane
- Eliberarea de radiații
- Impactul economic (200+ miliarde USD)
- Procesul de decontaminare
- Lecții pentru industria nucleară globală

## Funcționalitate AI

Asistentul AI poate răspunde la întrebări despre:
- Cronologia evenimentelor
- Aspecte tehnice ale accidentului
- Consecințe umane și economice
- Tehnologia reactoarelor nucleare
- Sistemele de siguranță
- Impactul asupra politicii energetice
- Situația actuală

## Dezvoltare cu Netlify Visual Editor

Pentru a dezvolta cu editorul vizual Netlify:

```bash
npm install -g @stackbit/cli
stackbit dev
```

Acest lucru va deschide editorul vizual Netlify pentru proiectul tău.

## Licență

Acest proiect este o platformă educațională cu scop informativ, bazată pe Netlify Content Ops Starter.
