// js/storage.js

const db = {
    // Save data to LocalStorage
    save: (key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Get data from LocalStorage
    get: (key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    },

    // Get currently logged in user
    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('currentUser'));
    }
};