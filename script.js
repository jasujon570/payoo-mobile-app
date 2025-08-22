document.getElementById('login-btn').addEventListener('click', function (e) {
    e.preventDefault();
    const mobileNumber = 1611226700;
    const pinNumber = 4862;


    const mobileNumberValue = document.getElementById('mobile-number').value
    const mobileNumberConverted = parseInt(mobileNumberValue)


    const pinNumberValue = document.getElementById('pin-number').value
    const pinnumberConverted = parseInt(pinNumberValue);

    if(mobileNumberConverted === mobileNumber && pinnumberConverted === pinNumber){
        window.location.href='./home.html'
    }else {
        alert('Invalid credentials')
    }
})