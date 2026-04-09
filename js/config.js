import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

const config1 = {
    apiKey: "AIzaSyD9tNc7cJPz9tky2oks3mKq2grr79ahyUk",
    authDomain: "pleng0424.firebaseapp.com",
    databaseURL: "https://pleng0424-default-rtdb.firebaseio.com",
    projectId: "pleng0424",
    storageBucket: "pleng0424.firebasestorage.app",
    messagingSenderId: "641193319869",
    appId: "1:641193319869:web:0cb583b97fa8d8d72946d4"
};

const config2 = {
    apiKey: "AIzaSyDQVdx4V-l0MDZ9ZYxXpC6YwnP8kf-BauA",
    authDomain: "tika00432.firebaseapp.com",
    databaseURL: "https://tika00432-default-rtdb.firebaseio.com",
    projectId: "tika00432",
    storageBucket: "tika00432.firebasestorage.app",
    messagingSenderId: "219519722931",
    appId: "1:219519722931:web:985f42bae50075923a17c6"
};

const app1 = initializeApp(config1, "app1");
export const db1 = getDatabase(app1);

const app2 = initializeApp(config2, "app2");
export const db2 = getDatabase(app2);
