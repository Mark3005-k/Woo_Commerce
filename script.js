const searchBtn = document.querySelector('.search_button');
const src_btn = document.querySelector('.src_btn');
searchBtn.addEventListener('click', () => {
    src_btn.classList.toggle('dn');
});
let reviews = ["Great product!", "Very satisfied with the quality.", "Would buy again.", "Exceeded my expectations.", "Not worth the price."];
const btnRight = document.querySelector('.btn_next');
const btnLeft = document.querySelector('.btn_prev');
console.log(btnLeft);
const reviewText = document.querySelector('.review_text');
let current = 0;
reviewText.innerHTML = reviews[current];
btnRight.addEventListener('click', () => {
    current++;
    if (current >= reviews.length) {
        current = 0;
    }
    reviewText.innerHTML = reviews[current];

} )

btnLeft.addEventListener('click', (e) => {
    current--;
    if (current < 0) {
        current = reviews.length - 1;
    }
    reviewText.innerHTML = reviews[current];
})


const regForm = document.querySelector('.reg');
const startBtns = document.querySelectorAll('.start');
startBtns.forEach((btn) => {
   btn.addEventListener('click', () => {
    
    regForm.classList.remove('dn');

   })
})


window.addEventListener ('click', (e) => {
    if (e.target === regForm) {
        regForm.classList.add('dn');
    }

    if (e.target === logForm) {
        logForm.classList.add('dn');
    }

});


const logForm = document.querySelector('.log');
const loginBtn = document.querySelector('.login_button');
loginBtn.addEventListener('click', () => {
    logForm.classList.remove('dn');
})