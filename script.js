let studentsData = [];
let originalData = [];
let currentData = [];

studentsData = studentDataJSON;
originalData = [...studentsData];
currentData = [...studentsData];

const studentTableBody = document.getElementById('studentTableBody');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const femaleTableBody = document.getElementById('femaleTableBody');
const maleTableBody = document.getElementById('maleTableBody');
const mainTableView = document.getElementById('mainTableView');
const genderTablesView = document.getElementById('genderTablesView');

function renderTable(data) {
    if (!studentTableBody) return;
    studentTableBody.innerHTML = '';
    if (mainTableView) mainTableView.style.display = 'block';
    if (genderTablesView) genderTablesView.style.display = 'none';
    
    data.forEach(student => {
        const row = studentTableBody.insertRow();
        row.insertCell(0).textContent = student.id;
        
        const nameCell = row.insertCell(1);
        nameCell.innerHTML = `
            <div class="name-cell">
                <img src="${student.img_src}" class="student-img" alt="${student.first_name}">
                <span>${student.first_name} ${student.last_name}</span>
            </div>
        `;
        
        row.insertCell(2).textContent = student.gender;
        row.insertCell(3).textContent = student.class;
        row.insertCell(4).textContent = student.marks;
        row.insertCell(5).innerHTML = `<span class="${student.passing ? 'passing' : 'failed'}">${student.passing ? 'Passing' : 'Failed'}</span>`;
        row.insertCell(6).textContent = student.email;
    });
}

function renderGenderTables() {
    if (!femaleTableBody || !maleTableBody) return;
    
    const females = currentData.filter(s => s.gender === 'Female');
    const males = currentData.filter(s => s.gender === 'Male');
    
    femaleTableBody.innerHTML = '';
    maleTableBody.innerHTML = '';
    
    females.forEach(student => {
        const row = femaleTableBody.insertRow();
        row.insertCell(0).textContent = student.id;
        row.insertCell(1).textContent = `${student.first_name} ${student.last_name}`;
        row.insertCell(2).textContent = student.class;
        row.insertCell(3).textContent = student.marks;
        row.insertCell(4).innerHTML = `<span class="${student.passing ? 'passing' : 'failed'}">${student.passing ? 'Passing' : 'Failed'}</span>`;
        row.insertCell(5).textContent = student.email;
    });
    
    males.forEach(student => {
        const row = maleTableBody.insertRow();
        row.insertCell(0).textContent = student.id;
        row.insertCell(1).textContent = `${student.first_name} ${student.last_name}`;
        row.insertCell(2).textContent = student.class;
        row.insertCell(3).textContent = student.marks;
        row.insertCell(4).innerHTML = `<span class="${student.passing ? 'passing' : 'failed'}">${student.passing ? 'Passing' : 'Failed'}</span>`;
        row.insertCell(5).textContent = student.email;
    });
    
    if (mainTableView) mainTableView.style.display = 'none';
    if (genderTablesView) genderTablesView.style.display = 'block';
}

function searchData() {
    const searchTerm = searchInput.value.toLowerCase();
    if (!searchTerm) {
        currentData = [...originalData];
    } else {
        currentData = originalData.filter(student => 
            student.first_name.toLowerCase().includes(searchTerm) ||
            student.last_name.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm)
        );
    }
    renderTable(currentData);
}

if (searchBtn) searchBtn.addEventListener('click', searchData);
if (searchInput) searchInput.addEventListener('keyup', searchData);

const sortAZBtn = document.getElementById('sortAZ');
const sortZABtn = document.getElementById('sortZA');
const sortMarksBtn = document.getElementById('sortMarks');
const filterPassingBtn = document.getElementById('filterPassing');
const sortClassBtn = document.getElementById('sortClass');
const sortGenderBtn = document.getElementById('sortGender');

if (sortAZBtn) {
    sortAZBtn.addEventListener('click', () => {
        currentData.sort((a, b) => {
            const nameA = `${a.first_name} ${a.last_name}`;
            const nameB = `${b.first_name} ${b.last_name}`;
            return nameA.localeCompare(nameB);
        });
        renderTable(currentData);
    });
}

if (sortZABtn) {
    sortZABtn.addEventListener('click', () => {
        currentData.sort((a, b) => {
            const nameA = `${a.first_name} ${a.last_name}`;
            const nameB = `${b.first_name} ${b.last_name}`;
            return nameB.localeCompare(nameA);
        });
        renderTable(currentData);
    });
}

if (sortMarksBtn) {
    sortMarksBtn.addEventListener('click', () => {
        currentData.sort((a, b) => a.marks - b.marks);
        renderTable(currentData);
    });
}

if (filterPassingBtn) {
    filterPassingBtn.addEventListener('click', () => {
        currentData = originalData.filter(s => s.passing === true);
        renderTable(currentData);
    });
}

if (sortClassBtn) {
    sortClassBtn.addEventListener('click', () => {
        currentData.sort((a, b) => a.class - b.class);
        renderTable(currentData);
    });
}

if (sortGenderBtn) {
    sortGenderBtn.addEventListener('click', () => {
        currentData = [...originalData];
        renderGenderTables();
    });
}

renderTable(currentData);