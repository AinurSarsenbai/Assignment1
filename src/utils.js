function sendJson(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data));
}

async function parseBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    const data = JSON.parse(body);

    if (data === null || typeof data !== "object" ||
        Array.isArray(data)) {
        throw new Error("Invalid JSON object");
    }

    return data;
}

module.exports = { sendJson, parseBody };