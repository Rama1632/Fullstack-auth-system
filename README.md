# Full-Stack Authentication System

Production-ready authentication starter built with React, Vite, Tailwind CSS, Express, Sequelize, MySQL, JWT, and bcrypt.

## Features

- User signup with name, email, and password
- Secure login with JWT authentication
- Protected dashboard route
- Logout flow
- MySQL integration through Sequelize ORM
- Root npm workspace for one-command install

## Project Structure

```text
.
|-- client
|-- server
|-- database
|-- package.json
`-- README.md
```

## Quick Start

1. Copy `server/.env.example` to `server/.env` and update the values.
2. Run `npm install` from the project root.
3. Run `npm run dev` from the project root.
4. Open `http://localhost:5173`.

## Database

Run the SQL in `database/schema.sql` on your MySQL instance, or let Sequelize create the table automatically with `sequelize.sync()`.

### Local MySQL

1. Create the database:
   - `CREATE DATABASE auth_system;`
2. Copy `server/.env.example` to `server/.env`
3. Fill in `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`
4. Start the app with `npm run dev`

### Hosted MySQL

You can use either:

- Individual variables: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- A connection string: `DATABASE_URL`

If your provider requires SSL, set `DB_SSL=true`.

## Deployment

### Backend

- Render:
  - Use the included `render.yaml`, or create a Web Service manually
  - Root directory: `server`
  - Build command: `npm install`
  - Start command: `npm run start`
  - Set `CLIENT_URL`, `JWT_SECRET`, and either `DATABASE_URL` or the `DB_*` variables
- Railway:
  - Deploy the `server` folder as a Node service
  - Add a MySQL database service in the same Railway project
  - Map Railway's `MYSQL_URL` to `DATABASE_URL`, or use the generated MySQL variables directly
  - Set `CLIENT_URL` and `JWT_SECRET`

### Frontend

- Vercel
- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL` to your deployed backend URL plus `/api`
- `client/vercel.json` adds an SPA rewrite so React Router routes keep working after deploy

### Database

- MySQL cloud such as Railway MySQL, PlanetScale, Aiven, or Neon-compatible MySQL offering
- Update `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`
- Or set `DATABASE_URL` if your provider gives you a standard MySQL connection string
