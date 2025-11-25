<div align="center">

# 🎭 JokeRizz  
### *A Fun Web App for Random Jokes & Smooth Rizz Lines*

<img src="https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge" />
<img src="https://img.shields.io/badge/Express.js-%23000000.svg?style=for-the-badge" />
<img src="https://img.shields.io/badge/EJS-Template%20Engine-blue?style=for-the-badge" />
<img src="https://img.shields.io/badge/JokeAPI-v2-orange?style=for-the-badge" />
<img src="https://img.shields.io/badge/RizzAPI-Lines-red?style=for-the-badge" />

</div>

---

## 📌 Overview

**JokeRizz** is a fun, interactive web application built with **Node.js**, **Express**, and **EJS**.  
Users can:

- 🎲 Generate random jokes  
- 🤓 Choose the type of joke (Programming, Dark, Misc, etc.)  
- 🗣 Select delivery format (Single-line or Two-part)  
- 💬 Switch to Rizz mode for smooth, funny pickup lines  
- 🌓 Toggle between **Light Mode** and **Dark Mode**, saved in localStorage  

Designed for speed, simplicity, and laughs!

---

## 🚀 Features

### 🎭 Joke Mode
- Fetches jokes from **JokeAPI (v2)**  
- Supports:
  - Programming jokes  
  - Dark humor  
  - Spooky  
  - Miscellaneous  
  - Christmas  
  - Random jokes  
- Delivery styles:
  - `single`  
  - `twopart`

### 😏 Rizz Mode
- Fetches random Rizz lines from **RizzAPI**
- One-click switching from jokes → rizz

### 🌗 Theme Toggle
- Light & Dark themes  
- Button text updates dynamically  
- Remembers your theme using LocalStorage  

### 💡 Smart Form Handling
- Keeps selected dropdown values after submit  
- Shows friendly error if delivery type is missing  
- Still fetches a random joke if only the joke type is selected  


## 🛠️ Technologies Used

| Stack | Tools |
|-------|-------|
| **Backend** | Node.js, Express.js |
| **Frontend** | EJS, HTML5, CSS3 |
| **APIs** | JokeAPI v2, RizzAPI |
| **Other** | Axios, LocalStorage |

---

## 📥 Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/Mael-Sunny/JokeRizzz.git
cd JokeRizz

### 2️⃣ Install dependencies
npm install

### 3️⃣ Start the server
node index.js

### 4️⃣ Open in browser
http://localhost:3000

## 📂 Project Structure
JokeRizz/
│── public/
│   ├── styles/
│   └── scripts/
│
│── views/
│   ├── index.ejs
│   └── rizz.ejs
│
│── index.js
│── package.json
│── README.md

### *🔌 APIs Used (Credits)*
## ✔ JokeAPI v2

A powerful joke service used to fetch different categories and delivery styles.

🔗 https://sv443.net/jokeapi/v2/

## ✔ RizzAPI

A lightweight API for random pickup lines.

🔗 https://rizz-api.vercel.app/


### 🤝 Contributing

Pull requests are welcome!

If you want to contribute:

Fork the repo

Create a new branch

Submit a PR

### 📜 License

This project is open-source and free to use.

### ⭐ Support

If you enjoyed this project:

🌟 Star the repository on GitHub
🙌 Share it with friends
😎 Use it to entertain your developer group chats

<div align="center">
🎉 Enjoy the jokes. Spread the rizz. 🎉
</div>