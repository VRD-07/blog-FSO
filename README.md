```
  /$$$$$$      /$$$$$$                                                   /$$
 /$$__  $$   /$$$__  $$$                                                | $$
| $$  \__/  /$$_/  \_  $$  /$$$$$$$  /$$    /$$ /$$$$$$   /$$$$$$   /$$$$$$$
|  $$$$$$  /$$/ /$$$$$  $$| $$__  $$|  $$  /$$/|____  $$ |____  $$ /$$__  $$
 \____  $$| $$ /$$  $$| $$| $$  \ $$ \  $$/$$/  /$$$$$$$  /$$$$$$$| $$  | $$
 /$$  \ $$| $$| $$\ $$| $$| $$  | $$  \  $$$/  /$$__  $$ /$$__  $$| $$  | $$
|  $$$$$$/| $$|  $$$$$$$$/| $$  | $$   \  $/  |  $$$$$$$|  $$$$$$$|  $$$$$$$
 \______/ |  $$\________/ |__/  |__/    \_/    \_______/ \_______/ \_______/
           \  $$$   /$$$                                                    
            \_  $$$$$$_/                                                    
              \______/                                                      
```

# 📝 Personal Blog

A full-stack personal blog platform with AI-powered features, built with the MERN stack and Next.js.

---

## Tech Stack

**Frontend:** React / Next.js  
**Backend:** Node.js / Express  
**Database:** MongoDB / PostgreSQL  
**AI:** AI wrappers for content analysis, daily insights, and more

---

## Features

- 🔐 **User Authentication** — Secure sign up, login, and session management
- ✍️ **Post Management** — Create, edit, and delete blog posts with a rich Markdown editor
- 💬 **Comments & Likes** — Engage with readers through comments and reactions
- 🔍 **Search & Tags** — Filter and discover posts by keywords, tags, and categories
- 🛠️ **Admin Dashboard** — Manage users, posts, and site content from one place
- 🤖 **AI Features** — Intelligent content analysis, daily summaries, and writing assistance

---

## Getting Started

### Prerequisites

- Node.js `v18+`
- npm or yarn
- MongoDB / PostgreSQL instance

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# Install dependencies for both client and server
cd client && npm install
cd ../server && npm install
```

### Environment Variables

Create a `.env` file in the `/server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_API_KEY=your_ai_api_key
```

Create a `.env.local` file in the `/client` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Run the App

```bash
# Start the backend
cd server && npm run dev

# Start the frontend
cd client && npm run dev
```

Visit `http://localhost:3000` to view the app.

---

## Project Structure

```
├── client/               # Next.js frontend
│   ├── app/              # App router pages
│   ├── components/       # Reusable UI components
│   └── lib/              # Utilities and API helpers
│
└── server/               # Express backend
    ├── controllers/      # Route handlers
    ├── models/           # Database models
    ├── routes/           # API routes
    └── middleware/       # Auth and other middleware
```

---

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get token |
| GET | `/api/posts` | Fetch all posts |
| POST | `/api/posts` | Create a new post |
| PUT | `/api/posts/:id` | Update a post |
| DELETE | `/api/posts/:id` | Delete a post |
| POST | `/api/posts/:id/like` | Like a post |
| GET | `/api/posts/:id/comments` | Get comments |

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first.

---

## License

[MIT](LICENSE)
