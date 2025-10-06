import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";

// 🔧 Your Firebase config here:
const firebaseConfig = {
    apiKey: "AIzaSyCjauLHAFoN3j7Usrq6H2RrMfdK9rd9M9c",
    authDomain: "auth-56c7a.firebaseapp.com",
    projectId: "auth-56c7a",
    storageBucket: "auth-56c7a.firebasestorage.app",
    messagingSenderId: "618674907571",
    appId: "1:618674907571:web:d03217574738b6442ac3c6",
    measurementId: "G-9P3J2ES8TT"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const form = document.getElementById('auth-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const toggleText = document.getElementById('toggle-text');
const toggleLink = document.getElementById('toggle-link');

let isSigningIn = true; // Toggle between sign-in and sign-up

toggleLink.addEventListener('click', (e) => {
  e.preventDefault();
  isSigningIn = !isSigningIn;

  formTitle.textContent = isSigningIn ? 'Sign In' : 'Sign Up';
  submitBtn.textContent = isSigningIn ? 'Sign In' : 'Sign Up';
  toggleText.innerHTML = isSigningIn
    ? `Don't have an account? <a href="#" id="toggle-link">Sign Up</a>`
    : `Already have an account? <a href="#" id="toggle-link">Sign In</a>`;

  // Re-bind the toggle link after innerHTML change
  document.getElementById('toggle-link').addEventListener('click', toggleLinkClickHandler);
});

function toggleLinkClickHandler(e) {
  e.preventDefault();
  toggleLink.click(); // Trigger original click
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = emailInput.value;
  const password = passwordInput.value;
  message.textContent = "";

  try {
    if (isSigningIn) {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      message.style.color = "green";
      message.textContent = `Welcome back, ${userCred.user.email}`;
    } else {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      message.style.color = "green";
      message.textContent = `Account created for ${userCred.user.email}`;
    }
  } catch (error) {
    message.style.color = "red";
    message.textContent = error.message;
  }
});
