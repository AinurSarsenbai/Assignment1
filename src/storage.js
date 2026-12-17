const fs = require("fs/promises");
const path = require("path");

const file = path.join(__dirname, "../data/movies.json");

async function readAll() {
    try {
        const data = await fs.readFile(file, "utf8");
        return JSON.parse(data);
    } catch (error) {
        if (error.code === "ENOENT") {
            await writeAll([]);
            return [];
        }
        throw error;
    }
}

async function writeAll(movies) {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(movies, null, 2));
}

module.exports = { readAll, writeAll };