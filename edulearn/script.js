function register() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    localStorage.setItem(email, password);
    alert("Регистрация успешна");
}

function login() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (localStorage.getItem(email) === password) {
        localStorage.setItem("user", email);
        alert("Вход выполнен");
        window.location.href = "index.html";
    } else {
        alert("Неверный логин или пароль");
    }
}
