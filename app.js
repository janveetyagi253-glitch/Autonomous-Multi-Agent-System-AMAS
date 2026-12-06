document.addEventListener('DOMContentLoaded', () => {
    // Initial sample data if localStorage is empty
    const sampleStudents = [
        { id: '1', rollNumber: 'CS101', name: 'Alice Smith', email: 'alice@example.com', course: 'Computer Science' },
        { id: '2', rollNumber: 'DS102', name: 'Bob Johnson', email: 'bob@example.com', course: 'Data Science' },
        { id: '3', rollNumber: 'BA103', name: 'Charlie Brown', email: 'charlie@example.com', course: 'Business Administration' },
        { id: '4', rollNumber: 'ME104', name: 'Diana Prince', email: 'diana@example.com', course: 'Mechanical Engineering' },
        { id: '5', rollNumber: 'GD105', name: 'Ethan Hunt', email: 'ethan@example.com', course: 'Graphic Design' },
        { id: '6', rollNumber: 'CS106', name: 'Fiona Gallagher', email: 'fiona@example.com', course: 'Computer Science' },
        { id: '7', rollNumber: 'DS107', name: 'George Clark', email: 'george@example.com', course: 'Data Science' },
        { id: '8', rollNumber: 'BA108', name: 'Hannah Abbott', email: 'hannah@example.com', course: 'Business Administration' }
    ];

    let students = JSON.parse(localStorage.getItem('edu_students')) || sampleStudents;
    let studentToDeleteId = null;
    
    // Pagination State
    let currentPage = 1;
    const rowsPerPage = 5;

    // Theme State
    const currentTheme = localStorage.getItem('edu_theme') || 'light';
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // DOM Elements
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    const sections = document.querySelectorAll('.section');
    const pageTitle = document.getElementById('pageTitle');
    const gotoStudentsBtn = document.getElementById('gotoStudentsBtn');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeToggleBtnMobile = document.getElementById('themeToggleBtnMobile');
    const themeIcon = document.getElementById('themeIcon');
    const themeIconMobile = document.getElementById('themeIconMobile');
    const themeText = document.getElementById('themeText');

    // Stats Elements
    const totalStudentsCount = document.getElementById('totalStudentsCount');
    const totalCoursesCount = document.getElementById('totalCoursesCount');
    const totalRecordsCount = document.getElementById('totalRecordsCount');

    // Tables
    const studentsTableBody = document.getElementById('studentsTableBody');
    const recentStudentsTable = document.getElementById('recentStudentsTable').querySelector('tbody');
    const noResults = document.getElementById('noResults');

    // Search & Filter & Export
    const searchInput = document.getElementById('searchInput');
    const courseFilter = document.getElementById('courseFilter');
    const exportCsvBtn = document.getElementById('exportCsvBtn');

    // Pagination Elements
    const paginationContainer = document.getElementById('paginationContainer');
    const paginationInfo = document.getElementById('paginationInfo');
    const paginationControls = document.getElementById('paginationControls');

    // Modals
    const studentModal = document.getElementById('studentModal');
    const openAddModalBtn = document.getElementById('openAddModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const studentForm = document.getElementById('studentForm');
    const modalTitle = document.getElementById('modalTitle');

    // Form Fields & Errors
    const studentIdInput = document.getElementById('studentId');
    const rollNumberInput = document.getElementById('rollNumber');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const courseSelect = document.getElementById('course');

    const rollNumberError = document.getElementById('rollNumberError');
    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const courseError = document.getElementById('courseError');

    const deleteModal = document.getElementById('deleteModal');
    const closeDeleteModalBtn = document.getElementById('closeDeleteModalBtn');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    const deleteStudentName = document.getElementById('deleteStudentName');

    // Toast Container
    const toastContainer = document.getElementById('toastContainer');

    // Update Theme UI
    function updateThemeUI() {
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.className = 'fa-solid fa-sun';
            themeIconMobile.className = 'fa-solid fa-sun';
            themeText.textContent = 'Light Mode';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeIconMobile.className = 'fa-solid fa-moon';
            themeText.textContent = 'Dark Mode';
        }
    }
    updateThemeUI();

    function toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('edu_theme', isDark ? 'dark' : 'light');
        updateThemeUI();
        showToast(`Switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'success');
    }

    themeToggleBtn.addEventListener('click', toggleTheme);
    themeToggleBtnMobile.addEventListener('click', toggleTheme);

    // Save to LocalStorage
    function saveToLocalStorage() {
        localStorage.setItem('edu_students', JSON.stringify(students));
    }

    // Toast Notification
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i> ${message}`;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Navigation Handling
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-open');
    });

    // Close sidebar on mobile when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && sidebar.classList.contains('mobile-open')) {
                sidebar.classList.remove('mobile-open');
            }
        }
    });

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            sections.forEach(sec => sec.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');

            pageTitle.textContent = item.textContent.trim();
            sidebar.classList.remove('mobile-open');

            if (targetId === 'dashboard-section') {
                updateDashboard();
            } else if (targetId === 'students-section') {
                filterAndSearchStudents();
            }
        });
    });

    gotoStudentsBtn.addEventListener('click', () => {
        document.querySelector('[data-target="students-section"]').click();
    });

    // Get Filtered Data Helper
    function getFilteredStudents() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedCourse = courseFilter.value;

        return students.filter(student => {
            const matchesSearch = student.name.toLowerCase().includes(searchTerm) || student.rollNumber.toLowerCase().includes(searchTerm) || student.email.toLowerCase().includes(searchTerm);
            const matchesCourse = selectedCourse === '' || student.course === selectedCourse;
            return matchesSearch && matchesCourse;
        });
    }

    // Render Functions with Pagination
    function renderStudents() {
        const filteredData = getFilteredStudents();
        studentsTableBody.innerHTML = '';
        
        if (filteredData.length === 0) {
            noResults.classList.remove('hidden');
            paginationContainer.style.display = 'none';
            return;
        } else {
            noResults.classList.add('hidden');
            paginationContainer.style.display = 'flex';
        }

        // Pagination calculations
        const totalPages = Math.ceil(filteredData.length / rowsPerPage);
        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;

        const start = (currentPage - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const paginatedData = filteredData.slice(start, end);

        paginatedData.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${escapeHtml(student.rollNumber)}</strong></td>
                <td>${escapeHtml(student.name)}</td>
                <td>${escapeHtml(student.email)}</td>
                <td><span class="badge">${escapeHtml(student.course)}</span></td>
                <td>
                    <div class="action-btns">
                        <button class="btn-icon btn-edit" onclick="editStudent('${student.id}')" title="Edit">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn-icon btn-delete" onclick="promptDelete('${student.id}')" title="Delete">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            studentsTableBody.appendChild(tr);
        });

        renderPaginationControls(filteredData.length, totalPages, start, end);
    }

    function renderPaginationControls(totalItems, totalPages, start, end) {
        const actualEnd = Math.min(end, totalItems);
        const startItem = totalItems === 0 ? 0 : start + 1;
        paginationInfo.textContent = `Showing ${startItem} to ${actualEnd} of ${totalItems} entries`;

        paginationControls.innerHTML = '';

        // Previous Button
        const prevBtn = document.createElement('button');
        prevBtn.className = `page-btn ${currentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = `<i class="fa-solid fa-chevron-left"></i>`;
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderStudents();
            }
        });
        paginationControls.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 || 
                i === totalPages || 
                (i >= currentPage - 1 && i <= currentPage + 1)
            ) {
                const pageBtn = document.createElement('button');
                pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
                pageBtn.textContent = i;
                pageBtn.addEventListener('click', () => {
                    currentPage = i;
                    renderStudents();
                });
                paginationControls.appendChild(pageBtn);
            } else if (
                i === currentPage - 2 || 
                i === currentPage + 2
            ) {
                const span = document.createElement('span');
                span.className = 'page-ellipsis';
                span.textContent = '...';
                paginationControls.appendChild(span);
            }
        }

        // Next Button
        const nextBtn = document.createElement('button');
        nextBtn.className = `page-btn ${currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}`;
        nextBtn.innerHTML = `<i class="fa-solid fa-chevron-right"></i>`;
        nextBtn.disabled = currentPage === totalPages || totalPages === 0;
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                renderStudents();
            }
        });
        paginationControls.appendChild(nextBtn);
    }

    function renderRecentStudents() {
        recentStudentsTable.innerHTML = '';
        const recent = [...students].reverse().slice(0, 5);
        
        if (recent.length === 0) {
            recentStudentsTable.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No recent records</td></tr>`;
            return;
        }

        recent.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${escapeHtml(student.rollNumber)}</strong></td>
                <td>${escapeHtml(student.name)}</td>
                <td>${escapeHtml(student.email)}</td>
                <td><span class="badge">${escapeHtml(student.course)}</span></td>
            `;
            recentStudentsTable.appendChild(tr);
        });
    }

    function updateDashboard() {
        totalStudentsCount.textContent = students.length;
        
        const uniqueCourses = new Set(students.map(s => s.course));
        totalCoursesCount.textContent = uniqueCourses.size;
        totalRecordsCount.textContent = students.length;

        renderRecentStudents();
    }

    // Filter and Search Event Handlers
    function filterAndSearchStudents() {
        currentPage = 1; // Reset to first page on search/filter
        renderStudents();
    }

    searchInput.addEventListener('input', filterAndSearchStudents);
    courseFilter.addEventListener('change', filterAndSearchStudents);

    // Export to CSV Functionality
    exportCsvBtn.addEventListener('click', () => {
        const filteredData = getFilteredStudents();
        if (filteredData.length === 0) {
            showToast('No student data available to export.', 'error');
            return;
        }

        let csvContent = 'data:text/csv;charset=utf-8,';
        csvContent += 'Roll Number,Full Name,Email,Course\r\n';

        filteredData.forEach(student => {
            const row = ["\"" + student.rollNumber + "\"", "\"" + student.name + "\"", "\"" + student.email + "\"", "\"" + student.course + "\""];
            csvContent += row.join(',') + '\r\n';
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `student_records_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showToast('Student data exported successfully to CSV!', 'success');
    });

    // Form Validation
    function validateField(input, errorElement, validationFn, errorMessage) {
        const value = input.value.trim();
        const result = validationFn(value);
        if (!result) {
            input.classList.add('is-invalid');
            errorElement.textContent = errorMessage;
            return false;
        } else {
            input.classList.remove('is-invalid');
            errorElement.textContent = '';
            return true;
        }
    }

    const isNotEmpty = val => val.length > 0;
    const isValidEmail = val => /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(val);

    rollNumberInput.addEventListener('blur', () => {
        validateField(rollNumberInput, rollNumberError, isNotEmpty, 'Roll number is required.');
    });

    fullNameInput.addEventListener('blur', () => {
        validateField(fullNameInput, fullNameError, isNotEmpty, 'Full name is required.');
    });

    emailInput.addEventListener('blur', () => {
        if (!isNotEmpty(emailInput.value)) {
            validateField(emailInput, emailError, isNotEmpty, 'Email address is required.');
        } else {
            validateField(emailInput, emailError, isValidEmail, 'Please enter a valid email address.');
        }
    });

    courseSelect.addEventListener('change', () => {
        validateField(courseSelect, courseError, isNotEmpty, 'Please select a course.');
    });

    function validateForm() {
        const isRollValid = validateField(rollNumberInput, rollNumberError, isNotEmpty, 'Roll number is required.');
        const isNameValid = validateField(fullNameInput, fullNameError, isNotEmpty, 'Full name is required.');
        
        let isEmailValid = false;
        if (!isNotEmpty(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            emailError.textContent = 'Email address is required.';
        } else if (!isValidEmail(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            emailError.textContent = 'Please enter a valid email address.';
        } else {
            emailInput.classList.remove('is-invalid');
            emailError.textContent = '';
            isEmailValid = true;
        }

        const isCourseValid = validateField(courseSelect, courseError, isNotEmpty, 'Please select a course.');

        return isRollValid && isNameValid && isEmailValid && isCourseValid;
    }

    // Modal Controls
    openAddModalBtn.addEventListener('click', () => {
        modalTitle.textContent = 'Add New Student';
        studentForm.reset();
        studentIdInput.value = '';
        
        // Clear error states
        [rollNumberInput, fullNameInput, emailInput, courseSelect].forEach(el => el.classList.remove('is-invalid'));
        [rollNumberError, fullNameError, emailError, courseError].forEach(el => el.textContent = '');

        studentModal.classList.add('open');
    });

    function closeModal() {
        studentModal.classList.remove('open');
    }

    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);

    studentModal.addEventListener('click', (e) => {
        if (e.target === studentModal) closeModal();
    });

    // Form Submit (Add / Edit)
    studentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            showToast('Please fix the errors in the form.', 'error');
            return;
        }

        const id = studentIdInput.value;
        const rollNumber = rollNumberInput.value.trim();
        const name = fullNameInput.value.trim();
        const email = emailInput.value.trim();
        const course = courseSelect.value;

        // Check roll number uniqueness if adding new or changing roll number
        const existingWithRoll = students.find(s => s.rollNumber.toLowerCase() === rollNumber.toLowerCase() && s.id !== id);
        if (existingWithRoll) {
            rollNumberInput.classList.add('is-invalid');
            rollNumberError.textContent = 'Roll number already exists.';
            showToast('Roll number must be unique.', 'error');
            return;
        }

        if (id) {
            // Edit existing
            const index = students.findIndex(s => s.id === id);
            if (index !== -1) {
                students[index] = { id, rollNumber, name, email, course };
                showToast('Student updated successfully!', 'success');
            }
        } else {
            // Add new
            const newStudent = {
                id: Date.now().toString(),
                rollNumber,
                name,
                email,
                course
            };
            students.push(newStudent);
            showToast('Student added successfully!', 'success');
        }

        saveToLocalStorage();
        renderStudents();
        updateDashboard();
        closeModal();
    });

    // Global functions for inline table actions
    window.editStudent = function(id) {
        const student = students.find(s => s.id === id);
        if (!student) return;

        modalTitle.textContent = 'Edit Student Record';
        studentIdInput.value = student.id;
        rollNumberInput.value = student.rollNumber;
        fullNameInput.value = student.name;
        emailInput.value = student.email;
        courseSelect.value = student.course;

        // Clear error states
        [rollNumberInput, fullNameInput, emailInput, courseSelect].forEach(el => el.classList.remove('is-invalid'));
        [rollNumberError, fullNameError, emailError, courseError].forEach(el => el.textContent = '');

        studentModal.classList.add('open');
    };

    window.promptDelete = function(id) {
        const student = students.find(s => s.id === id);
        if (!student) return;

        studentToDeleteId = id;
        deleteStudentName.textContent = `${student.name} (${student.rollNumber})`;
        deleteModal.classList.add('open');
    };

    function closeDeleteModal() {
        deleteModal.classList.remove('open');
        studentToDeleteId = null;
    }

    closeDeleteModalBtn.addEventListener('click', closeDeleteModal);
    cancelDeleteBtn.addEventListener('click', closeDeleteModal);
    deleteModal.addEventListener('click', (e) => {
        if (e.target === deleteModal) closeDeleteModal();
    });

    confirmDeleteBtn.addEventListener('click', () => {
        if (studentToDeleteId) {
            students = students.filter(s => s.id !== studentToDeleteId);
            saveToLocalStorage();
            renderStudents();
            updateDashboard();
            showToast('Student record deleted.', 'success');
            closeDeleteModal();
        }
    });

    // Utility to prevent XSS
    function escapeHtml(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Initial Load
    renderStudents();
    updateDashboard();
});