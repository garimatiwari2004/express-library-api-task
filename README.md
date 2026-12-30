# Express Library API

A small Express server that stores books in an in-memory array. The sample data resets whenever the server restarts.

## Requirements and setup

- Node.js 22 or newer
- npm

Install the project dependencies and start the server:

```bash
npm install
npm start
```

For development with automatic restart:

```bash
npm run dev
```

The server listens on `http://localhost:3000`. No environment variables are required. Only Express is used as a runtime dependency.

## API

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Welcome text |
| GET | `/books` | List all books |
| GET | `/books?author=tolkien` | Filter by an author substring, case-insensitive |
| GET | `/books/:id` | Get one book |
| POST | `/books` | Add a book; server assigns its ID |
| PUT | `/books/:id` | Replace a book's title, author, and year |
| DELETE | `/books/:id` | Delete a book |
| GET | `/about.html` | Static about page |
| GET | `/crash` | Trigger the error handler for demonstration |

POST and PUT accept JSON with all three fields. `title` and `author` must be non-empty strings, and `year` must be a number.

```http
POST /books
Content-Type: application/json

{
  "title": "Dune",
  "author": "Frank Herbert",
  "year": 1965
}
```

Successful creation returns `201` and the created book. Successful update returns `200` and the updated book. Missing book IDs return `404` with `{ "message": "Book not found" }`. Invalid book data and malformed JSON return `400` with a JSON `message`. Unknown paths return `404` with `{ "message": "Route not found" }`.

## Testing

Run the server with `npm start`, then send requests using Postman or curl. Example:

```bash
curl http://localhost:3000/books
curl "http://localhost:3000/books?author=tolkien"
curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d '{"title":"Dune","author":"Frank Herbert","year":1965}'
```

There is no automated test suite in this starter project. The complete endpoint checklist and expected results are in [TASK.md](TASK.md).
