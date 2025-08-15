# React To-Do App with Node.js, Express & MongoDB

A full-stack To-Do application built using React for the frontend and a Node.js/Express backend with MongoDB for data storage. Users can add tasks, assign priority ratings, view tasks on a separate page, and delete tasks with real-time UI updates.

## Features

- Add new to-do tasks with customizable priority ratings
- View all tasks on a dedicated list page
- Delete tasks with instant UI and backend updates
- Responsive design using Tailwind CSS
- Smooth navigation with React Router v6
- RESTful API built with Node.js and Express
- Persistent data storage with MongoDB

## Tech Stack

- Frontend: React, React Router v6, Tailwind CSS, Axios
- Backend: Node.js, Express
- Database: MongoDB
- HTTP client: Axios

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally or accessible via cloud service
- npm or yarn package manager

### Installation

1. Clone the repository:  
   `git clone <your-repo-url>`  
   `cd your-repo-folder`

2. Install dependencies for both frontend and backend:  
   `cd frontend`  
   `npm install`  
   `cd ../backend`  
   `npm install`

3. Set up environment variables (backend):  
   Create a `.env` file in the `backend` folder and add your MongoDB connection string:  

4. Start the backend server:  
`npm start`

5. Start the frontend development server:  
`cd ../frontend`  
`npm start`

6. Open your browser at:  
`http://localhost:3000`

## API Endpoints (Backend)

- `POST /todo` - Create a new todo task
- `GET /list` - Get list of all todo tasks
- `DELETE /listdelete/:id` - Delete a todo task by ID

## Contributing

Feel free to open issues or submit pull requests for improvements and features!

## License

This project is licensed under the MIT License.

---

Built with ❤️ using React, Node.js, Express, and MongoDB.