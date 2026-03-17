# 📸 MERN Social Media Feed – Image Upload & Post Sharing App

A **full-stack MERN application** that allows users to upload images with captions and view them in a dynamic social feed.
The project demonstrates **file upload handling, cloud image storage, REST API development, and frontend–backend integration**.

This application uses **React for the frontend**, **Node.js + Express for the backend**, **MongoDB for data storage**, and **ImageKit for cloud image hosting**.

---

# 🚀 Features

* 📤 Create posts with **image upload and caption**
* ☁️ **Cloud image storage using ImageKit**
* 🖼️ Display posts dynamically in a **feed layout**
* ⚡ Fetch posts from backend API
* 🔗 **REST API integration** between React frontend and Node.js backend
* 📦 File upload handling with **Multer (memory storage)**
* 🌐 Cross-origin communication using **CORS**

---

# 🏗️ Tech Stack

## Frontend

* React.js
* Axios
* React Router
* CSS

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## File Upload & Storage

* Multer
* ImageKit (Cloud Storage)

---

# 📂 Project Structure

```
project-root
│
├── Backend
├── db
│   │   └── db.js
│   ├── models
│   │   └── post.model.js
│   │
│   ├── services
│   │   └── storage.service.js
│   │
│   ├── app.js
│   ├── package.json
│   └── .env
│
├── Frontend
│   └── frontend
│       ├── src
│       │   ├── pages
│       │   │   ├── CreatePost.jsx
│       │   │   └── Feed.jsx
│       │   │
│       │   ├── App.jsx
│       │   └── main.jsx
│       │
│       ├── package.json
│       └── vite.config.js
│
├── .gitignore
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/mern-social-feed.git
cd mern-social-feed
```

---

# 🖥️ Backend Setup

Navigate to backend folder:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside **Backend**

Example:

```
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
MONGODB_URI=your_mongodb_connection
```

Start backend server:

```bash
npm start
```

Backend will run on:

```
http://localhost:3000
```

---

# 💻 Frontend Setup

Navigate to frontend folder:

```bash
cd Frontend/frontend
```

Install dependencies:

```bash
npm install
```

Start the React app:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Create Post

**POST**

```
/create-post
```

Form Data:

```
image : file
caption : string
```

Response:

```json
{
  "message": "Post created successfully",
  "post": {
    "_id": "post_id",
    "image": "image_url",
    "caption": "caption text"
  }
}
```

---

## Get All Posts

**GET**

```
/posts
```

Response:

```json
{
  "message": "Post fetched successfully",
  "posts": [
    {
      "_id": "post_id",
      "image": "image_url",
      "caption": "caption text"
    }
  ]
}
```

---

# 🔄 How the Application Works

### 1️⃣ Creating a Post

User uploads an image and caption from the React form.

### 2️⃣ Sending Data to Backend

The frontend sends a **POST request** using Axios with form data.

### 3️⃣ Image Upload

Multer processes the image in memory and sends it to **ImageKit**.

### 4️⃣ Cloud Storage

ImageKit uploads the file and returns a **hosted image URL**.

### 5️⃣ Database Storage

The backend saves the **image URL and caption** in MongoDB.

### 6️⃣ Feed Display

React fetches posts using `/posts` API and displays them in the feed.

---

# 🧠 Key Concepts Demonstrated

* REST API development
* File upload handling
* Cloud media storage
* Full-stack MERN architecture
* Asynchronous API communication
* MongoDB document storage
* Environment variable security

---

# 📸 Screenshots

Add screenshots of your app here.

Example:

```
/screenshots/create-post.png
/screenshots/feed.png
```

---

# 🔮 Future Improvements

* 🔐 User authentication (JWT)
* ❤️ Like and comment system
* 🔎 Search functionality
* ♾️ Infinite scrolling feed
* 📄 Pagination
* 📱 Mobile responsive UI
* ☁️ Deployment on AWS / Vercel / Render

---

# 👩‍💻 Author

**Priyanshi Goyal**

Computer Science Undergraduate
Full-Stack Developer (MERN)

---

# ⭐ If you like this project

Give it a **star on GitHub** ⭐
