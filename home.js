
const validPin = 4862;

let transactionsData = [];

// Function to get input values

function getInputValueNumber(id) {
  const inputField = parseInt(document.getElementById(id).value);
  // const inputFieldValue = inputField.value
  // const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputField;
}

function getInputValue(id) {
  const inputFieldvalue = document.getElementById(id).value;
  return inputFieldvalue;
}

// Function to get innerText

function getInnerText(id) {
  const elementConverted = parseInt(document.getElementById(id).innerText);
  return elementConverted;

  // const element = document.getElementById(id)
  // const elementValue= element.innerText;
  // const elementValueNumber = parseInt(elementValue);
  // return elementValueNumber;
}

// Function to set innertext

function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// function to toggle

function handdleToggle(id) {
  const forms = document.getElementsByClassName("forms");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// Handle button toggle

function handleToggleBtn(id) {
  const formsBtns = document.getElementsByClassName("forms-btn");
  for (const btn of formsBtns) {
    btn.classList.remove(
      "border-[#0874f2]",
      "bg-[#0874f20d]",
      "text-[#0874F2]"
    );
    btn.classList.add("border-[rgba(8,8,8,0.1)]");
  }
  document.getElementById(id).classList.remove("border-[rgba(8,8,8,0.1)]");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// Add Money Feature
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bankName = document.getElementById("bank-name").value;
    const accountNumber = getInputValue("account-number");
    const addAmount = getInputValueNumber("add-amount");

    if (addAmount <= 0) {
      alert('Invalid amount')
      return;
    }


    const confirmPin = getInputValueNumber("confirm-pin");
    const availableBalance = getInnerText("available-balance");

    if (accountNumber.length < 11) {
      alert("Please provide valid account number!");
      return;
    }

    if (confirmPin !== validPin) {
      alert("enter a valid pin number");
      return;
    }
    const totolaNewBalance = addAmount + availableBalance;

    setInnerText(totolaNewBalance);

    const data = {
      name: "Add Money",
      date: new Date().toLocaleTimeString(),
    };
    transactionsData.push(data);
  });

// Withdraw Money Feature
document
  .getElementById("withdraw-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const amount = getInputValueNumber("withdraw-amount");
    const validPinNumber = getInputValueNumber("pin-number");
    const agentNumber = getInputValue("agent-number");
    const availableBalance = getInnerText("available-balance");
    if(amount <= 0 || amount>availableBalance) {
      alert('Withdraw amount should be less than available balance')
      return;
    }
    if (agentNumber.length < 11) {
      alert("Please provide valid account number");
      return;
    }

    if (validPin !== validPinNumber) {
      alert("Plase provide valid pin number");
      return;
    }

    const remainBalance = availableBalance - amount;
    setInnerText(remainBalance);

    const data = {
      name: "Cash Out",
      date: new Date().toLocaleTimeString(),
    };
    transactionsData.push(data);
  });

document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-container");
      transactionContainer.innerText = '';

    for (const data of transactionsData) {
      const div = document.createElement("div");
      div.innerHTML = `
        
      <divb class="flex justify-between items-center bg-white border-[rgba(8,8,8,0.1)] rounded-xl py-[13px] px-4 ">
        <div class="flex items-center gap-2">
            <div class="p-[11px] rounded-full bg-[rgba(8,8,8,0.05)] w-[45px] h-[45px]">
                <img src="./assets/wallet1.png" alt="">
            </div>
            <div class="text-[rgba(8,8,8,0.7)]">
                <h2 class="font-semibold">${data.name}</h2>
                <p class="text-[12px]">${data.date}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
      </div>

      `
      transactionContainer.appendChild(div)

    }
  });

// Toggling feature

document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    handdleToggle("add-money-parent");
    handleToggleBtn("add-money-button");
  });

document
  .getElementById("cashout-button")
  .addEventListener("click", function () {
    handdleToggle("cashout-parent");
    handleToggleBtn("cashout-button");
  });

document
  .getElementById("transfer-money-button")
  .addEventListener("click", function () {
    handdleToggle("transfer-money-parent");
    handleToggleBtn("transfer-money-button");
  });

document
  .getElementById("get-bonus-button")
  .addEventListener("click", function () {
    handdleToggle("get-bonus-parent");
    handleToggleBtn("get-bonus-button");
  });

document
  .getElementById("pay-bill-button")
  .addEventListener("click", function () {
    handdleToggle("pay-bill-parent");
    handleToggleBtn("pay-bill-button");
  });

document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    handdleToggle("transactions-parent");
    handleToggleBtn("transaction-button");
  });
