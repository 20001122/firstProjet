
    const form = document.getElementById("form");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let nom = document.getElementById("nom").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        let valid = true;

        // Reset erreurs
        document.getElementById("errorNom").innerText = "";
        document.getElementById("errorEmail").innerText = "";
        document.getElementById("errorMessage").innerText = "";
        document.getElementById("successMsg").innerText = "";

        if (nom === "") {
            document.getElementById("errorNom").innerText = "Nom requis";
            valid = false;
        }

        if (email === "" || !email.includes("@")) {
            document.getElementById("errorEmail").innerText = "Email invalide";
            valid = false;
        }

        if (message === "") {
            document.getElementById("errorMessage").innerText = "Message requis";
            valid = false;
        }

        if (valid) {
            document.getElementById("successMsg").innerText = "Formulaire envoyé avec succès !";
            form.reset();
        }
    });
