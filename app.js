window.onload = function() {

    const searchBtn = document.getElementById("searchBtn");
    const searchField = document.getElementById("searchField");
    const resultDiv = document.getElementById("result");

    // Basic sanitization: remove <script>, tags, and trim
    function sanitize(str) {
        return str.replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .trim();
    }

    searchBtn.addEventListener("click", () => {

        let query = sanitize(searchField.value);
        let url = "superheroes.php";

        if (query !== "") {
            url += `?query=${encodeURIComponent(query)}`;
        }

        fetch(url)
            .then(response => response.text())
            .then(data => {
                resultDiv.innerHTML = data;
            })
            .catch(err => {
                resultDiv.innerHTML = "<p class='error'>An error occurred while fetching results.</p>";
                console.error(err);
            });
    });

};
