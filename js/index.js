document.getElementById('button-login').addEventListener('click', function(){
    console.log('Login button clicked');
    const emailField = document.getElementById('user-email');
    const email = emailField.value;
    const passwordField = document.getElementById('user-password');
    const password = passwordField.value;
    if(email === '' || password === ''){
        alert('Please enter your email and password');
        return;
    } else {
        window.location.href = 'home.html';
        passwordField.value = '';
        emailField.value = '';
        this.getAnimations().then(() => {
            console.log('Login successful');
        }).catch(() => {
            console.log('Login failed');
        });
        
    }
});