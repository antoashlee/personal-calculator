let transactions = [];
let totalIncome = 0;

function saveIncome() {
    const income = Number(document.getElementById("incomeInput").value);

    if (income <= 0) {
        alert("Please enter a valid income.");
        return;
    }

    totalIncome = income;
    updateSummary();

    document.getElementById("incomeInput").value = "";
}

function addTransaction() {

    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const date = document.getElementById("date").value;

    if (description === "" || amount <= 0 || date === "") {
        alert("Please fill all fields correctly.");
        return;
    }

    const transaction = {
        type: type,
        category: category,
        description: description,
        amount: amount,
        date: date
    };

    transactions.push(transaction);

    displayTransactions();
    updateSummary();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}

function deleteTransaction(index) {
    transactions.splice(index, 1);

    displayTransactions();
    updateSummary();
}

function displayTransactions() {

    const table = document.getElementById("transactionTable");

    table.innerHTML = "";

    transactions.forEach((transaction, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.date}</td>
            <td class="${transaction.type}">
                ${transaction.type}
            </td>
            <td>${transaction.category}</td>
            <td>${transaction.description}</td>
            <td>₹${transaction.amount.toFixed(2)}</td>
            <td>
                <button class="delete"
                    onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

function updateSummary() {

    let expenses = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "expense") {
            expenses += transaction.amount;
        }
    });

    const savings = totalIncome - expenses;

    let percentage = 0;

    if (totalIncome > 0) {
        percentage = (savings / totalIncome) * 100;
    }

    document.getElementById("totalIncome").innerText =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("totalExpense").innerText =
        "₹" + expenses.toFixed(2);

    document.getElementById("savings").innerText =
        "₹" + savings.toFixed(2);

    document.getElementById("savingPercent").innerText =
        percentage.toFixed(2) + "%";

    updateCategories();
}

function updateCategories() {

    const categories = {};

    transactions.forEach(transaction => {

        if (transaction.type === "expense") {

            if (!categories[transaction.category]) {
                categories[transaction.category] = 0;
            }

            categories[transaction.category] += transaction.amount;
        }
    });

    const container = document.getElementById("categorySummary");

    container.innerHTML = "";

    for (let category in categories) {

        const div = document.createElement("div");

        div.className = "category-item";

        div.innerHTML = `
            <span>${category}</span>
            <strong>₹${categories[category].toFixed(2)}</strong>
        `;

        container.appendChild(div);
    }
}