'use strict';

const DEMO_SESSION_KEY = 'stocklab.demo.access';
const DEMO_EMAIL = 'admin@stocklab.local';
const DEMO_PASSWORD = 'stocklab123';
const form = document.getElementById('login-form');
const errorMessage = document.getElementById('login-error');

form.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    errorMessage.textContent = 'Os dados de demonstração não conferem.';
    errorMessage.classList.add('visible');
    return;
  }

  try {
    sessionStorage.setItem(DEMO_SESSION_KEY, email);
    window.location.replace('index.html');
  } catch {
    errorMessage.textContent = 'O navegador não permite manter esta sessão. Abra os arquivos em um navegador atualizado.';
    errorMessage.classList.add('visible');
  }
});
