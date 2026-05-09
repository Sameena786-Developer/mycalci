const buttons = document.querySelectorAll(".nums");
const screen = document.querySelector(".screen");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        if (value === "AC") {

            screen.innerText = "";

        }

        else if (value === "Del") {

            screen.innerText = screen.innerText.slice(0, -1);

        }

        else if (value === "√") {

            screen.innerText = Math.sqrt(screen.innerText);

        }

        else if (value === "=") {

            let expression = screen.innerText;

            expression = expression.replaceAll("×", "*");
            expression = expression.replaceAll("÷", "/");

            screen.innerText = eval(expression);

        }

        else {

            screen.innerText += value;

        }

    });

});