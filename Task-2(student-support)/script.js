import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, GithubAuthProvider } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById('googleLogin').onclick = () => {
    signInWithPopup(auth, new GoogleAuthProvider()).then(res => {
        document.getElementById('user-info').innerText = "Logged in as: " + res.user.displayName;
    });
};

document.getElementById('githubLogin').onclick = () => {
    signInWithPopup(auth, new GithubAuthProvider()).then(res => {
        document.getElementById('user-info').innerText = "Logged in as: " + res.user.displayName;
    });
};