document.getElementById('studentForm')?.addEventListener('submit', function(e) {
    const nom = document.getElementById('nom').value.trim();
    const prenom = document.getElementById('prenom').value.trim();
    const errorMsg = document.getElementById('errorMessage');

    if (nom === "" || prenom === "") {
        e.preventDefault();
        errorMsg.style.display = 'block';
    } else {
        errorMsg.style.display = 'none';
    }
});