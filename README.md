# 🚀 GrowEasy AI Importer

An AI-powered CSV Importer that intelligently extracts CRM lead information from CSV files with different formats and converts them into the GrowEasy CRM structure.

## ✨ Features

- 📂 Drag & Drop CSV Upload
- 📋 CSV Preview
- 🤖 AI-powered field mapping
- 📊 CRM Record Extraction
- 📥 Download Processed CSV
- 📱 Responsive UI
- ⚡ Loading Indicators
- 🔔 Toast Notifications
- ❌ Error Handling

---

# 🛠 Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Shadcn UI

### Backend

- Node.js
- Express
- TypeScript

### AI

- OpenRouter AI
- Gemini (Optional)

### CSV

- PapaParse

---

# 📁 Project Structure

```
GrowEasy-AI-Importer
│
├── client
│
├── server
│
├── screenshots
│
├── README.md
│
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/GrowEasy-AI-Importer.git
```

```
cd GrowEasy-AI-Importer
```

---

## Backend

```
cd server
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
OPENROUTER_API_KEY=YOUR_API_KEY
```

Run

```bash
npm run dev
```

---

## Frontend

```
cd client
```

Install dependencies

```bash
npm install
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run

```bash
npm run dev
```

---

# 🌐 Deployment

Frontend

Vercel

Backend

Render



# 🧠 AI Mapping

The application intelligently maps CSV columns into the GrowEasy CRM schema regardless of their original names.

Example mappings:

| CSV Column | CRM Field |
|------------|-----------|
| Full Name | name |
| Email Address | email |
| Phone | mobile_without_country_code |
| Company Name | company |
| Notes | crm_note |

---

# 📄 API

## Health Check

```
GET /
```

Returns

```json
{
  "success": true,
  "message": "GrowEasy AI Importer API is running"
}
```

---

## Import CSV

```
POST /api/import
```

Request

```json
{
  "rows": [...]
}
```

Response

```json
{
  "success": true,
  "data": {
    "records": [],
    "skipped": []
  }
}
```

---

# 🚀 Future Improvements

- Batch AI Processing
- Retry Failed Requests
- Virtualized Tables
- Authentication
- CRM Integrations

---

# 👨‍💻 Author

**Manasa Sirangi**

GitHub:
https://github.com/manasa-2003-dev

LinkedIn:
(Add your LinkedIn profile here)

---

# 📜 License

MIT License


<img width="1627" height="743" alt="Screenshot 2026-07-12 180345" src="https://github.com/user-attachments/assets/cac86861-a9af-415f-8af9-796e42815bae" />

<img width="1779" height="836" alt="Screenshot 2026-07-12 180412" src="https://github.com/user-attachments/assets/3bc93552-fa07-4247-a423-c0ab64cd12ff" />

<img width="1539" height="721" alt="Screenshot 2026-07-12 180533" src="https://github.com/user-attachments/assets/d99c5ab2-4ef2-492b-a445-8d19e958ec9d" />


