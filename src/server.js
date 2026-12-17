const http = require("http");
const router = require("./router");
const { sendError } = require("./handlers");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on("finish", () => {
        const time = Date.now() - start;
        const date = new Date().toISOString();

        console.log(
            `[${date}] ${req.method} ${req.url} ${res.statusCode} - ${time}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error(error);
        sendError(res, 500, "Internal server error");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});