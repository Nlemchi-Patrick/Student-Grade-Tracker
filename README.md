\# 📚 Student Grade Tracker



A lightweight, browser-based web app that lets you add students with their grades, track the class average in real time, and remove students from the list — all without a backend or any framework.



---



\## 🌐 Live Demo



> Open `index.html` directly in your browser — no server or installation needed.



---



\## ✨ Features



\- ➕ Add students with a name and grade (0–100)

\- 📋 View all students in a dynamic table

\- 🗑️ Delete any student with one click

\- 📊 Live class average that recalculates automatically

\- 🟢 Above-average students are highlighted in green

\- 💾 Data persists across page reloads using `localStorage`

\- ⚠️ Input validation with clear error messages



---



\## 🛠️ Tech Stack



| Technology | Role |

|---|---|

| HTML5 | Page structure and form |

| CSS3 | Styling, layout, and highlights |

| Vanilla JavaScript | All logic — no frameworks |



---



\## 📁 Project Structure



```

student-grade-tracker/

├── index.html       # Page skeleton — form, table, average display

├── style.css        # Visual design — layout, colours, highlights

└── script.js        # All logic — array, DOM, events, localStorage

```



---



\## 🚀 How to Run



1\. \*\*Clone the repository\*\*

&nbsp;  ```bash

&nbsp;  git clone https://github.com/YOUR-USERNAME/student-grade-tracker.git

&nbsp;  ```



2\. \*\*Navigate into the folder\*\*

&nbsp;  ```bash

&nbsp;  cd student-grade-tracker

&nbsp;  ```



3\. \*\*Open in your browser\*\*

&nbsp;  ```bash

&nbsp;  # Just double-click index.html, or run:

&nbsp;  open index.html        # macOS

&nbsp;  start index.html       # Windows

&nbsp;  xdg-open index.html    # Linux

&nbsp;  ```



No npm, no build step, no dependencies.



---



\## 🧠 How It Works



\### Data Structure

Each student is stored as a JavaScript object inside an array:



```js

// The main data store

let students = \[];



// Each student looks like this:

{ id: 1, name: "Alice", grade: 88 }

```



\### Core Functions



| Function | What it does |

|---|---|

| `renderStudents()` | Clears and redraws the entire table from the array |

| `deleteStudent(id)` | Filters out the student by ID, then re-renders |

| `calculateAverage()` | Uses `.reduce()` to sum grades, divides by count |

| `updateAverage()` | Calls `calculateAverage()` and updates the DOM |

| `saveToStorage()` | Serialises the array to `localStorage` |

| `loadFromStorage()` | Reads and parses `localStorage` on page load |



\### Event Flow



```

User clicks "Add Student"

&nbsp; └── Validate inputs

&nbsp;       ├── Invalid → show error message, stop

&nbsp;       └── Valid   → push object to students\[]

&nbsp;                       → renderStudents()

&nbsp;                       → updateAverage()

&nbsp;                       → saveToStorage()



User clicks "Delete"

&nbsp; └── deleteStudent(id)

&nbsp;       → filter students\[]

&nbsp;       → renderStudents()

&nbsp;       → updateAverage()

&nbsp;       → saveToStorage()

```



---



\## ✅ Validation Rules



| Rule | Behaviour |

|---|---|

| Name is empty | Shows error: \*"Please enter a student name"\* |

| Grade is not a number | Shows error: \*"Grade must be a number between 0 and 100"\* |

| Grade is below 0 or above 100 | Shows error: \*"Grade must be a number between 0 and 100"\* |



---



\## 🌟 Bonus Features



\- \*\*Above-average highlighting\*\* — Any student whose grade exceeds the class average gets a green row background automatically.

\- \*\*localStorage persistence\*\* — The student list survives page refreshes. Data is saved every time a student is added or removed.



---



\## 📸 Screenshot



> \*(Add a screenshot of your running app here)\*

>

> To add one: take a screenshot → drag it into your GitHub repo → replace this line with `!\[App Screenshot](screenshot.png)`



---



\## 📝 Assessment Criteria



| Criteria | Marks | Covered by |

|---|---|---|

| Data structure usage | 3 | `students\[]` array of objects in `script.js` |

| DOM manipulation | 3 | `renderStudents()`, `updateAverage()` |

| Event handling | 2 | `addBtn` click, delete button clicks |

| Input validation | 1 | Name and grade checks before pushing |

| Bonus features | 1 | localStorage + above-average highlight |

| \*\*Total\*\* | \*\*10\*\* | |



---



\## 👤 Author



\*\*Patrick Nlemchi\*\*

\- GitHub: \[@Nlemchi-Patrick](https://github.com/Nlemchi-Patrick)



---



\## 📄 License



This project was built as an academic assignment. Feel free to use it as a reference.

