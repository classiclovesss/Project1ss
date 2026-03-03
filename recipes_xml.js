window.onload = function() {

    var xhttp = new XMLHttpRequest();
    xhttp.open("GET", "recipes.xml", false);
    xhttp.send();

    var xmlDoc = xhttp.responseXML;

    var recipes = xmlDoc.getElementsByTagName("recipe");
    var container = document.getElementById("xmlContainer");

    for (var i = 0; i < recipes.length; i++) {

        var name = recipes[i].getElementsByTagName("name")[0].childNodes[0].nodeValue;
        var image = recipes[i].getElementsByTagName("image")[0].childNodes[0].nodeValue;

        var ingredients = recipes[i].getElementsByTagName("item");
        var steps = recipes[i].getElementsByTagName("step");

        var ingredientList = "";
        for (var j = 0; j < ingredients.length; j++) {
            ingredientList += "<li>" + ingredients[j].childNodes[0].nodeValue + "</li>";
        }

        var stepList = "";
        for (var k = 0; k < steps.length; k++) {
            stepList += "<li>Step " + (k+1) + ": " + steps[k].childNodes[0].nodeValue + "</li>";
        }

        var card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML =
            "<h2>" + name + "</h2>" +
            "<img src='" + image + "' width='100%'>" +
            "<h3>Ingredients</h3>" +
            "<ul>" + ingredientList + "</ul>" +
            "<h3>Instructions</h3>" +
            "<ol>" + stepList + "</ol>";

        container.appendChild(card);
    }
};