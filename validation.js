$(document).ready(function() {
  $("#cadastroForm").on("submit", function(e) {
    e.preventDefault();

    let valido = true;
    $(".form-control").each(function() {
      if ($(this).prop("required") && $(this).val().trim() === "") {
        $(this).addClass("is-invalid");
        valido = false;
      } else {
        $(this).removeClass("is-invalid");
      }
    });

    const email = $("#email").val();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      alert("E-mail inválido!");
      $("#email").focus();
      valido = false;
    }

    if (valido) {
      alert("Cadastro realizado com sucesso!");
      $("#cadastroForm")[0].reset();
    }
  });
});
