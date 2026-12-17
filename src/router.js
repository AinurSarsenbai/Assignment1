const {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    deleteMovie,
    sendError
} = require("./handlers");

const { sendJson } = require("./utils");

async function router(req, res) {
    const url = new URL(req.url, "http://localhost");
    const path = url.pathname;
    const method = req.method;

    if (path === "/") {
        if (method === "GET") {
            return sendJson(res, 200, {
                name: "Zhansaya Sarsenbai",
                group: "SE-2536",
                variant: 2,
                resource: "Movies",
                endpoints: [
                    "GET /",
                    "GET /api/movies",
                    "GET /api/movies/:id",
                    "POST /api/movies",
                    "PUT /api/movies/:id",
                    "PATCH /api/movies/:id",
                    "DELETE /api/movies/:id"
                ]
            });
        }

        res.setHeader("Allow", "GET");
        return sendError(res, 405, "Method not allowed");
    }

    if (path === "/api/movies") {
        if (method === "GET") {
            return getMovies(req, res, url);
        }

        if (method === "POST") {
            return createMovie(req, res);
        }

        res.setHeader("Allow", "GET, POST");
        return sendError(res, 405, "Method not allowed");
    }

    const match = path.match(/^\/api\/movies\/([^/]+)$/);

    if (match) {
        const id = match[1];

        if (method === "GET") {
            return getMovie(req, res, id);
        }

        if (method === "PUT") {
            return updateMovie(req, res, id);
        }

        if (method === "PATCH") {
            return updateMovie(req, res, id, true);
        }

        if (method === "DELETE") {
            return deleteMovie(req, res, id);
        }

        res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
        return sendError(res, 405, "Method not allowed");
    }

    sendError(res, 404, "Route not found");
}

module.exports = router;