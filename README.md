# Mini-CRM

A lightweight customer relationship manager for tracking contacts and where they are in the sales pipeline. Built with Node.js, Express, EJS and PostgreSQL.

## Features

- **Full CRUD** for contacts: create, view, edit and delete
- **Pipeline status** for each contact: `lead`, `customer` or `churned`
- **Case-insensitive search** by name (`ILIKE`)
- **Contact count** on the list page
- **Parameterized SQL queries** throughout to prevent SQL injection
- Unique constraints on email and phone, so duplicate contacts are rejected at the database level

## Tech Stack

| Layer    | Tech                         |
|----------|------------------------------|
| Server   | Node.js, Express 5           |
| Views    | EJS templates with partials  |
| Database | PostgreSQL (`pg` connection pool) |
| Config   | dotenv                       |

## Routes

| Method | Path                    | Description                  |
|--------|-------------------------|------------------------------|
| GET    | `/`                     | List contacts (`?search=` filters by name) |
| GET    | `/contacts/new`         | New contact form             |
| POST   | `/contacts`             | Create a contact             |
| GET    | `/contacts/:id`         | View one contact             |
| GET    | `/contacts/:id/edit`    | Edit form                    |
| POST   | `/contacts/:id`         | Update a contact             |
| POST   | `/contacts/:id/delete`  | Delete a contact             |

## Getting Started

**Prerequisites:** Node.js 18+ and PostgreSQL.

1. Clone and install:
   ```bash
   git clone https://github.com/WorkLikeBee/Mini-CRM.git
   cd Mini-CRM
   npm install
   ```
2. Create a database and the `contacts` table:
   ```bash
   createdb crm
   psql -d crm -f db/schema.sql
   ```
3. Create a `.env` file in the project root:
   ```
   DB_USER=postgres
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=crm
   DB_PASSWORD=your_password
   PORT=3000
   ```
4. Start the server:
   ```bash
   node index.js
   ```
   Then open http://localhost:3000.

## Project Structure

```
Mini-CRM/
├── db/schema.sql      # contacts table definition
├── index.js           # Express server and routes
├── public/            # static CSS and images
└── views/             # EJS pages and shared header/footer partials
```

## What I'd Add Next

- Server-side validation and friendlier error pages
- Filtering by status, and sorting by date added
- Pagination for large contact lists
- Authentication so each user sees only their own contacts
