// State
let authState = { isAuthenticated: false, token: null };
let carsData = [];

// API Configuration (update this when deploying)
const API_BASE_URL = 'http://localhost:3000/api'; 

// DOM Elements
const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');

const carsTableBody = document.getElementById('cars-tbody');
const loadingSpinner = document.getElementById('loading-spinner');
const noCarsMsg = document.getElementById('no-cars-msg');

const carModal = document.getElementById('car-modal');
const openAddModalBtn = document.getElementById('open-add-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const carForm = document.getElementById('car-form');
const modalTitle = document.getElementById('modal-title');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
});

// Auth Flow
function checkAuth() {
    // Basic mock check
    if (localStorage.getItem('adminToken')) {
        authState.isAuthenticated = true;
        authState.token = localStorage.getItem('adminToken');
        showDashboard();
    } else {
        showLogin();
    }
}

function showLogin() {
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
}

function showDashboard() {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    fetchCars();
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const btn = loginForm.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Authenticating...';
    btn.disabled = true;

    try {
        // --- REAL API CALL ---
        /*
        const res = await fetch(`${API_BASE_URL}/admin/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        if (!res.ok) throw new Error('Login failed');
        const data = await res.json();
        localStorage.setItem('adminToken', data.token);
        */
       
        // --- MOCK API CALL for frontend display ---
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (username === 'admin' && password === 'admin') {
            localStorage.setItem('adminToken', 'mock-token-123');
            showToast('Login successful!', 'success');
            checkAuth();
        } else {
            throw new Error('Invalid credentials');
        }

    } catch (err) {
        showToast(err.message, 'error');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('adminToken');
    authState.isAuthenticated = false;
    authState.token = null;
    showLogin();
    showToast('Logged out successfully', 'success');
});

// Cars API & Table Management
async function fetchCars() {
    loadingSpinner.classList.remove('hidden');
    carsTableBody.innerHTML = '';
    noCarsMsg.classList.add('hidden');

    try {
        // --- REAL API CALL ---
        /*
        const res = await fetch(`${API_BASE_URL}/cars`, {
            headers: { 'Authorization': `Bearer ${authState.token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch cars');
        carsData = await res.json();
        */

        // --- MOCK API CALL ---
        await new Promise(resolve => setTimeout(resolve, 800));
        // Only load mock data if it's currently empty, otherwise keep state
        if(carsData.length === 0) {
            carsData = [
                { _id: '1', make: 'Toyota', model: 'Camry', year: 2023 },
                { _id: '2', make: 'Honda', model: 'Civic', year: 2022 },
                { _id: '3', make: 'Ford', model: 'Mustang', year: 2021 }
            ];
        }

        renderCarsTable();

    } catch (err) {
        showToast(err.message, 'error');
    } finally {
        loadingSpinner.classList.add('hidden');
    }
}

function renderCarsTable() {
    carsTableBody.innerHTML = '';
    if (carsData.length === 0) {
        noCarsMsg.classList.remove('hidden');
        return;
    }

    carsData.forEach(car => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${car.make}</strong></td>
            <td>${car.model}</td>
            <td>${car.year}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon edit" onclick="openEditModal('${car._id}')" title="Edit">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteCar('${car._id}')" title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        carsTableBody.appendChild(tr);
    });
}

// Modal Management
function openModal(isEdit = false, carData = null) {
    modalTitle.textContent = isEdit ? 'Edit Car' : 'Add New Car';
    
    if (isEdit && carData) {
        document.getElementById('car-id').value = carData._id;
        document.getElementById('car-make').value = carData.make;
        document.getElementById('car-model').value = carData.model;
        document.getElementById('car-year').value = carData.year;
    } else {
        carForm.reset();
        document.getElementById('car-id').value = '';
    }
    
    carModal.classList.remove('hidden');
}

function closeModal() {
    carModal.classList.add('hidden');
    carForm.reset();
}

openAddModalBtn.addEventListener('click', () => openModal(false));
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === carModal) closeModal();
});

// Form Submission (Add/Edit)
carForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('car-id').value;
    const make = document.getElementById('car-make').value;
    const model = document.getElementById('car-model').value;
    const year = parseInt(document.getElementById('car-year').value);

    const btn = document.getElementById('save-car-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Saving...';
    btn.disabled = true;

    try {
        if (id) {
            // Edit mode
            // --- REAL API CALL ---
            /*
            await fetch(`${API_BASE_URL}/cars/${id}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authState.token}`
                },
                body: JSON.stringify({ make, model, year })
            });
            */
            // Mock Edit
            await new Promise(resolve => setTimeout(resolve, 500));
            const index = carsData.findIndex(c => c._id === id);
            if(index !== -1) carsData[index] = { _id: id, make, model, year };
            showToast('Car updated successfully', 'success');
        } else {
            // Add mode
            // --- REAL API CALL ---
            /*
            await fetch(`${API_BASE_URL}/cars`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authState.token}`
                },
                body: JSON.stringify({ make, model, year })
            });
            */
            // Mock Add
            await new Promise(resolve => setTimeout(resolve, 500));
            carsData.push({ _id: Date.now().toString(), make, model, year });
            showToast('Car added successfully', 'success');
        }

        closeModal();
        renderCarsTable();

    } catch(err) {
        showToast(err.message, 'error');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
});

// Global functions for inline handlers
window.openEditModal = (id) => {
    const car = carsData.find(c => c._id === id);
    if(car) openModal(true, car);
};

window.deleteCar = async (id) => {
    if (!confirm('Are you sure you want to delete this car?')) return;
    
    try {
        // --- REAL API CALL ---
        /*
        await fetch(`${API_BASE_URL}/cars/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authState.token}` }
        });
        */
        
        // Mock Delete
        await new Promise(resolve => setTimeout(resolve, 300));
        carsData = carsData.filter(c => c._id !== id);
        renderCarsTable();
        showToast('Car deleted successfully', 'success');

    } catch(err) {
        showToast(err.message, 'error');
    }
};

// UI Helpers
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
let toastTimeout;

function showToast(message, type = 'success') {
    clearTimeout(toastTimeout);
    
    toast.className = `toast ${type}`;
    toastMessage.textContent = message;
    
    // Add success/error icon based on type (optional, could modify html)
    
    // Force reflow
    void toast.offsetWidth;
    
    toastTimeout = setTimeout(() => {
        toast.className = 'toast hidden';
    }, 3000);
}
