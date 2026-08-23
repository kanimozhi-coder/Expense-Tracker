const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const type = document.querySelector("#type");
const trans_btn = document.querySelector(".add-btn");
const income = document.querySelector("#income");
const expense = document.querySelector("#expense");
const list = document.querySelector("#transaction-list");
const filter = document.querySelector("#filter");
const balance = document.querySelector("#balance");

const state = {
  transactions: [],
};

const getValues = function () {
  const desc = description.value;
  const amnt = Number(amount.value);
  const typ = type.value;

  return {
    description: desc,
    amount: amnt,
    type: typ,
  };
};
const transaction = function () {
  state.transactions.push(getValues());
};

trans_btn.addEventListener("click", function (event) {
  event.preventDefault();
  transaction();
  renderTransactions(state.transactions);
  totalIncomeExpense();
  console.log(state.transactions);
  description.value = "";
  amount.value = "";
});

const renderTransactions = function (transactions) {
  list.innerHTML = "";
  transactions.forEach((transaction) => {
    const li = document.createElement("li");
    li.innerHTML = `
    <span>${transaction.description}</span>
    <span>${transaction.amount}</span>
    <span>${transaction.type}</span>
    `;
    list.append(li);
  });
};

filter.addEventListener("change", function () {
  const selected = filter.value;

  if (selected === "income") {
    const income = state.transactions.filter((trans) => trans.type === "income");

    renderTransactions(income);
  }

  if (selected === "expense") {
    const expense = state.transactions.filter((trans) => trans.type === "expense");

    renderTransactions(expense);
  }

  if (selected === "all") {
    renderTransactions(state.transactions);
  }
});

const totalIncomeExpense = function () {
  const totalIncome = state.transactions.filter((trans) => trans.type === "income").reduce((total, transaction) => total + transaction.amount, 0);
  income.textContent = totalIncome;
  const totalExpense = state.transactions.filter((trans) => trans.type === "expense").reduce((total, transaction) => total + transaction.amount, 0);
  expense.textContent = totalExpense;
  const currentBalance = totalIncome - totalExpense;
  balance.textContent = currentBalance;
};
