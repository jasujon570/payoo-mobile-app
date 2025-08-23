
// Add Money Feature
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const validPin = 4862;
    const bankName = document.getElementById("bank-name").value;
    const accountNumber = document.getElementById("account-number").value;
    const addAmount = parseInt(document.getElementById("add-amount").value);
    const confirmPin = parseInt(document.getElementById("confirm-pin").value);

    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );

    if (accountNumber.length < 11) {
      alert("Please provide valid account number!");
      return;
    }

    if (confirmPin !== validPin) {
      alert("enter a valid pin number");
      return;
    }
    const totolaNewBalance = addAmount + availableBalance;
    console.log(totolaNewBalance);

    document.getElementById("available-balance").innerText = totolaNewBalance;
  });


  // Withdraw Money Feature

  document.getElementById('withdraw-money-btn').addEventListener('click', function(e){
    e.preventDefault();
    const pinNumber = 4862

    const amount = parseInt(document.getElementById('withdraw-amount').value)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    const validPinNumber = parseInt(document.getElementById('pin-number').value)
    const agentNumber = parseInt(document.getElementById('agent-number').value)
    if(agentNumber.length < 11){
      alert('Please provide valid account number');
      return
    }

    if(pinNumber !== validPinNumber){
      alert('Plase provide valid pin number');
      return;
    }

    const remainBalance = availableBalance - amount;
    document.getElementById('available-balance').innerText = remainBalance;
    console.log('ramianing balance:', remainBalance);

  })
  

// Toggling feature

document
  .getElementById("add-money-button")
  .addEventListener("click", function () {
    document.getElementById("cashout-parent").style.display = "none";
    document.getElementById("add-money-parent").style.display = "block";
  });

document
  .getElementById("cashout-button")
  .addEventListener("click", function () {
    document.getElementById("add-money-parent").style.display = "none";
    document.getElementById("cashout-parent").style.display = "block";
  });
