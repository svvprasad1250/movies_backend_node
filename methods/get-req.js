
module.exports = (req, res) => {

    const urlParts = req.url.split("/");
    const id = urlParts[3];

    const regexV4 = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89aAbB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/;

    if (req.url === "/api/movies" || req.url === "/api/movies/") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(req.movies));
    }

    // GET SINGLE MOVIE
    if (id && regexV4.test(id)) {
        const movie = req.movies.find(mv => mv.id === id);

        if (movie) {
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify(movie));
        } else {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "Movie not found" }));
        }
    }

    // INVALID ROUTE
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Route not found" }));
};
