const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener('click', async () => {

    if (button.classList.contains('clear')) {
      currentInput = "";
      display.value = "";
    }
    else if (button.classList.contains('delete')) {

      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    }
    else if (button.classList.contains('equal')) {
      try {
        // break input like "5+3" into parts
        const match = currentInput.match(/(\d+\.?\d*)([+\-*/])(\d+\.?\d*)/);

        if (!match) {
          display.value = "error";
          return;
        }

        const num1 = Number(match[1]);
        const operator = match[2];
        const num2 = Number(match[3]);

        // send data to backend
        const response = await fetch("http://localhost:3000/calculate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ num1, num2, operator })
        });

        const data = await response.json();

        currentInput = data.result.toString();
        display.value = currentInput;

      } catch {
        display.value = "error";
        currentInput = "";
      }
    }

    else {
      currentInput += button.getAttribute('data-value') || "";
      display.value = currentInput;
    }
  });
});