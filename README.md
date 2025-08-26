# Workout App
This is a Workout App built using the MERN stack (MongoDB, Express.js, React, and Node.js). This version includes user authentication to allow users to create and manage their own workout routines.

# Getting Started
To get a copy of the project up and running on your local machine, you will need to clone the repository and set up your environment variables.

# Prerequisites
You must have Node.js and npm installed on your system.

# Installation
Clone the repository:

git clone https://github.com/your-username/your-repository-name.git
cd your-repository-name

# Create .env file:
Navigate to the backend folder and create a file named .env. This file will store your environment variables, which should not be committed to Git.

cd backend
touch .env

# Configure .env variables:
Open the newly created .env file and add the following variables. Replace the placeholder values with your specific details.

PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/<database-name>?retryWrites=true&w=majority
SECRET=a_randomly_generated_secret_string

The MONGODB_URI is your connection string for your MongoDB database, and the SECRET is a private, randomly generated string used for salting user passwords.

# Running the App
After setting up the .env file, you can install the dependencies and run the application.

# Install dependencies:
From the root directory of the project, run the following commands to install dependencies for both the backend and frontend.

# Install backend dependencies
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Start the application:
First, start the backend server from the backend directory, and then the frontend development server from the frontend directory.

# Start the backend server
cd backend
npm run dev

Server will be running on port 4000

# In a new terminal, start the frontend server
cd frontend
npm start

The application will now be running on http://localhost:3000.
