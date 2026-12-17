function validate(movie, partial = false) {
    const errors = [];

    if (!partial || "title" in movie) {
        if (typeof movie.title !== "string" || !movie.title.trim()) {
            errors.push("Title is required");
        }
    }

    if (!partial || "genre" in movie) {
        if (typeof movie.genre !== "string" || !movie.genre.trim()) {
            errors.push("Genre is required");
        }
    }

    if ("year" in movie) {
        const currentYear = new Date().getFullYear();

        if (!Number.isInteger(movie.year) ||
            movie.year < 1888 || movie.year > currentYear) {
            errors.push("Invalid year");
        }
    }

    if ("rating" in movie) {
        if (typeof movie.rating !== "number" ||
            movie.rating < 0 || movie.rating > 10) {
            errors.push("Rating must be between 0 and 10");
        }
    }

    return errors;
}

module.exports = { validate };