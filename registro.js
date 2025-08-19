document.getElementById("rolSelect").addEventListener("change", function () {
  const codigoGroup = document.getElementById("codigo-verificacion-group");
  const codigoInput = document.getElementById("codigoVerificacion");

  if (this.value === "docente") {
    codigoGroup.style.display = "block";
    codigoInput.setAttribute("required", "true");
  } else {
    codigoGroup.style.display = "none";
    codigoInput.removeAttribute("required");
  }
});
