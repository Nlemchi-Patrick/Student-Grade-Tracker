// ============================================================
// 1. THE DATA STRUCTURE
// This is the array that stores all student objects.
// Each object looks like: { id: 1, name: "Alice", grade: 88 }
// ============================================================
let students = [];  // starts empty
let nextId = 1;     // we'll use this to give each student a unique ID


// ============================================================
// 2. GRAB ELEMENTS FROM THE DOM
// We grab these once and reuse them throughout the script.
// ============================================================
const addBtn = document.getElementById('addBtn');
const nameInput = document.getElementById('studentName');
const gradeInput = document.getElementById('studentGrade');
const errorMsg = document.getElementById('errorMsg');

// ============================================================
// 3. EVENT HANDLER — runs when "Add Student" is clicked
// ============================================================
addBtn.addEventListener('click', function () {
  // Step A: Read the values the user typed
  const name = nameInput.value.trim();   // .trim() removes extra spaces
  const grade = Number(gradeInput.value); // convert string → number

  // Step B: Validate the inputs
  if (name === '') {
    errorMsg.textContent = '⚠️ Please enter a student name.';
    return; // stop here, don't add
  }

  if (isNaN(grade) || grade < 0 || grade > 100) {
    errorMsg.textContent = '⚠️ Grade must be a number between 0 and 100.';
    return;
  }

  // Step C: Clear any previous error message
  errorMsg.textContent = '';

  // Step D: Create a student object and push it into the array
  const newStudent = {
    id: nextId,
    name: name,
    grade: grade
  };
  students.push(newStudent);
  nextId++;

  // Step E: Clear the input fields
  nameInput.value = '';
  gradeInput.value = '';

  // Step F: Update the UI
  renderStudents();
  updateAverage();
   // 👇 ADD THIS LINE RIGHT HERE
  saveToStorage();
});


// ============================================================
// 4. RENDER STUDENTS — redraws the entire table from the array
// ============================================================
function renderStudents() {
  const tbody = document.getElementById('studentTableBody');
  
  // Calculate average for highlighting
  const avg = calculateAverage();

  // Clear existing rows first
  tbody.innerHTML = '';

  // Loop through each student in the array and create a row
  students.forEach(function (student) {
    const row = document.createElement('tr');

    // Bonus: add class if student is above average
    if (avg !== null && student.grade > avg) {
      row.classList.add('above-average');
    }

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td>
        <button class="deleteBtn" data-id="${student.id}">Delete</button>
      </td>
    `;

    tbody.appendChild(row);
  });

  // Attach delete event listeners to every delete button
  document.querySelectorAll('.deleteBtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const idToDelete = Number(btn.dataset.id); // read the student's id
      deleteStudent(idToDelete);
    });
  });
}

// ============================================================
// 5. DELETE STUDENT — removes from array, then re-renders
// ============================================================
function deleteStudent(id) {
  // .filter() keeps all students EXCEPT the one with the matching id
  students = students.filter(function (student) {
    return student.id !== id;
  });

  renderStudents();  // redraw table
  updateAverage();   // recalculate average
  // 👇 ADD THIS LINE RIGHT HERE
  saveToStorage();
}


// ============================================================
// 6. CALCULATE AVERAGE — returns a number or null if no students
// ============================================================
function calculateAverage() {
  if (students.length === 0) return null;

  const total = students.reduce(function (sum, student) {
    return sum + student.grade;
  }, 0);

  return total / students.length;
}

// ============================================================
// 7. UPDATE AVERAGE DISPLAY — updates the text on screen
// ============================================================
function updateAverage() {
  const avg = calculateAverage();
  const display = document.getElementById('averageDisplay');

  if (avg === null) {
    display.textContent = 'N/A';
  } else {
    display.textContent = avg.toFixed(2); // e.g., "74.50"
  }
}

// ============================================================
// 8. BONUS — localStorage: save and load students
// ============================================================

// Save to localStorage every time the list changes
function saveToStorage() {
  localStorage.setItem('students', JSON.stringify(students));
  localStorage.setItem('nextId', nextId);
}

// Load from localStorage when page first loads
function loadFromStorage() {
  const saved = localStorage.getItem('students');
  if (saved) {
    students = JSON.parse(saved);
    nextId = Number(localStorage.getItem('nextId')) || 1;
    renderStudents();
    updateAverage();
  }
}

// Call loadFromStorage immediately when the page opens
loadFromStorage();


