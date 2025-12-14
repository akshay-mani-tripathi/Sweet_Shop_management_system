**🍬 Sweet Shop Management System**

A full-stack web application for managing a sweet shop. This system allows admins to manage sweets (add, update, delete, restock), and users to browse and purchase sweets. The app is built using MERN + Node.js, with authentication and role-based access.

**Features**

For Admin

Add new sweets with name, category, price, and quantity.

Update existing sweets.

Delete sweets from the inventory.

Restock sweets with custom quantity.

View all sweets in a dashboard.

For Users

Browse all available sweets.

Search sweets by name or category.

Purchase sweets online (quantity decreases automatically).

User authentication with JWT-based login.

**Tech Stack**

Frontend: React.js, HTML, CSS, React Router

Backend: Node.js, Express.js

Database: MongoDB

Authentication: JWT (JSON Web Tokens)

API Requests: Axios

Version Control: Git & GitHub

**Installation**

**Clone the repository:**

git clone https://github.com/your-username/sweet-shop.git

**See Preview of Running Model**

**Dashboard Page**
<img width="1919" height="870" alt="Screenshot 2025-12-14 155048" src="https://github.com/user-attachments/assets/96665e5a-5c9a-4928-8510-e1d6535a623b" />

**Search**
<img width="1919" height="871" alt="Screenshot 2025-12-14 155107" src="https://github.com/user-attachments/assets/b7e8bd95-2a9e-4714-b238-d063221f41a0" />

**After Loging**
<img width="1918" height="868" alt="Screenshot 2025-12-14 155158" src="https://github.com/user-attachments/assets/78e8ccba-a729-402e-97ea-336fae27ebda" />

**Admin Panel**
<img width="1919" height="868" alt="Screenshot 2025-12-14 155215" src="https://github.com/user-attachments/assets/c596176d-6169-49f9-9802-e3d82ed948fb" />



**Navigate to backend and frontend folders:**

cd backend
npm install
cd ../frontend
npm install


Create a .env file in the backend folder with:

MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret


Start the backend:

cd backend
npm run dev


Start the frontend:

cd frontend
npm start


Open your browser and go to:

http://localhost:3000

Folder Structure
sweet-shop/
├─ backend/             # Node.js + Express API
│  ├─ config/           # Database connection
│  ├─ controllers/      # API controllers (auth, sweets)
│  ├─ models/           # MongoDB models (User, Sweet)
│  ├─ routes/           # API routes
│  └─ server.js         # Entry point
├─ frontend/            # React application
│  ├─ components/       # Reusable UI components
│  ├─ pages/            # App pages (Dashboard, AdminPanel, Login, Register)
│  ├─ api/              # Axios instance
│  └─ context/          # Auth context for login/logout
└─ README.md

**Usage**

Register a new user.

Log in using the credentials.

Admin can navigate to /admin to manage sweets.

Users can browse sweets on the homepage and purchase them.

Use the search bar to filter sweets by name.

**My AI Usage**

During development of this project, I used AI tools for the following:

Code Assistance: optimized React components, Express routes, and MongoDB schemas.

Debugging: Solved errors in JWT authentication and state management.

Documentation: README files for clarity.

Frontend Design Guidance: Designed UI layouts, forms, and reusable components with responsive design suggestions.

Note: AI was used as a coding assistant, but all core logic, decisions, and project structure were implemented by me.

**Contributing**

Fork the repository.

Create your feature branch:

git checkout -b feature/your-feature


**Commit your changes:**

git commit -m "Add your feature"


**Push to the branch:**

git push origin feature/your-feature


Open a pull request.

**License**

This project is licensed under the MIT License.
