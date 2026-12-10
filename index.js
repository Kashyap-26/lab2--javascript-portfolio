const form = document.getElementById('form');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const topic = document.getElementById('topic');
const comment = document.getElementById('comment');
const website = document.getElementById('website');
const clearBtn = document.getElementById('clear-btn');
const charCount = document.getElementById('char-count');
const formStatus = document.getElementById('form-status');

const MIN_COMMENT_LENGTH = 15;
const MAX_COMMENT_LENGTH = 50;
let statusTimeoutId;


const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
};


const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
};


const updateCharCount = () => {
    if (!charCount) return;

    const length = comment.value.trim().length;
    const isValidLength = length >= MIN_COMMENT_LENGTH && length <= MAX_COMMENT_LENGTH;

    charCount.innerText = `${length} / ${MAX_COMMENT_LENGTH} (min. 15)`;
    charCount.classList.toggle('valid', isValidLength);
    charCount.classList.toggle ('invalid', !isValidLength);

};

comment.addEventListener('input', updateCharCount);


const validateFullName = () => {
    const value = fullname.value.trim();
    const nameRegex = /^[\p{L}\s'-]+$/u;

    if (value === '') {
        setError(fullname, 'Full name is required');
        return false;
    }
    if (value.length < 2) {
        setError(fullname, 'Full name must be at least 2 characters');
        return false;
    }
    if (!nameRegex.test(value)) {
        setError(fullname, 'Use letters, spaces, apostrophes, or hyphens only');
        return false;
    }

    setSuccess(fullname);
    return true;
};


const isValidEmail = emailValue => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(emailValue);
};

const validateEmail = () => {
    const value = email.value.trim();

    if (value === '') {
        setError(email, 'Email is required');
        return false;
    } 
    if (!isValidEmail(value)) {
        setError(email, 'Provide a valid email address');
        return false; 
    } 

    setSuccess(email);
    return true; 
};


const validateTopic = () => {
    const value = topic.value.trim();

    if(value === '') {
        setError(topic, 'Please select a topic');
        return false;
    } 
    
    setSuccess(topic);
    return true;
};


const validateComments = () => {
    const value = comment.value.trim();

    if(value === '') {
        setError(comment, 'Comment is required');
        return false;
    } 
    
    if(value.length < MIN_COMMENT_LENGTH){
        setError(comment, `Comment must be at least ${MIN_COMMENT_LENGTH} characters`);
        return false;
    } 

     setSuccess(comment);
     return true;
    
};


const validateWebsite = () => {
   const value = website.value.trim();

    if(!website.checkValidity()) {
        setError(website, 'Provide a valid URL');
        return false;
    } 
    
    setSuccess(website);
    return true;

};



const resetValidationStates = () => {
    const controls = form.querySelectorAll('.input-control');
    controls.forEach(control => {
        control.classList.remove('error', 'success');
        const errorDisplay = control.querySelector('.error');
        if (errorDisplay) {
            errorDisplay.innerText = '';
        }
    });
}


const resetForm = () => {
    form.reset();
    resetValidationStates();

    if (charCount) {
        charCount.innerText = `0 / ${MAX_COMMENT_LENGTH} (min. 15)`;
        charCount.classList.remove('valid');
        charCount.classList.add('invalid')
    }
};


form.addEventListener('submit', e => {
    e.preventDefault();

    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isTopicValid = validateTopic();
    const isCommentValid = validateComments();
    const isWebsiteValid = validateWebsite();

    const allValid =
        isNameValid &&
        isEmailValid &&
        isTopicValid &&
        isCommentValid &&
        isWebsiteValid;

    if(!formStatus) return;

    clearTimeout(statusTimeoutId);

    if (!allValid) {
        formStatus.innerText = `Please fix the highlighted field before sending.`;
        formStatus.classList.add('error');
        formStatus.classList.remove('success');
        return;
    }

    const submittedName = fullname.value.trim();
    formStatus.innerText =  `Thanks for your feedback, ${submittedName}!`;
    formStatus.classList.add('success');
    formStatus.classList.remove('error');

    resetForm();

    statusTimeoutId = setTimeout(() => {
        formStatus.innerText = '';
        formStatus.classList.remove('success', 'error');
    }, 4000);
});

clearBtn.addEventListener('click', () => {
    clearTimeout(statusTimeoutId);
    resetForm();

    if (formStatus) {
        formStatus.innerText = '';
        formStatus.classList.remove('error', 'success');
    }
});



