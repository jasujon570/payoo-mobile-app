document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    console.log("add money btn clicked");
    const validPin = 4862;
    const bankName = document.getElementById('bank-name').value;
    const accountNumber = document.getElementById('account-number').value;
    const addAmount = parseInt(document.getElementById('add-amount').value);
    const confirmPin = parseInt(document.getElementById('confirm-pin').value);

    const availableBalance = parseInt(document.getElementById('available-balance').innerText);
    console.log(availableBalance);

    if(accountNumber.length<11){
        alert('Please provide valid account number!')
        return;
    };

    if(confirmPin !== validPin){
        alert ('enter a valid pin number')
        return
    }
    const totolaNewBalance = addAmount + availableBalance;
    console.log(totolaNewBalance)

    document.getElementById('available-balance').innerText = totolaNewBalance; 


  });
