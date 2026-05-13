# Todo Backend API

A backend-only Todo application built using Node.js, Express.js, and MongoDB.

This project is focused on learning backend development concepts such as:
- REST APIs
- CRUD operations
- Routing
- Controllers
- MongoDB integration
- Mongoose models
- Request handling
- Git and GitHub workflow

---

# Features

- Create a Todo
- Read all Todos
- Update a Todo
- Delete a Todo
- MongoDB database connection
- Structured backend architecture

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

---

# Project Structure

```bash
project-root/
│
├── config/
│   └── database.js
│
├── controllers/
│   └── createTodo.js
│
├── models/
│   └── Todo.js
│
├── routes/
│   └── todos.js
│
├── index.js
├── package.json
└── .env

Installation

Clone the repository:

git clone <repository-url>

Install dependencies:

npm install

Run the server:

npm start
Environment Variables

Create a .env file and add:

PORT=3000
DATABASE_URL=your_mongodb_connection_string
API Endpoints
Create Todo
POST /api/v1/createTodo
Get Todos
GET /api/v1/getTodos
Update Todo
PUT /api/v1/updateTodo/:id
Delete Todo
DELETE /api/v1/deleteTodo/:id
Purpose of This Project

This project was built for backend learning and practice, focusing on:

Express.js fundamentals
API development
MongoDB operations
Backend project structure
Git and GitHub usage

---

Then:

```bash id="m1wbm0"
git add .
git commit -m "Add README documentation"
git push
