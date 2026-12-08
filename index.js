const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const expenses = [];

function menu() {
  console.log("\\n1. Add expense  2. View expenses  3. Show total  4. Exit");
  rl.question("Choose an option: ", choice => {
    if (choice === "1") {
      rl.question("Expense name: ", name => {
        rl.question("Amount: ", value => {
          const amount = Number(value);
          if (name.trim() && Number.isFinite(amount) && amount > 0) {
            expenses.push({ name: name.trim(), amount });
            console.log("Expense saved.");
          } else {
            console.log("Enter a name and an amount greater than zero.");
          }
          menu();
        });
      });
    } else if (choice === "2") {
      if (!expenses.length) console.log("No expenses recorded.");
      expenses.forEach((item, index) =>
        console.log(`${index + 1}. ${item.name}: ₱${item.amount.toFixed(2)}`)
      );
      menu();
    } else if (choice === "3") {
      const total = expenses.reduce((sum, item) => sum + item.amount, 0);
      console.log(`Total expenses: ₱${total.toFixed(2)}`);
      menu();
    } else if (choice === "4") {
      rl.close();
    } else {
      console.log("Invalid choice.");
      menu();
    }
  });
}

menu();
