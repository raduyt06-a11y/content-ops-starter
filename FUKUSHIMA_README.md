# Dezastrul de la Fukushima - Site Educațional

Un site web educațional despre dezastrul nuclear de la Fukushima din 2011, cu conținut în limba română, asistent AI interactiv și quiz educațional.

## Caracteristici

### 1. **Conținut Educațional Complet**
- Cronologie detaliată a evenimentelor din martie 2011
- Informații despre impactul și consecințele dezastrului
- Lecții învățate pentru siguranța nucleară globală

### 2. **Asistent AI Interactiv**
- Chatbot bazat pe ChatGPT specializat în dezastrul Fukushima
- Răspunde întrebărilor în limba română
- API securizat prin Netlify Functions

### 3. **Quiz Educațional**
- 10 întrebări despre evenimentele de la Fukushima
- Explicații detaliate pentru fiecare răspuns
- Sistem de punctaj și evaluare

## Instalare și Configurare

### Cerințe Prealabile
- Node.js v18.20.8 sau mai nou
- Cont Netlify
- Cheie API OpenAI

### Pași de Instalare

1. **Clonează repository-ul**
   ```bash
   git clone <repository-url>
   cd dezastrulfukushima
   ```

2. **Instalează dependențele**
   ```bash
   npm install
   ```

3. **Configurează variabilele de mediu**

   Copiază `.env-example` la `.env`:
   ```bash
   cp .env-example .env
   ```

   Adaugă cheia API OpenAI în fișierul `.env`:
   ```
   OPENAI_API_KEY=sk-your-openai-api-key-here
   ```

   **Pentru producție în Netlify:**
   - Mergi la Site Settings > Environment Variables
   - Adaugă variabila `OPENAI_API_KEY` cu cheia ta OpenAI
   - Documentație: https://docs.netlify.com/environment-variables/overview/

4. **Rulează în modul de dezvoltare**
   ```bash
   npm run dev
   ```

   Site-ul va fi disponibil la `http://localhost:3000`

## Structura Proiectului

```
/
├── content/pages/
│   ├── index.md              # Pagina principală
│   └── fukushima.md          # Pagina Fukushima (conținut + AI + quiz)
│
├── netlify/functions/
│   └── chat.mts              # API function pentru ChatGPT
│
├── src/components/
│   ├── blocks/
│   │   ├── AIAssistantBlock/ # Componenta asistent AI
│   │   └── QuizBlock/        # Componenta quiz
│   └── components-registry.ts
│
└── .env-example              # Template pentru variabile de mediu
```

## Cum Funcționează

### Asistentul AI

1. **Frontend** (`AIAssistantBlock/index.tsx`):
   - Interface de chat cu istoric mesaje
   - Input pentru întrebări
   - Afișare răspunsuri în timp real

2. **Backend** (`netlify/functions/chat.mts`):
   - Primește întrebările de la frontend
   - Face request la OpenAI API
   - Returnează răspunsuri în limba română
   - System prompt specializat pentru Fukushima

### Quiz-ul

- 10 întrebări cu răspunsuri multiple
- Sistem de verificare instant
- Explicații detaliate pentru fiecare răspuns
- Calculare automată a punctajului
- Opțiune de restart

## Deployment pe Netlify

### Deployment Automat

1. Push codul pe GitHub
2. Conectează repository-ul la Netlify
3. Adaugă variabila de mediu `OPENAI_API_KEY` în Netlify
4. Deploy-ul se face automat la fiecare push

### Configurare Manuală

```bash
# Instalează Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

## Obținerea Cheii API OpenAI

1. Creează un cont pe [OpenAI Platform](https://platform.openai.com/)
2. Navighează la [API Keys](https://platform.openai.com/api-keys)
3. Creează o nouă cheie API
4. **Important**: Păstrează cheia în siguranță și nu o împărtășește public
5. Adaugă credite la cont pentru a putea folosi API-ul

## Costuri Estimate

API-ul OpenAI folosește modelul `gpt-3.5-turbo`:
- ~$0.002 per 1K tokens (aproximativ 750 cuvinte)
- Quiz-ul funcționează complet local (fără costuri)
- Pentru uz educațional moderat: ~$5-10/lună

## Tehnologii Utilizate

- **Next.js 15** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Netlify Functions** - Serverless backend
- **OpenAI GPT-3.5** - AI Assistant
- **Markdown** - Content management

## Dezvoltare Ulterioară

Posibile îmbunătățiri viitoare:
- [ ] Adăugare galerie foto cu imagini din arhivă
- [ ] Timeline interactiv
- [ ] Secțiune resurse suplimentare
- [ ] Traducere în multiple limbi
- [ ] Integrare cu date în timp real despre decontaminare

## Licență

Vezi fișierul LICENSE pentru detalii.

## Suport

Pentru probleme sau întrebări:
- Verifică documentația Netlify: https://docs.netlify.com
- OpenAI API Docs: https://platform.openai.com/docs
