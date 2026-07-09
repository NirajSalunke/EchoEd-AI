<img width="1912" height="1009" alt="image" src="https://github.com/user-attachments/assets/11d196ab-d1f3-4f1a-894a-c6bdc9a899bc" />

# EchoEd AI Frontend 🎓💬

> **Next.js powered web interface** for EchoEd AI — a multilingual AI chatbot that helps students instantly access institutional information.

---

## 🌟 About EchoEd AI

EchoEd AI is designed to **bridge the communication gap between students and campuses**. The platform automates routine queries using institutional data (circulars, FAQs, policies), while also supporting multilingual interactions and human escalation when required.

This repository contains the **frontend (Next.js) application**, which provides:

* A clean, responsive web chat interface for students.
* Integration with the backend API via `NEXT_PUBLIC_API_URL`.
* Support for multilingual queries and responses.
* Embeddable widget that can be added to institutional websites.

---

## ✨ Features (Frontend)

* **Next.js + React UI**: Modern, responsive, mobile-friendly design.
* **Chat Widget**: Conversational UI supporting text and voice.
* **Multilingual Support**: English, Hindi, and regional languages.
* **File Upload (Admin)**: Upload institutional documents (PDF/DOCX/Images).
* **Contextual Responses**: Students receive answers with document references.
* **Escalation Support**: Escalates queries to campus staff when required.

---

## 🔗 Integration

The frontend communicates with the **EchoEd AI backend API** using the environment variable:

```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

All chat queries, document uploads, and admin interactions are routed via this API.

---

## 🏗 Project Architecture (Frontend role)

```
[Frontend: Next.js]
   │
   ├─ Chat UI (React components)
   ├─ File Upload (Admin interface)
   ├─ Multilingual Input (text/voice)
   │
   ▼
[Backend API] ←→ [Vector DB + LLM] ←→ [Document Store]
```

* **Frontend (this repo)**: Student & admin interface.
* **Backend**: Query processing, embeddings, vector search, and AI responses.
* **Vector DB & LLM**: Retrieval-Augmented Generation pipeline.
* **Storage**: Supabase / S3 for documents.

---

## 📚 Use Cases

* Students can instantly ask:

  * *“What’s the last date for fee payment?”*
  * *“How do I apply for leave?”*
  * *“Show me the timetable for Semester 3.”*
* Staff save time as repetitive queries are handled automatically.
* Campus ensures accessibility with regional language + voice support.

---

## 🛠 Tech Stack (Frontend)

* **Framework**: Next.js (React)
* **Styling**: TailwindCSS + shadcn/ui
* **Icons**: Lucide React
* **File Upload**: shadcn/ui components integrated with backend
* **Auth (planned)**: Clerk / custom login
* **API**: Configurable via `NEXT_PUBLIC_API_URL`

---

## 📈 Roadmap (Frontend)

* [x] Student chat UI
* [x] Document upload component
* [x] Admin dashboard (document management, analytics)
* [x] Dark mode / theming support
* [x] Embeddable widget for any campus website
* [ ] Voice chat support (STT/TTS integration)

---

## 📬 Contact

* Project Lead: [Niraj Salunke](https://github.com/NirajSalunke)
* Email: `<nirajsalunke07@gmail.com>`

---

## 📜 License

This project is licensed under the **MIT License**. See [LICENSE](./LICENSE) for details.
