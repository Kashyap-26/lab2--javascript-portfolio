const form = document.getElementById('form');
const fullname = document.getElementById('fullname')
const email = document.getElementById('email');
const comment = document.getElementById('comment');
const website = document.getElementById('website');

form.addEventListener('submit', e => {
    e.preventDefault();

    validateInputs();
    
});