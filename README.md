# 🚀 Express API Demo

A simple Express.js API with two routes:
- **GET /hello** → returns "Hello World"
- **POST /user** → returns "User Added"

---

## 🧩 Setup Locally

```bash
git clone https://github.com/<your-username>/express-api-demo.git
cd express-api-demo
npm install
npm start
```

Then open:
- [http://localhost:3000/hello](http://localhost:3000/hello)
- Test POST with `{ "name": "John" }` to `/user`

---

## ☁️ Deploy on Render

1. Push this repo to GitHub  
2. Go to [https://render.com](https://render.com) → **New Web Service**
3. Connect this repo  
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Deploy

Once deployed, test:
```
GET  https://your-app-name.onrender.com/hello → Hello World
POST https://your-app-name.onrender.com/user  → User Added
```

---

✅ **Expected Output**
```
GET /hello → Hello World
POST /user {name:"John"} → User Added
Deployment Successful at: https://your-app-name.onrender.com
```
