// clic en el boton de contacto
document.getElementById("contactBtn").addEventListener("click", function() {
    alert("Gracias por contactarnos. Nos pondremos en contacto contigo pronto.");
});

//enter en la barra de busqueda
document.getElementById("searchInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      alert("Buscando: " + this.value);
    }     
});

