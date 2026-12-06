# Student Management System (EduManage)

A modern, fully responsive Student Management System website built with HTML5, CSS3, and Vanilla JavaScript, featuring dark/light mode toggle, advanced statistics, pagination, form validation, confirmation popups, and CSV export.

## Features

1. **Dark & Light Mode**: Toggle smoothly between modern dark and light themes with preference memory.
2. **Enhanced Dashboard**: Attractive statistic cards with icons and trend badges, plus a recent students overview.
3. **Student CRUD Operations**: Add, Edit, and Delete student profiles seamlessly.
4. **Student Records Table & Pagination**: Clean tabular layout with robust pagination controls.
5. **Form Validation**: Real-time and submit-time input validation for student roll numbers, names, emails, and courses.
6. **Confirmation Popup**: Secure modal prompt before deleting student records.
7. **CSV Export**: Export filtered or complete student records instantly to CSV format.
8. **Real-time Search & Course Filter**: Instantly search students by name, roll number, or email, and filter records by specific courses.
9. **Persistent Storage**: Client-side data persistence utilizing browser `localStorage`.
10. **Responsive Design**: Fluid mobile-friendly interface featuring a collapsible sidebar and optimized layout for all devices.

## Setup Instructions

1. Download or clone this repository.
2. Ensure you have the following files in the project root directory:
   - `index.html`
   - `style.css`
   - `app.js`
   - `README.md`
3. Open `index.html` directly in any modern web browser (Chrome, Firefox, Edge, Safari).
   - Alternatively, serve the project locally using a Python HTTP server:
     ```bash
     python3 -m http.server 8000
     ```
     Then open `http://localhost:8000` in your browser.

## Sample Data
The application comes pre-loaded with sample student records to immediately demonstrate search, filter, pagination, and dashboard metrics. You can easily add, modify, or delete records as needed.