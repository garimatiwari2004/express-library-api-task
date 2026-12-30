# Task: Express.js Fundamentals 

Build a small server that manages a list of books. Write the code yourself in the files listed below, and test every route in Postman.

## Rules

- Use only Node.js and Express. Do not install other packages.
- Do not use a database or Mongoose. Use the array in `data/books.js`.
- Set up the project by following [README.md](README.md).

## Files

| File | What goes in it | Task |
| --- | --- | --- |
| `server.js` | Create the app, connect everything, start the server | 1, 3, 4, 5, 6 |
| `routes/bookRoutes.js` | All `/books` routes | 2, 3, 4 |
| `middleware/logger.js` | Request logger | 4 |
| `middleware/validateBook.js` | Checks the book sent by the client | 4 |
| `public/about.html` | A simple HTML page | 5 |
| `middleware/notFound.js` | Handles unknown URLs | 6 |
| `middleware/errorHandler.js` | Handles errors | 6 |
| `data/books.js` | Sample books (provided, do not edit) | |

## Task 1: Create the server

**File:** `server.js`

1. Create an Express app and start it on port 3000.
2. Print a message in the terminal when the server starts.
3. Add a `GET /` route that sends the text `Welcome to the Book Server`.

**You will use:** `express()`, `app.get()`, `res.send()`, `app.listen()`

## Task 2: Read books

**Files:** `routes/bookRoutes.js`, `server.js`

1. Create a router and connect it in `server.js` so that all its URLs start with `/books`.
2. `GET /books` returns all books as JSON.
3. `GET /books?author=tolkien` returns only the books whose author contains that text. Ignore upper and lower case.
4. `GET /books/:id` returns one book. If it does not exist, return status 404 and `{ "message": "Book not found" }`.

**You will use:** `express.Router()`, `app.use()`, `req.query`, `req.params`, `res.status()`, `res.json()`

> Values in `req.params` are always strings, but the book ids are numbers.

## Task 3: Add, update and delete books

**Files:** `routes/bookRoutes.js`, `server.js`

1. In `server.js`, let the app read JSON request bodies.
2. `POST /books` adds a book and returns it with status 201. The server creates the `id`, which must be unique.
3. `PUT /books/:id` replaces the `title`, `author` and `year` of a book and returns the updated book. The `id` stays the same.
4. `DELETE /books/:id` removes a book and returns `{ "message": "Book deleted" }`.
5. `PUT` and `DELETE` return the same 404 as Task 2 if the book does not exist.

**You will use:** `express.json()`, `req.body`, `router.post()`, `router.put()`, `router.delete()`

## Task 4: Write middleware

**Files:** `middleware/logger.js`, `middleware/validateBook.js`, `server.js`, `routes/bookRoutes.js`

1. `logger` prints the method and URL of **every** request, for example `GET /books/1`.
2. `validateBook` checks that `title`, `author` and `year` were all sent and that `year` is a number. If not, return status 400 and a helpful `message`.
3. Use `validateBook` **only** on the `POST` and `PUT` routes.

**You will use:** `(req, res, next)`, `next()`, `req.method`, `req.originalUrl`

## Task 5: Serve a static page

**Files:** `public/about.html`, `server.js`

1. Write a short HTML page about yourself.
2. Serve the `public` folder so that the page opens at `/about.html`.

**You will use:** `express.static()`

## Task 6: Handle errors

**Files:** `middleware/notFound.js`, `middleware/errorHandler.js`, `server.js`

1. `notFound` returns status 404 and `{ "message": "Route not found" }` for any unknown URL.
2. `errorHandler` returns a JSON `message` with status `err.status`, or 500 if that is not set.
3. In `server.js`, add a `GET /crash` route that throws an error, so that you can test your error handler.
4. Add both middleware in the correct place in `server.js`. Be ready to explain why the order matters.

**You will use:** `(err, req, res, next)`, `throw new Error()`

## Test with Postman

Restart the server, then send these requests in order to `http://localhost:3000`. For requests with a body, choose **Body > raw > JSON**.

| # | Method | URL | Body | Expected result |
| --- | --- | --- | --- | --- |
| 1 | GET | `/` | | 200, welcome text |
| 2 | GET | `/books` | | 200, 3 books |
| 3 | GET | `/books?author=tolkien` | | 200, only The Hobbit |
| 4 | GET | `/books/1` | | 200, Wings of Fire |
| 5 | GET | `/books/99` | | 404, Book not found |
| 6 | POST | `/books` | A | 201, the new book with an `id` |
| 7 | POST | `/books` | B | 400, validation message |
| 8 | PUT | `/books/2` | A | 200, book 2 with the new details |
| 9 | PUT | `/books/99` | A | 404, Book not found |
| 10 | DELETE | `/books/3` | | 200, Book deleted |
| 11 | GET | `/books/3` | | 404, Book not found |
| 12 | GET | `/about.html` | | 200, your HTML page |
| 13 | GET | `/unknown` | | 404, Route not found |
| 14 | POST | `/books` | C | 400, JSON error message |
| 15 | GET | `/crash` | | 500, JSON error message |

**Body A** (valid)

```json
{ "title": "Dune", "author": "Frank Herbert", "year": 1965 }
```

**Body B** (missing fields)

```json
{ "title": "Dune" }
```

**Body C** (broken JSON, on purpose)

```text
{ "title": "Dune",
```

Also check that the terminal shows a log line for every request.

## Submission

1. Push your code to your own GitHub account. Do not upload `node_modules`.
2. Send the repository link to your instructor.

Make sure you can explain every line you submit.
