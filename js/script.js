
document.addEventListener("DOMContentLoaded", function () {

    // 1. Проверка формы обратной связи
    var form = document.getElementById("feedbackForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); 

            var nameInput = document.getElementById("name");
            var emailInput = document.getElementById("email");
            var messageInput = document.getElementById("message");
            var emailError = document.getElementById("emailError");
            var successMsg = document.getElementById("formSuccess");

            var emailValue = emailInput.value.trim();

            // Проверка на пустые поля
            if (nameInput.value.trim() === "" || messageInput.value.trim() === "") {
                alert("Пожалуйста, заполните имя и сообщение.");
                return;
            }

            // Проверка наличия символа @ в email
            if (emailValue.indexOf("@") === -1) {
                emailError.style.display = "block";
                emailInput.focus();
                return;
            } else {
                emailError.style.display = "none";
            }

            successMsg.style.display = "block";
            form.reset();
        });
    }

});