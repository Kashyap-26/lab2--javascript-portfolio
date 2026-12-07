const form = document.getElementById('form');
const fullname = document.getElementById('fullname')
const email = document.getElementById('email');
const topic = document.getElementById('topic')
const comment = document.getElementById('comment');
const website = document.getElementById('website');
const clearBtn = document.getElementById('clear-btn');
const charCount = document.getElementById('char-count')
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', e => {
    e.preventDefault();

    validateInputs();

});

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
/*Add live character counter for comment textarea*/
const MIN_COMMENT_LENGTH = 15;

const updateCharCount = () => {
    if (!charCount) return;

    const length = comment.value.trim().length;
    charCount.innerText = `${length} / ${MIN_COMMENT_LENGTH} charachers minimum`;
    charCount.classList.toggle('valid', length >= MIN_COMMENT_LENGTH);
};

comment.addEventListener('input', updateCharCount);

const isValidEmail = emailValue => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(emailValue);
};

const isValidUrl = urlValue => {
    try {
        const prased = new URL(urlValue);
        return prased.protocol === 'http:' || prased.protocol === 'https:';
    } catch{
        return false;
    }
};

const validateInputs = () => {
    const fullnameValue = fullname.value.trim();
    const emailValue = email.value.trim();
    const topicValue = topic.value.trim();
    const commentValue = comment.value.trim();
    const websiteValue = website.value.trim();

    if(fullnameValue === '') {
        setError(fullname, 'Full name is required');
    } else {
        setSuccess(fullname);
    }

    if(emailValue === '') {
        setError(email, 'Email is required');
    } else if (!isValidEmail(emailValue)) {
        setError(email, 'Provide a valid email adress');
    } else {
        setSuccess(email);
    }

    if(topicValue === '') {
        setError(topic, 'Please select a topic');
    } else{
        setSuccess(topic);
    }

    if(commentValue === '') {
        setError(comment, 'Comment is required');
    } else if(commentValue.length < MIN_COMMENT_LENGTH){
        setError('Comment must be at least ${MIN_COMMENT_LENGTH} characters');
    } else {
        setSuccess(comment);
    }

    if(websiteValue === '') {
        setSuccess(website);
    } else if(!isValidUrl(websiteValue)) {
        setError(website, 'Provide a valid URL');
    } else {
        setSuccess(website);
    }
};
