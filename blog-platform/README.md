# BlogSpace — Full-Stack Blog Platform

A complete blog platform with user authentication, post management, and comments.  
**Stack:** React · Node/Express · MongoDB

---

## Project Structure

```
blog-platform/
├── backend/
│   ├── models/          User.js  Post.js  Comment.js
│   ├── routes/          auth.js  posts.js  comments.js
│   ├── middleware/      auth.js  (JWT protect)
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/          index.html
    ├── src/
    │   ├── context/     AuthContext.js
    │   ├── components/  Navbar.js
    │   ├── pages/       Home.js  Login.js  Register.js
    │   │                PostDetail.js  PostForm.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## Prerequisites

- Node.js 16+
- MongoDB running locally (`mongod`) **or** a MongoDB Atlas connection string

---

## Setup & Run

### 1. Backend

```bash
cd backend
npm install

# Copy and fill in .env
cp .env.example .env
# Edit .env:
#   MONGO_URI=mongodb://localhost:27017/blogplatform
#   JWT_SECRET=pick_a_long_random_string

npm run dev        # dev (nodemon)
# or
npm start          # production
```

Backend runs on **http://localhost:5000**

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**  
The `"proxy": "http://localhost:5000"` in `package.json` forwards all `/api/...` calls to the backend automatically.

---

## API Reference

| Method | Endpoint                  | Auth?  | Description              |
|--------|---------------------------|--------|--------------------------|
| POST   | /api/auth/register        | —      | Register new user        |
| POST   | /api/auth/login           | —      | Login, returns JWT       |
| GET    | /api/posts                | —      | List all posts           |
| GET    | /api/posts/:id            | —      | Get single post          |
| POST   | /api/posts                | ✅ JWT | Create post              |
| PUT    | /api/posts/:id            | ✅ JWT | Edit post (owner only)   |
| DELETE | /api/posts/:id            | ✅ JWT | Delete post (owner only) |
| GET    | /api/comments/:postId     | —      | Get comments for post    |
| POST   | /api/comments/:postId     | ✅ JWT | Add comment              |
| DELETE | /api/comments/:id         | ✅ JWT | Delete comment (owner)   |

---

## Features

- **Auth** — Register, login, JWT stored in localStorage, auto-applied to requests  
- **Posts** — Create, edit, delete (own posts only); rich list view + detail page  
- **Comments** — Add & delete comments per post; login required to comment  
- **Protected routes** — `/create` and `/edit/:id` redirect to login if unauthenticated  

---

## Deploying to Production

1. Run `npm run build` in `frontend/` — serves the static `build/` folder  
2. In `server.js`, serve `frontend/build` as static files:

```js
const path = require('path');
app.use(express.static(path.join(__dirname, '../frontend/build')));
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'))
);
```

3. Use a service like **MongoDB Atlas**, **Railway**, **Render**, or **Heroku**
