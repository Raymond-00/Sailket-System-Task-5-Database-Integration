# User API (Task 5): Database Integration

The Task 4 REST API connected to a MySQL database, so users persist across server restarts. Built for the Saiket Systems Full Stack Development internship.

## Tech stack
Node.js, Express, MySQL 8.4, `mysql2`, `dotenv`. Tested with Postman.

## Setup

1. Install Node.js and MySQL, then install the dependencies:
```
npm install
```

2. Create the database and table in MySQL:
```sql
CREATE DATABASE user_db;
USE user_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  age INT NOT NULL
);
```

3. Copy `.env.example` to `.env` and fill in your own values:
```
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
```

4. Start the server:
```
node index.js
```
The server runs on http://localhost:3000.

## Endpoints

| Method | Path | Body | Success | Errors |
|--------|------|------|---------|--------|
| GET | `/users` | none | 200, array of users | 500 |
| GET | `/users/:id` | none | 200, one user | 404, 500 |
| POST | `/users` | `{ name, email, age }` | 201, created user | 400 missing field, 409 duplicate email, 500 |
| PUT | `/users/:id` | any of `name`, `email`, `age` | 200, updated user | 404, 409, 500 |
| DELETE | `/users/:id` | none | 204, no content | 404, 500 |

Queries use `?` placeholders instead of string concatenation, which protects against SQL injection.

## Testing
Every endpoint was tested in Postman, including the 404 and duplicate-email (409) cases. Import `[task-5-collection-file].json` from this repo to repeat the tests.

## Notes and limitations
- `allowPublicKeyRetrieval: true` in `db.js` is for local development only. A remote database should use TLS instead.
- Ids come from `AUTO_INCREMENT`, so gaps in the numbers are normal, for example after a failed insert or a delete.
- Only required fields are checked. The email format is not validated.
- No authentication.

## Author
Raymond
