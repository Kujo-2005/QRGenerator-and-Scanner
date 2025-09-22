// all links to elements/ getting them with dom
const generateDiv = document.querySelector(".generator");
const qrCodeContainer = generateDiv.querySelector("#qr-code-container");
const downloadBtn = generateDiv.querySelector("#download-btn");
const generateBtn = generateDiv.querySelector("#gen-btn");
let inputElement = generateDiv.querySelector(".inputElement");
const imgQr = generateDiv.querySelector(".qr-code-image")
let imgUrl = '';
// changing btn text on click
generateBtn.addEventListener('click', () => {

    if (inputElement.value.trim() === "") {
        alert("Please enter text or URL");
        return;
    }
    else {
        generateQR();
    }



    // Change the button text to indicate processing
    generateBtn.textContent = 'Generating ...';

    // Show the QR code container and download button


    setTimeout(() => {
        generateBtn.textContent = 'Generate QR Code'; // Reset text after 1.5 seconds
        qrCodeContainer.style.display = 'flex'; // Show the QR code container
        downloadBtn.style.display = 'block';    // Show the download button
    }, 1500);
});

// function to generate Qrcode



function generateQR() {



    imgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${inputElement.value}`;
    imgQr.src = imgUrl;




}

// action on clicking download btn
downloadBtn.addEventListener("click", () => {
    if (imgUrl) {
        try {
            fetchImg(imgUrl);

        } catch (error) {
            console.log("error occured", error);

        }
    }


})



// function to download qrcode
function fetchImg(url) {
    fetch(url)
        .then(res => res.blob())
        .then(file => {
            console.log(file);
            let tempFile = URL.createObjectURL(file);
            let file_name = url.split("/").pop().split(".")[0];
            let onlyFileName = file_name.slice(19);
            let extension = file.type.split("/")[1];
            download(tempFile, onlyFileName, extension);
        })
        .catch(err => {
        console.error("Image fetch failed:", err);
        imgUrl = '';
        });
}

function download(tempFile, onlyFileName, extension) {
    let a = document.createElement('a');
    a.href = tempFile;
    a.download = `${onlyFileName}.${extension}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
}





//if value is empty remove active class

inputElement.addEventListener("input", () => {
    if (!inputElement.value.trim()) {
        qrCodeContainer.style.display = 'none';
        downloadBtn.style.display = "none";
    }
});