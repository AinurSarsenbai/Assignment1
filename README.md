# Assignment 1 - Movies API

## Student Information

- Name: Zhansaya Sarsenbai
- Group: SE-2536
- Last digit of student ID: 2
- Variant: 2 (Movies)
- Course: Web Technologies 2 (Back End)

## Description

This project is a REST API for managing movies.
It uses pure Node.js without Express.
Movie data is stored in data/movies.json.

## Installation and Running

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

Server URL: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/movies | Get all movies |
| GET | /api/movies/:id | Get movie by ID |
| POST | /api/movies | Create a movie |
| PUT | /api/movies/:id | Replace a movie |
| PATCH | /api/movies/:id | Update movie fields |
| DELETE | /api/movies/:id | Delete a movie |

## Curl Examples

Replace MOVIE_ID with an existing movie ID.

### GET API information

```bash
curl http://localhost:3000/
```

### GET all movies

```bash
curl http://localhost:3000/api/movies
```

### GET movie by ID

```bash
curl http://localhost:3000/api/movies/MOVIE_ID
```

### POST movie

```bash
curl -X POST http://localhost:3000/api/movies \
-H "Content-Type: application/json" \
-d '{"title":"Interstellar","genre":"Sci-Fi","year":2014,"rating":8.7}'
```

### PUT movie

```bash
curl -X PUT http://localhost:3000/api/movies/MOVIE_ID \
-H "Content-Type: application/json" \
-d '{"title":"Inception","genre":"Sci-Fi","year":2010,"rating":8.8}'
```

### PATCH movie

```bash
curl -X PATCH http://localhost:3000/api/movies/MOVIE_ID \
-H "Content-Type: application/json" \
-d '{"rating":9}'
```

### DELETE movie

```bash
curl -X DELETE http://localhost:3000/api/movies/MOVIE_ID
```

### Filter by genre

```bash
curl "http://localhost:3000/api/movies?genre=Sci-Fi"
```

## Status Codes

- 200 - OK
- 201 - Created
- 204 - No Content
- 400 - Bad Request
- 404 - Not Found
- 405 - Method Not Allowed
- 500 - Internal Server Error

## Testing

The API was tested using Postman.
The exported collection is located in the postman folder.

## AI Usage

ChatGPT was used to assist with code development,
debugging, API testing and documentation.