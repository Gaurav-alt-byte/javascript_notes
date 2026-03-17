// 1. Select the DOM elements we need to interact with
const nameInput = document.getElementById('emp-name');
const idInput = document.getElementById('emp-id');
const roleSelect = document.getElementById('role-select');
const addBtn = document.getElementById('add-btn');
const tableBody = document.querySelector('#access-table tbody');

// 2. Main Event Listener for Adding Users
addBtn.addEventListener('click', function() {
    
    // Get values from inputs
    const name = nameInput.value.trim();
    const id = idInput.value.trim();
    const role = roleSelect.value;

    // --- INDUSTRY CHECK 1: VALIDATION ---
    // Ensure no fields are empty
    if (name === '' || id === '') {
        alert("Please fill in all fields.");
        return; // Stop execution
    }

    // --- INDUSTRY CHECK 2: UNIQUE CONSTRAINT ---
    // We must check if this ID already exists in the table.
    // In a real app, this happens on the backend. Here, we check the DOM.
    if (isIdDuplicate(id)) {
        alert(`Error: Employee ID "${id}" already exists in the system.`);
        return;
    }

    // 3. Create the Row
    const newRow = document.createElement('tr');

    // Logic for "Admin" highlighting (Conditional Styling)
    let roleClass = '';
    if (role === 'Admin') roleClass = 'role-admin';
    if (role === 'Editor') roleClass = 'role-editor';

    // Construct the HTML for the row
    // We use Template Literals (backticks) for cleaner code
    newRow.innerHTML = `
        <td>${name}</td>
        <td>${id}</td>
        <td><span class="${roleClass}">${role}</span></td>
        <td>Never</td>
        <td><button class="delete-btn">Revoke</button></td>
    `;

    // 4. Append to Table
    tableBody.appendChild(newRow);

    // 5. Cleanup (Reset Form)
    nameInput.value = '';
    idInput.value = '';
    roleSelect.value = 'Viewer'; // Reset to default
});

// --- HELPER FUNCTIONS ---

// Function to check for duplicate IDs
function isIdDuplicate(newId) {
    // Get all rows currently in the body
    const rows = tableBody.querySelectorAll('tr');
    
    for (let row of rows) {
        // The ID is in the 2nd cell (index 1)
        const existingId = row.cells[1].textContent;
        
        if (existingId.toLowerCase() === newId.toLowerCase()) {
            return true; // Found a match
        }
    }
    return false; // No match found
}

// --- EVENT DELEGATION FOR DELETION ---
// Instead of adding an event listener to EVERY new button, 
// we add ONE listener to the parent (tableBody).
tableBody.addEventListener('click', function(event) {
    // Check if the clicked element has the class 'delete-btn'
    if (event.target.classList.contains('delete-btn')) {
        // Find the closest <tr> parent and remove it
        const rowToDelete = event.target.closest('tr');
        rowToDelete.remove();
    }
});
