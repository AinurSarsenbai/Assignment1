const { randomUUID } = require("crypto");
const { readAll, writeAll } = require("./storage");
const { validate } = require("./validate");
const { sendJson, parseBody } = require("./utils");

function sendError(res, status, message, details) {
    const error = { status, message };

    if (details) {
        error.details = details;
    }

    sendJson(res, status, { error });
}

function cleanData(data) {
    const movie = {};

    for (const field of ["title", "genre", "year", "rating"]) {
        if (Object.hasOwn(data, field)) {
            movie[field] = data[field];
        }
    }

    return movie;
}

async function getMovies(req, res, url) {
    let movies = await readAll();
    const genre = url.searchParams.get("genre");

    if (genre !== null) {
        movies = movies.filter(movie =>
            movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: movies.length,
        data: movies
    });
}

async function getMovie(req, res, id) {
    const movies = await readAll();
    const movie = movies.find(m => m.id === id);

    if (!movie) {
        return sendError(res, 404, "Movie not found");
    }

    sendJson(res, 200, { data: movie });
}

async function createMovie(req, res) {
    let data;

    try {
        data = await parseBody(req);
    } catch {
        return sendError(res, 400, "Invalid JSON");
    }

    const errors = validate(data);

    if (errors.length) {
        return sendError(res, 400, "Validation failed", errors);
    }

    const movies = await readAll();
    const date = new Date().toISOString();

    const movie = {
        id: randomUUID(),
        ...cleanData(data),
        createdAt: date,
        updatedAt: date
    };

    movies.push(movie);
    await writeAll(movies);

    res.setHeader("Location", "/api/movies/" + movie.id);
    sendJson(res, 201, { data: movie });
}

async function updateMovie(req, res, id, partial = false) {
    const movies = await readAll();
    const index = movies.findIndex(m => m.id === id);

    if (index === -1) {
        return sendError(res, 404, "Movie not found");
    }

    let data;

    try {
        data = await parseBody(req);
    } catch {
        return sendError(res, 400, "Invalid JSON");
    }

    const errors = validate(data, partial);

    if (errors.length) {
        return sendError(res, 400, "Validation failed", errors);
    }

    const old = movies[index];

    movies[index] = {
        ...(partial ? old : {}),
        ...cleanData(data),
        id: old.id,
        createdAt: old.createdAt,
        updatedAt: new Date().toISOString()
    };

    await writeAll(movies);
    sendJson(res, 200, { data: movies[index] });
}

async function deleteMovie(req, res, id) {
    const movies = await readAll();
    const index = movies.findIndex(m => m.id === id);

    if (index === -1) {
        return sendError(res, 404, "Movie not found");
    }

    movies.splice(index, 1);
    await writeAll(movies);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    deleteMovie,
    sendError
};