// Select items
const form = document.querySelector('.grocery-form');
const grocery = document.getElementById('grocery');
const container = document.querySelector('.grocery-container');
const list = document.querySelector('.grocery-list');
const clearBtn = document.querySelector('.clear-btn');

// Edit option
let editElement;
let editFlag = false;
let editID = '';

// Event Listener
form.addEventListener('submit', addItem);

// Function
function addItem(e) {
    e.preventDefault();

    const value = grocery.value;
    const id = new Date().getTime().toString();

    if (value !== '' && editFlag === false) {
        console.log('Add item to the list');
        console.log('ID:', id);
        console.log('Value:', value);
    } 
    else if (value !== '' && editFlag === true) {
        console.log('Editing item');
    } 
    else {
        console.log('Empty value');
    }
}

function addItem(e) {
    e.preventDefault();

    const value = grocery.value;

    if (value === '') {
        alert('Please enter an item');
        return;
    }

    const element = document.createElement('article');
    element.classList.add('grocery-item');

    element.innerHTML = `
        <p class="title">${value}</p>
        <div class="btn-container">
            <button type="button" class="edit-btn">
                <i class="fas fa-edit"></i>
            </button>

            <button type="button" class="delete-btn">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;

    list.appendChild(element);

    container.classList.add('show-container');

    grocery.value = '';
}

function clearItems() {
    const items = document.querySelectorAll('.grocery-item');

    if (items.length > 0) {
        items.forEach(function(item) {
            item.remove();
        });
    }

    container.classList.remove('show-container');
}