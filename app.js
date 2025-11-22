window.onload = function() {
    const searchBtn = document.getElementById("searchBtn");
    const searchField = document.getElementById("searchField");
    const resultDiv = document.getElementById("result");

    searchBtn.addEventListener("click", () => {
        let query = searchField.value.trim();
        query = encodeURIComponent(query);

        let url = "superheroes.php";
        if (query !== "") {
            url += `?query=${query}`;
        }

        fetch(url)
            .then(response => response.text())
            .then(data => {
                resultDiv.innerHTML = data;
            })
            .catch(error => {
                resultDiv.innerHTML = "<p class='error'>An error occurred while fetching data.</p>";
                console.error(error);
            });
    });
};
