// click effect on nav buttons
// This script adds an active class to the clicked navigation button
const generaterTab = document.querySelector('.nav-gen');
const scannerTab = document.querySelector('.nav-scan');

generaterTab.addEventListener('click', () => {
    generaterTab.classList.add('active');
    scannerTab.classList.remove('active');

    // Hide the scanner section if it exists
    document.querySelector('.scanner').style.display = 'none';
    document.querySelector('.generator').style.display = 'flex';
});

scannerTab.addEventListener('click', () => {
    scannerTab.classList.add('active');
    generaterTab.classList.remove('active');

    // Hide the generator section if it exists
    document.querySelector('.generator').style.display = 'none';
    document.querySelector('.scanner').style.display = 'block';

});






