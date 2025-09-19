function generatePassword() {
    var alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    var numbers = "0123456789";
    var symbols = "!@#$%^&*()_+[]{}<>?/|";
    
    var includeSymbols = prompt("Do you need special characters in your password? (yes/no)");
    var includeNumbers = prompt("Do you need numbers in your password? (yes/no)");
    
    var chars = alphabets;
    
    if (includeSymbols.toLowerCase() === "yes") {
        chars += symbols;
    }
    
    if (includeNumbers.toLowerCase() === "yes") {
        chars += numbers;
    }
    
    var password = "";
    for (var i = 0; i < 10; i++) {
        var randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    
    document.write("Your new password is: <b>" + password + "</b>");
}

generatePassword();
