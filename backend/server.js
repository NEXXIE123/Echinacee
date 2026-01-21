const express = require("express");

const app = express();
app.listen(3000, () => {
    console.log("Server started on port 3000");
});

const govApi = "https://www.projets-environnement.gouv.fr/api/explore/v2.1/catalog/datasets/projets-environnement-diffusion/records"

app.get("/api/gov", (req, res) => {
    const cityName = req.query.cityname || "";
    const queryParam = `dc_location like "%${cityName}%"`;
    const encodedQueryParam = encodeURIComponent(queryParam);
    const endpoint = `${govApi}?where=${encodedQueryParam}`;

    fetch(endpoint)
        .then(response => response.json())
        .then(data => res.json(data))
        .catch(error => console.error(error));
})
app.get("/", (req, res) => { res.json({ status: "ok" }); });
module.exports = app;
