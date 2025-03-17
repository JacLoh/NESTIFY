# Features

User authentication (Login & Register)
Property listing and filtering
Bookmark properties (for logged-in users)
Admin privileges for adding, updating, and deleting listings
Uses Express.js, MySQL, JWT, and bcrypt for security

## Guide to setting Up environment variables (.env) with your credentials:

- .env file has been hidden for security.
- Run:
  cp .env.example .env
  nano .env # Edit the file with your actual credentials

## Create database:

- Run in powershell:
  mysql -u root -p
  CREATE DATABASE real_estate;
- Run:
  mysql -u root -p real_estate < database/real_estate_dump.sql

## Setting Up the Database

1. **Ensure you have MySQL installed.**

   - Download from [MySQL Official Site](https://dev.mysql.com/downloads/).
   - Start MySQL server.

2. **Create a new database in MySQL.**  
   Open your MySQL terminal and run:

   ```sh
   CREATE DATABASE real_estate_db;

   ```

3. Import the database_backup.sql file.
   Run the following command in your terminal:
   mysql -u root -p real_estate_db < backend/database_backup.sql

Replace root with your MySQL username.
Enter your MySQL password when prompted.

## starting

- Run:
  npm run dev # for development mode using nodemon
  node server.js # to run the app
