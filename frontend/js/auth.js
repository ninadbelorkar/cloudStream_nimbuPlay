document.addEventListener('DOMContentLoaded', () => {
    const tabsContainer = document.querySelector('.bg-white\\/5.p-1.rounded-xl.mb-8');
    const loginTab = tabsContainer.querySelectorAll('button')[0]; 
    const signupTab = tabsContainer.querySelectorAll('button')[1]; 
    const title = document.querySelector('h1');
    const subtitle = document.querySelector('p');
    const form = document.querySelector('form');
    const submitBtn = document.querySelector('button[type="submit"]');
    const emailInput = document.querySelector('input[type="email"]');
    const passwordInput = document.querySelector('input[type="password"]');
    const footerLink = document.querySelector('p.text-center a');
    const footerText = document.querySelector('p.text-center');

    let mode = 'login'; 

    function setMode(newMode) {
        mode = newMode;
        if (mode === 'login') {
            loginTab.className = "flex-1 py-2 text-sm font-semibold rounded-lg bg-primary text-background-dark";
            signupTab.className = "flex-1 py-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors";
            title.textContent = "Welcome Back";
            subtitle.textContent = "Sign in to start your next session";
            submitBtn.textContent = "Launch Session";
            footerText.childNodes[0].nodeValue = "Don't have an account? ";
            footerLink.textContent = "Create a free account";
        } else {
            signupTab.className = "flex-1 py-2 text-sm font-semibold rounded-lg bg-primary text-background-dark";
            loginTab.className = "flex-1 py-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors";
            title.textContent = "Create Account";
            subtitle.textContent = "Join the next generation of gaming";
            submitBtn.textContent = "Sign Up";
            footerText.childNodes[0].nodeValue = "Already have an account? ";
            footerLink.textContent = "Login here";
        }
    }

    loginTab.addEventListener('click', (e) => { e.preventDefault(); setMode('login'); });
    signupTab.addEventListener('click', (e) => { e.preventDefault(); setMode('signup'); });
    if(footerLink) {
        footerLink.addEventListener('click', (e) => { 
            e.preventDefault(); 
            setMode(mode === 'login' ? 'signup' : 'login'); 
        });
    }

    // Validation
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            if (!email || !email.includes('@')) {
                alert('Please enter a valid email address.');
                return;
            }
            if (password.length < 6) {
                alert('Password must be at least 6 characters.');
                return;
            }

            // Simulate success
            submitBtn.textContent = "Loading...";
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        });
    }
});
