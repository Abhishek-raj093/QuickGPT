<p align="center">
  <img src="client/src/assets/Hero.png" alt="Project Banner" />
</p>

<div align="center">
    <img src="https://img.shields.io/badge/-Vite-black?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/-React-black?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logo=tailwindcss&logoColor=38B2AC" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/-Axios-black?style=for-the-badge&logo=axios&logoColor=5A29E4" alt="Axios" />
    <img src="https://img.shields.io/badge/-Node.js-black?style=for-the-badge&logo=node.js&logoColor=339933" alt="Node.js" />
    <img src="https://img.shields.io/badge/-Express.js-black?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/-MongoDB-black?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB" />
    <img src="https://img.shields.io/badge/-Mongoose-black?style=for-the-badge&logo=mongoose&logoColor=880000" alt="Mongoose" />
    <img src="https://img.shields.io/badge/-ImageKit-black?style=for-the-badge&logo=imagekit&logoColor=00C4CC" alt="ImageKit" />
    <img src="https://img.shields.io/badge/-Stripe-black?style=for-the-badge&logo=stripe&logoColor=635BFF" alt="Stripe" />
    <img src="https://img.shields.io/badge/-OpenAI_API-black?style=for-the-badge&logo=openai&logoColor=white" alt="OpenAI API" />
    <img src="https://img.shields.io/badge/-Gemini-black?style=for-the-badge&logo=google&logoColor=4285F4" alt="Gemini" />
    <img src="https://img.shields.io/badge/-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

<p align="center">
  <img src="client/src/assets/logo_full.svg" alt="QuickGPT Logo" width="220"/>
</p>

# 🚀 QuickGPT

QuickGPT is a full-stack AI-powered chat application that enables users to interact with text and image generation models, manage credits, and participate in a community. The project is built with a React frontend and a Node.js/Express backend, using MongoDB for data storage.

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack & Documentation](#️-tech-stack--documentation)
- [📁 Project Structure](#-project-structure)
- [⚡ Getting Started](#-getting-started)
- [🔐 Environment Variables](#-environment-variables)
- [📜 Scripts](#-scripts)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

- User authentication with JWT
- Text and image generation via AI APIs
- Credit management and Stripe integration
- Community publishing for generated images
- Responsive UI with dark/light theme support

---

## 🛠️ Tech Stack & Documentation

### **Frontend Technologies**

- **React**  
  A popular JavaScript library for building user interfaces, especially single-page applications.  
  [Official Documentation](https://react.dev/)

- **Vite**  
  A fast build tool and development server for modern web projects, offering instant server start and lightning-fast hot module replacement.  
  [Official Documentation](https://vitejs.dev/)

- **Tailwind CSS**  
  A utility-first CSS framework for rapidly building custom user interfaces with low-level utility classes.  
  [Official Documentation](https://tailwindcss.com/)

- **Axios**  
  A promise-based HTTP client for the browser and Node.js, used for making API requests from the frontend.  
  [Official Documentation](https://axios-http.com/docs/intro)

- **React Context API**  
  Enables global state management in React applications without prop drilling.  
  [Official Documentation](https://react.dev/reference/react/useContext)

---

### **Backend Technologies**

- **Node.js**  
  A JavaScript runtime built on Chrome's V8 engine, allowing server-side scripting and building scalable network applications.  
  [Official Documentation](https://nodejs.org/en/docs)

- **Express.js**  
  A minimal and flexible Node.js web application framework that provides robust features for building APIs and web servers.  
  [Official Documentation](https://expressjs.com/)

- **MongoDB**  
  A NoSQL document-oriented database designed for scalability and flexibility, storing data in JSON-like documents.  
  [Official Documentation](https://www.mongodb.com/docs/)

- **Mongoose**  
  An ODM (Object Data Modeling) library for MongoDB and Node.js, providing schema-based solutions for modeling application data.  
  [Official Documentation](https://mongoosejs.com/docs/)

- **jsonwebtoken (JWT)**  
  A library for generating and verifying JSON Web Tokens, used for secure authentication and authorization.  
  [Official Documentation](https://github.com/auth0/node-jsonwebtoken)

- **dotenv**  
  Loads environment variables from a `.env` file into `process.env`, keeping sensitive configuration out of source code.  
  [Official Documentation](https://github.com/motdotla/dotenv)

- **Stripe API**  
  A powerful API for handling online payments, subscriptions, and financial transactions.  
  [Official Documentation](https://stripe.com/docs/api)

- **ImageKit API**  
  A real-time image optimization and transformation API for fast and reliable image delivery.  
  [Official Documentation](https://docs.imagekit.io/)

- **OpenAI API (Gemini API Key)**  
  Provides access to advanced AI models for text and image generation.  
  [Official Documentation](https://platform.openai.com/docs/)

---

## 📁 Project Structure

```
QuickGPT/
├── client/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── assets/
│   ├── public/
│   └── ...
├── server/         # Node.js backend
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── configs/
│   └── ...
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
- Stripe account (for payments)
- ImageKit account (for image hosting)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/QuickGPT.git
   cd QuickGPT
   ```

2. **Install dependencies:**
   ```bash
   cd server
   npm install
   cd ../client
   npm install
   ```

3. **Configure environment variables:**  
   Copy `.env.example` to `.env` in both `server` and `client` folders and fill in your credentials.

4. **Start the backend:**
   ```bash
   cd ../server
   npm run dev
   ```

5. **Start the frontend:**
   ```bash
   cd ../client
   npm run dev
   ```

6. **Access the app:**  
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔐 Environment Variables

### Server (`server/.env`)

- `JWT_SECRET` – Secret key for JWT authentication
- `MONGODB_URI` – MongoDB connection string
- `GEMINI_API_KEY` – AI API key
- `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `IMAGEKIT_URL_ENDPOINT` – ImageKit credentials
- `STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` – Stripe credentials

### Client (`client/.env`)

- Add any frontend-specific environment variables as needed.

---

## 📜 Scripts

### Server

- `npm run dev` – Start backend in development mode

### Client

- `npm run dev` – Start frontend in development mode
- `npm run build` – Build frontend for production

---

## 🤝 Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements and bug fixes.

---

## 📄 License

This project is licensed under the MIT License.

---

**QuickGPT** – AI chat, image generation, and community in one platform.
