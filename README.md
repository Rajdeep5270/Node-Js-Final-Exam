# 🚀 Node.js Final Exam - Blog Management API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-blue.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-orange.svg)](https://www.mongodb.com/atlas)
[![JWT](https://img.shields.io/badge/JWT-Auth-red.svg)](https://jwt.io/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

A robust **Blog Management API** built with Node.js, Express, and MongoDB Atlas. Features JWT authentication, soft delete functionality, and user-specific blog operations. Perfect for learning full-stack development with modern web technologies.

## ✨ Features

- 🔐 **JWT Authentication**: Secure user registration and login with token-based auth
- 📝 **Blog CRUD Operations**: Create, read, update, and soft delete blogs
- 🗑️ **Soft Delete**: Blogs are marked as deleted instead of being permanently removed
- 👤 **User Ownership**: Users can only manage their own blogs
- 🔍 **Filtering**: Filter blogs by category
- 📊 **Sorting**: Blogs sorted by creation date (newest first)
- 🛡️ **Input Validation**: Proper validation for all API inputs
- 📱 **RESTful API**: Clean and intuitive API endpoints

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Cloud)
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: Mongoose built-in validation
- **Environment**: dotenv for config management

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/node-js-final-exam.git
   cd node-js-final-exam
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=8080
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET_KEY=your_super_secret_jwt_key
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:8080` (or your configured PORT).

## 🌐 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | `{ "f_name", "l_name", "email", "password" }` |
| POST | `/api/auth/login` | Login and get JWT token | `{ "email", "password" }` |

### Blog Routes (Protected - requires JWT token in header: `Authorization: Bearer <token>`)

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/api/blog` | Create a new blog | `{ "title", "content", "category", "isPublished" }` |
| GET | `/api/blog` | Get all user's blogs (optional: `?category=Tech`) | - |
| GET | `/api/blog/:id` | Get a specific blog by ID | - |
| PUT | `/api/blog/:id` | Update a blog | `{ "title", "content", "category", "isPublished" }` |
| DELETE | `/api/blog/:id` | Soft delete a blog | - |

## 📖 Usage

### 1. Register a User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "f_name": "John",
    "l_name": "Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

### 2. Login and Get Token
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```
Save the returned `token` for authenticated requests.

### 3. Create a Blog
```bash
curl -X POST http://localhost:8080/api/blog \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "My First Blog",
    "content": "This is the content of my blog post.",
    "category": "Technology",
    "isPublished": true
  }'
```

### 4. Get All Blogs
```bash
curl -X GET http://localhost:8080/api/blog \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔧 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `8080` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET_KEY` | Secret key for JWT signing | `your_secret_key_here` |

## 📁 Project Structure

```
node-js-final-exam/
├── src/
│   ├── config/
│   │   └── db.config.js          # Database connection
│   ├── controller/
│   │   ├── auth/
│   │   │   └── author.controller.js  # Auth logic
│   │   └── blog.controller.js        # Blog CRUD logic
│   ├── middleware/
│   │   └── auth.middleware.js        # JWT middleware
│   ├── model/
│   │   ├── author.model.js           # User schema
│   │   └── blog.model.js             # Blog schema
│   ├── routes/
│   │   ├── auth/
│   │   │   └── author.route.js       # Auth routes
│   │   ├── blog.route.js             # Blog routes
│   │   └── index.js                  # Main router
│   ├── services/
│   │   ├── user/
│   │   │   └── author.service.js     # User services
│   │   └── blog.service.js           # Blog services
│   ├── utils/
│   │   ├── msg.js                    # Message constants
│   │   └── response.js               # Response helpers
│   └── server.js                     # Main server file
├── .env                              # Environment variables
├── package.json                      # Dependencies and scripts
├── README.md                         # This file
└── LICENSE                           # ISC License
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Author**: Jaynesh Sarkar
- **GitHub**: [https://github.com/SJaynesh](https://github.com/SJaynesh)
- **Mobile**: +91-9825476060

---

⭐ **Star this repo** if you found it helpful!</content>
<parameter name="filePath">README.md