const btn = document.querySelector("form button");
const qrCodeBox = document.querySelector(".qr-code-img");
const qrInput = document.querySelector("form input");
const qrImage = document.querySelector(".qr-code-img img");

// "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example"

btn.addEventListener("click" , () => {
    let inputValue = qrInput.value; 
    if ( !inputValue ) {
        return alert("please fill in the field"); 
    }
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputValue}`;
    qrImage.addEventListener("load" , () => {
        qrCodeBox.classList.remove("hidden");
    })
    
});


qrInput.addEventListener( "keyup",() => {
    if (!qrInput.value) {
        qrCodeBox.classList.add("hidden");
    }
});



