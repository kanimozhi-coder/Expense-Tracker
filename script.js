const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const type = document.querySelector("#type");
const trans_btn = document.querySelector(".add-btn");
const income = document.querySelector("#income");

const state = {
  transactions: [],
};

const getValues = function () {
  const desc = description.value;
  const amnt = amount.value;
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
  console.log(state.transactions);
  console.log(state.transactions);
  console.log(state.transactions);
});
