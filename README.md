# MediTriage AI

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111111)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=ffffff)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=ffffff)
![Express](https://img.shields.io/badge/Express.js-111111?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=ffffff)

> Full-stack AI-powered health symptom triage platform with rule-based safety logic, AI-generated explanations, authenticated history, and PDF report downloads.

MediTriage AI helps users assess the urgency of symptoms through a modern healthcare dashboard experience. It combines deterministic triage rules with optional Gemini/OpenAI-style explanation generation while avoiding medical diagnosis language.

**Important:** This project does not diagnose disease. It only provides symptom urgency guidance and recommended next steps.

---

## Overview

MediTriage AI is a production-style full-stack healthcare SaaS prototype built for clean user experience, secure authentication, and safe medical triage workflows.

Users can create an account, complete a multi-step symptom assessment, receive a structured triage result, view previous reports, and download PDF summaries. The backend always runs rule-based triage first, then uses AI only to explain the urgency and next steps.

---

## Features

| Area | Features |
| --- | --- |
| Authentication | Register, login, logout, JWT cookie sessions, protected dashboard routes |
| Symptom Triage | Multi-step assessment, symptoms selector, severity, duration, temperature, medical history |
| AI Explanation | Safe AI prompt, non-diagnostic output, fallback response if AI is unavailable |
| Safety Rules | Emergency symptoms always override AI output |
| Dashboard | Health score cards, activity chart, recent reports, quick actions |
| History | Previous reports, risk badges, search, delete reports |
| PDF Reports | Download assessment reports as professional PDFs |
| UI/UX | Responsive design, dark mode, loading states, toast notifications, premium SaaS styling |

---

## Screenshots

> Add your final screenshots here before submitting to recruiters or internship applications.

| Landing Page | Dashboard |
| --- | --- |
| `screenshots/landing.png` | `screenshots/dashboard.png` |

| Symptom Checker | Result Page |
| --- | --- |
| `screenshots/symptom-checker.png` | `screenshots/result.png` |

| History | PDF Report |
| --- | --- |
| `screenshots/history.png` | `screenshots/pdf-report.png` |

---

## Tech Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui-style reusable components
- Framer Motion
- Lucide React
- Recharts
- Axios

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT authentication
- bcryptjs
- cookie-parser
- cors
- dotenv
- pdfkit

### AI

- Gemini API integration-ready
- OpenAI-compatible architecture possible
- Safe fallback explanation if AI API is unavailable

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Architecture

```mermaid
graph TD
  A["User Browser"] --> B["Next.js Frontend"]
  B --> C["Axios API Client"]
  C --> D["Express Backend API"]
  D --> E["JWT Cookie Auth Middleware"]
  E --> F["Controllers"]
  F --> G["Rule-Based Triage Engine"]
  G --> H["AI Explanation Service"]
  F --> I["MongoDB Atlas via Mongoose"]
  F --> J["PDFKit Report Generator"]
  H --> K["Gemini API / OpenAI API"]
```

## Request Flow

```mermaid
sequenceDiagram
  participant U as User
  participant F as Next.js Frontend
  participant A as Express API
  participant R as Rule Engine
  participant AI as AI Service
  participant DB as MongoDB

  U->>F: Submit symptom assessment
  F->>A: POST /api/symptoms/analyze
  A->>R: Run rule-based triage
  R-->>A: Urgency level and action
  A->>AI: Generate safe explanation
  AI-->>A: Structured explanation or fallback
  A->>DB: Save report
  DB-->>A: Stored report
  A-->>F: Report JSON
  F-->>U: Dynamic result page
```

---

## Folder Structure

```text
MediTriage AI
├── src
│   ├── app
│   │   ├── dashboard
│   │   ├── history
│   │   ├── login
│   │   ├── profile
│   │   ├── register
│   │   ├── result
│   │   └── symptom-checker
│   ├── components
│   │   ├── ui
│   │   ├── app-shell.tsx
│   │   ├── auth-provider.tsx
│   │   └── toast.tsx
│   ├── lib
│   │   └── api
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   ├── authController.js
│   │   └── symptomController.js
│   ├── middleware
│   │   ├── authMiddleware.js
│   │   └── dbMiddleware.js
│   ├── models
│   │   ├── User.js
│   │   └── SymptomReport.js
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── symptomRoutes.js
│   ├── services
│   │   ├── aiService.js
│   │   └── pdfService.js
│   ├── utils
│   │   └── triageRules.js
│   └── index.js
├── .env.example
├── package.json
└── README.md
```

---

## Installation

```bash
git clone https://github.com/your-username/meditriage-ai.git
cd meditriage-ai
npm install
```

Create a `.env` file:

```bash
cp .env.example .env
```

Then update the values for your local environment.

---

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | Backend API port |
| `NODE_ENV` | Runtime environment |
| `MONGO_URI` | MongoDB Atlas or local MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT cookies |
| `JWT_EXPIRES_IN` | JWT expiration window |
| `CLIENT_URL` | Allowed frontend origins for CORS |
| `NEXT_PUBLIC_API_URL` | Frontend API base URL |
| `GEMINI_API_KEY` | Optional Gemini API key for AI explanations |
| `GEMINI_MODEL` | Gemini model name |

Example:

```bash
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/ai-health-triage
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000,http://127.0.0.1:3000
NEXT_PUBLIC_API_URL=http://127.0.0.1:5000/api
GEMINI_API_KEY=
GEMINI_MODEL=gemini-1.5-flash
```

---

## Running Locally

Start the backend API:

```bash
npm run dev
```

Backend runs at:

```text
http://127.0.0.1:5000/api
```

Start the frontend:

```bash
npm run dev:web
```

Frontend runs at:

```text
http://127.0.0.1:3000
```

Build frontend:

```bash
npm run build
```

---

## API Documentation

### Auth Routes

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Create account and set JWT cookie | No |
| `POST` | `/api/auth/login` | Login and set JWT cookie | No |
| `POST` | `/api/auth/logout` | Clear auth cookie | No |
| `GET` | `/api/auth/me` | Get logged-in user | Yes |

### Symptom Routes

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| `POST` | `/api/symptoms/analyze` | Analyze symptoms and save report | Yes |
| `GET` | `/api/symptoms/history` | Get previous reports | Yes |
| `GET` | `/api/symptoms/:id` | Get report by ID | Yes |
| `DELETE` | `/api/symptoms/:id` | Delete report | Yes |
| `GET` | `/api/symptoms/:id/pdf` | Download PDF report | Yes |

### Analyze Request Example

```json
{
  "patientInfo": {
    "age": 30,
    "gender": "Male",
    "weight": 72,
    "height": 178,
    "bloodGroup": "O+"
  },
  "symptoms": ["fever", "fatigue"],
  "durationDays": 2,
  "severity": 4,
  "temperatureF": 100,
  "medicalHistory": {
    "diabetes": false,
    "hypertension": false,
    "heartDisease": false,
    "pregnancy": false,
    "smoking": false,
    "alcohol": false,
    "currentMedications": "",
    "allergies": ""
  }
}
```

### Analyze Response Shape

```json
{
  "report": {
    "_id": "report_id",
    "symptoms": ["fever", "fatigue"],
    "result": {
      "riskLevel": "Moderate",
      "possibleCauses": ["Non-diagnostic cause category"],
      "recommendation": "Consider scheduling a non-urgent medical consultation.",
      "emergencySigns": ["Chest pain", "Breathing difficulty"],
      "explanation": "Brief urgency explanation without diagnosis.",
      "disclaimer": "This tool does not provide a medical diagnosis..."
    }
  }
}
```

---

## Authentication Flow

```mermaid
sequenceDiagram
  participant U as User
  participant F as Frontend
  participant A as API
  participant DB as MongoDB

  U->>F: Submit login/register form
  F->>A: Auth request with credentials
  A->>DB: Verify or create user
  A->>A: Sign JWT
  A-->>F: Set httpOnly cookie
  F->>A: Future requests with cookie
  A->>A: Verify JWT middleware
  A-->>F: Protected data
```

JWT is stored in an `httpOnly` cookie and sent automatically using Axios with:

```ts
withCredentials: true
```

---

## AI Triage Workflow

1. User submits symptom assessment.
2. Backend validates input.
3. Rule-based triage runs first.
4. Emergency symptoms always force `Emergency`.
5. AI service generates explanation based on the rule result.
6. If AI fails or no API key exists, fallback explanation is returned.
7. Report is saved to MongoDB.
8. Frontend displays the structured result.

Emergency symptoms include:

- Chest pain
- Breathing difficulty
- Unconsciousness
- Stroke signs
- Severe bleeding

---

## PDF Report Generation

MediTriage AI can generate downloadable PDF reports for each assessment using `pdfkit`.

PDF reports include:

- Patient basic information
- Symptoms
- Duration
- Severity
- Risk level
- Recommended action
- Emergency warning signs
- AI explanation
- Medical disclaimer
- Date and time

Required disclaimer included in every PDF:

```text
This report is not a medical diagnosis. Please consult a qualified healthcare professional.
```

---

## Deployment

### Frontend on Vercel

1. Push the project to GitHub.
2. Import repository into Vercel.
3. Set frontend environment variables:

```bash
NEXT_PUBLIC_API_URL=https://your-render-api.onrender.com/api
```

4. Deploy.

### Backend on Render

1. Create a new Web Service.
2. Connect the GitHub repository.
3. Set build command:

```bash
npm install
```

4. Set start command:

```bash
npm start
```

5. Add backend environment variables:

```bash
PORT=5000
NODE_ENV=production
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-vercel-app.vercel.app
GEMINI_API_KEY=optional_key
GEMINI_MODEL=gemini-1.5-flash
```

### MongoDB Atlas

1. Create a cluster.
2. Create database user.
3. Allow Render IPs or `0.0.0.0/0` for development.
4. Copy connection URI into `MONGO_URI`.

---

## Future Enhancements

- Doctor appointment booking
- Email report sharing
- Admin analytics dashboard
- Multi-language symptom intake
- Wearable health data integration
- More granular triage rule scoring
- Unit and integration test suite
- OpenAI provider option beside Gemini
- Secure file storage for generated PDFs

---

## Security Considerations

- JWT is stored in `httpOnly` cookies.
- Passwords are hashed with `bcryptjs`.
- Protected routes require verified JWT authentication.
- CORS is restricted through `CLIENT_URL`.
- Medical data should be treated as sensitive.
- Never commit `.env` files or API keys.
- Use a strong `JWT_SECRET` in production.
- Enable HTTPS in production.
- Review privacy and compliance requirements before real-world medical use.

---

## Medical Disclaimer

MediTriage AI is not a medical device and does not provide medical diagnosis, treatment, or professional medical advice.

The platform is designed only for symptom triage education and urgency guidance. Users should consult a qualified healthcare professional for medical concerns. If symptoms are severe, worsening, or life-threatening, users should seek emergency medical care immediately.

---

## Contributing

Contributions are welcome.

```bash
git checkout -b feature/your-feature-name
git commit -m "Add your feature"
git push origin feature/your-feature-name
```

Then open a pull request with a clear description of the change.

---

## License

This project is licensed under the MIT License. Add a `LICENSE` file before public release.

---

## Author

**Vishal Rai**

Full-stack developer building AI-powered healthcare and SaaS applications.

```text
Portfolio: Add your portfolio URL
GitHub: Add your GitHub URL
LinkedIn: Add your LinkedIn URL
Email: Add your email
```
