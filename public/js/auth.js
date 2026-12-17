const loginForm = document.querySelector('#login-form');
const signupForm = document.querySelector('#signup-form');
const showSignup = document.querySelector('#show-signup');
const showLogin = document.querySelector('#show-login');
const authTitle = document.querySelector('#auth-title');

const toggleAuth = (signup) => {
  loginForm.classList.toggle('is-hidden', signup);
  signupForm.classList.toggle('is-hidden', !signup);
  authTitle.textContent = signup ? 'Criar conta' : 'Iniciar sessão';
  (signup ? document.querySelector('#signup-name') : document.querySelector('#login-email')).focus();
};

showSignup.addEventListener('click', () => toggleAuth(true));
showLogin.addEventListener('click', () => toggleAuth(false));
loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#login-feedback').textContent = 'A autenticação será ativada numa próxima fase.';
});
signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#signup-feedback').textContent = 'A criação de contas será ativada numa próxima fase.';
});
