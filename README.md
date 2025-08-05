# 📊 ChapChapSMS Frontend Dashboard

A lightweight and responsive dashboard built using **ReactJS**, **Tailwind CSS**, **Vite**, and **DaisyUI** to consume and manage the ChapChapSMS APIs. This dashboard supports:
- Sending single and bulk SMS
- Managing campaigns
- Viewing message logs
- Filtering and pagination

---

## 🚀 Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/savin2001/chapchap-dashboard-mvp.git
cd chapchapsms-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

> If using StackBlitz, this is auto-handled when you open the project.

### 3. Start the Development Server

```bash
npm run dev
```

---

## 🧩 Technologies Used

- [ReactJS](https://reactjs.org/) — UI library
- [Vite](https://vitejs.dev/) — fast dev server & bundler
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling
- [DaisyUI](https://daisyui.com/) — Tailwind UI component library
- [Axios](https://axios-http.com/) — API communication

---

## 🏗️ Project Structure

```bash
src/
├── components/       # Reusable UI components
├── pages/            # Page-level views (Dashboard, SendSMS, etc.)
├── services/         # Axios setup and API helpers
├── hooks/            # Custom React hooks (e.g. usePagination)
├── App.jsx           # Main app component
├── main.jsx          # Entry point
├── index.css         # Tailwind + DaisyUI styles
```

---

## 🌐 API Endpoints

The frontend consumes the following key endpoints from the backend:

### Single Message
```http
POST /api/messages/
```

### Bulk Message
```http
POST /api/messages/bulk/
```

### View Messages
```http
GET /api/messages/:id
GET /api/messages/bulk/:id
GET /api/messages/bulk/:bulkId/message/:messageId
```

### With optional query parameters:
- `?status=DELIVERED`
- `?page=1&limit=10`

---

## 📅 Features

✅ Send single SMS  
✅ Send bulk SMS with scheduling and campaigns  
✅ View all messages and filter by status  
✅ Pagination for large data  
✅ DaisyUI components for clean UI  

---

## ✨ Customization

- Modify `tailwind.config.js` to add custom themes.
- Update Axios base URL in `services/api.js` to point to your backend.

---

## 🛠️ Build for Production

```bash
npm run build
```

Then serve with:
```bash
npm run preview
```

---

## 🧪 Testing

_Coming soon_: Unit and integration tests using Vitest or React Testing Library.

---

## 📄 License

MIT © 2025 ChapChapSMS Team

---

## 🤝 Contributing

PRs are welcome! Fork the repo, create a branch, and make your improvements.