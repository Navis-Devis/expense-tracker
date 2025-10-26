const expenseList = document.querySelector('ul');

// Load expenses from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    const storedExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
    storedExpenses.forEach(expense => addExpenseToDOM(expense));
});

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault(); // Stop page refresh

    const amount = document.getElementById('ExAmount').value;
    const description = document.getElementById('ExDescription').value;
    const category = document.getElementById('ExCategory').value;

    const expense = { amount, description, category };

    // Save to localStorage
    const expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    expenses.push(expense);
    localStorage.setItem('expenses', JSON.stringify(expenses));

    // Add to DOM
    addExpenseToDOM(expense);

    // Clear form
    document.getElementById('ExAmount').value = '';
    document.getElementById('ExDescription').value = '';
    document.getElementById('ExCategory').value = 'Food';
}

// Function to create a list item with Edit & Delete
function addExpenseToDOM(expense) {
    const li = document.createElement('li');
    li.classList.add('mb-2', 'd-flex', 'align-items-center', 'gap-2');

    const textSpan = document.createElement('span');
    textSpan.textContent = `Amount: ₹${expense.amount}, Description: ${expense.description}, Category: ${expense.category}`;
    li.appendChild(textSpan);

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('btn', 'btn-sm', 'btn-primary');
    editBtn.onclick = () => {
        // Populate form for editing
        document.getElementById('ExAmount').value = expense.amount;
        document.getElementById('ExDescription').value = expense.description;
        document.getElementById('ExCategory').value = expense.category;

        // Remove from DOM and localStorage
        li.remove();
        removeExpenseFromStorage(expense);
    };
    li.appendChild(editBtn);

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('btn', 'btn-sm', 'btn-danger');
    deleteBtn.onclick = () => {
        li.remove();
        removeExpenseFromStorage(expense);
    };
    li.appendChild(deleteBtn);

    expenseList.appendChild(li);
}

// Function to remove an expense from localStorage
function removeExpenseFromStorage(expense) {
    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    expenses = expenses.filter(e =>
        !(e.amount === expense.amount &&
          e.description === expense.description &&
          e.category === expense.category)
    );
    localStorage.setItem('expenses', JSON.stringify(expenses));
}
