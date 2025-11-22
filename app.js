window.onload = function() {
    const button = document.getElementById("search");

    button.addEventListener("click", () => {
        fetch("superheroes.php")
            .then(response => response.text())
            .then(data => {
                alert(data);
            })
            .catch(error => {
                alert("Error fetching data.");
                console.error(error);
            });
    });
};
