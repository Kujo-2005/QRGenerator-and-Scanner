// storing all elements needed.

const scannerDiv = document.querySelector(".scanner");
const camera = scannerDiv.querySelector("h1 .fa-camera");
const stopCam = scannerDiv.querySelector("h1 .fa-circle-stop");
const form = scannerDiv.querySelector("form");
const fileInput = form.querySelector(".scan-input");
const  p  = form.querySelector("p");
const img = form.querySelector(".qr-img");
const video = form.querySelector("video");
const content = form.querySelector(".content");
const textarea = scannerDiv.querySelector(".scanner-details textarea");
const closeBtn = scannerDiv.querySelector(".scanner-details .close");
const copyBtn = scannerDiv.querySelector(".scanner-details .copy");

//trigger to open file upload // fileInput
form.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", e => {
    let file = e.target.files[0];//This is a FileList object (like an array) containing all the files the user selected.
    if (!file) return;
    
    fetchRequest(file);
    
    
})

// function to fetch the data after scannning the qr code from the QR code API: 
function fetchRequest(file){

    let formData = new FormData();
    formData.append("file",file);
    p.innerHTML = "Scanning...";
    fetch("http://api.qrserver.com/v1/read-qr-code/",{
        method: "POST", body: formData
    }).then(res => res.json())
      .then(result => {
            let text = result[0].symbol[0].data;
            // error checking 
            if(!text)
                return p.innertext = "Scan Failed!";
                scannerDiv.classList.add("active");
                form.classList.add("active-img");

                img.src = URL.createObjectURL(file);
                textarea.innerHTML = text; 


            })
}

let scanner;
camera.addEventListener("click", () => {
    // opening the camera and scanning the QR code
    camera.style.display = "none";
    p.innerText = "Scanning..."; 

    scanner = new Instascan.Scanner({ video: video});
    Instascan.Camera.getCameras()
        .then(cameras => {
            if(cameras.length > 0){
                 scanner.start(cameras[0])
                    .then(() => {
                        form.classList.add("active-video");
                        stopCam.style.display = "inline-block";
                    })
            }else{
                console.error("No cameras found");
            }
            })
        .catch(e => console.error(e))
            scanner.addListener("scan", c => {
                scannerDiv.classList.add("active");
                textarea.innerText = c;
            })
}) 
stopCam.addEventListener("click", () => {
    // stop the camera
    scanner.stop();
    camera.style.display = "inline-block";
    stopCam.style.display = "none";
    form.classList.remove("active-video");
    p.innerText = "Upload a QR code to Scan.";
});


    