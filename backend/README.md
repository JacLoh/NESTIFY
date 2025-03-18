# Features

User authentication (Login & Register)
Property listing and filtering
Bookmark properties (for logged-in users)
Admin privileges for adding, updating, and deleting listings
Uses Express.js, MySQL, JWT, and bcrypt for security

## Guide to setting Up environment variables (.env) with your credentials:

- Run in powershell (windows) in the backend directory:
- .env file has been hidden for security.
- Run:
  cp .env.example .env
  notepad .env # Edit the file with your actual credentials

## Create database:

- Run in powershell (windows) in the backend directory:
  mysql -u root -p
  CREATE DATABASE real_estate;
- Run:
  mysql -u root -p real_estate < database_backup.sql

## Setting Up the Database

1. **Ensure you have MySQL installed.**

   - Download from [MySQL Official Site](https://dev.mysql.com/downloads/).
   - Start MySQL server.

2. **Create a new database in MySQL.**  
   Open your MySQL terminal and run:

   CREATE DATABASE real_estate;

3. Import the database_backup.sql file.
   Run the following command in your powershell/cmd in the backend terminal:
   mysql -u root -p real_estate < database_backup.sql

Replace root with your MySQL username.
Enter your MySQL password when prompted.

## starting

- Run:
  npm run dev # for development mode using nodemon
  node server.js # to run the app

## Navigating the database (Only after the database has been created and the schema has been imported from the database_backup.sql file. Instructions above if not done)

1.  open SQL terminal
    In powershell(windows)/cmd enter:
    mysql -u root -p
2.  Verify that real_estate database has been added to your SQL:
    In SQL terminal enter in sql terminal:
    SHOW DATABASES;
    (make sure you see real_estate)
3.  To view the attributes in real_estate table enter in sql terminal:
    USE real_estate;
    DESCRIBE properties;
4.  To view data from the 'properties' attribute in the sql table enter in sql terminal:
    SELECT \* FROM properties;
5.  To show tables in the database, enter in sql terminal:
    SHOW TABLES;
6.  To add a sample data into the attribute 'properties' (sample data given below)
    Enter (in sql terminal):

INSERT INTO properties (title, location, price, description, image_url, type)
VALUES
("Luxury Condo", "123 Main St, New York, NY", 750000.00, "A luxury condo with city views.", "https://example.com/image.jpg", "Condo");
