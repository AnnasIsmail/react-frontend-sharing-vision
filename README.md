# Sharing Vision 2023 - Frontend

## 🚀 Quick Start Guide

### 📋 Prerequisites
- Node.js 16+
- npm or yarn

---

## 🔧 Frontend Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

**Frontend URL:** `http://localhost:3000`

---

## 🎯 Features

| Feature | Description |
|---------|-------------|
| **All Posts** | Tabs for Published, Drafts, Trashed articles |
| **Add New** | Create articles with Title, Content, Category |
| **Edit Article** | Update existing articles |
| **Preview** | Blog view with pagination |
| **Responsive** | Mobile-friendly Material-UI design |

---

## 🔗 API Integration

Frontend connects to Backend API:
- `GET /article/<limit>/<offset>` - Get articles (pagination)
- `GET /article/<id>` - Get single article
- `POST /article/` - Create new article
- `PUT /article/<id>` - Update article
- `DELETE /article/<id>` - Delete article

---

## 🛠️ Troubleshooting

### Frontend Issues
- Ensure Node.js 16+ is installed
- Check if backend is running on `http://localhost:5000`
- Clear browser cache if needed

### CORS Issues
- Backend CORS is configured for `http://localhost:3000`
- Check if both services are running on correct ports

---

## 📝 Development Notes

- **Frontend:** React 18.2.0 with Material-UI
- **Styling:** Material-UI components
- **API:** Axios for HTTP requests
- **Routing:** React Router for navigation

---

**Frontend Ready! 🚀**