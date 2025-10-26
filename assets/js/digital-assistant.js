/**
 * 🤖 Digital Assistant System
 * Complete personal assistant with daily planning and appointment management
 */

class DigitalAssistant {
    constructor() {
        this.assistantName = "Ayush's Digital Assistant";
        this.currentDate = new Date();
        this.dailyPlan = [];
        this.appointments = [];
        this.contacts = [];
        this.notes = [];
        this.isInitialized = false;
        
        this.init();
    }

    async init() {
        console.log("🤖 Initializing Digital Assistant...");
        
        // Load existing data
        await this.loadStoredData();
        
        // Setup daily planner
        this.setupDailyPlanner();
        
        // Setup appointment system
        this.setupAppointmentSystem();
        
        // Setup notification system
        this.setupNotificationSystem();
        
        this.isInitialized = true;
        console.log("✅ Digital Assistant initialized successfully!");
        
        // Generate today's plan
        await this.generateDailyPlan();
    }

    async loadStoredData() {
        try {
            // Load from localStorage
            const storedPlan = localStorage.getItem('dailyPlan');
            const storedAppointments = localStorage.getItem('appointments');
            const storedContacts = localStorage.getItem('contacts');
            const storedNotes = localStorage.getItem('notes');

            if (storedPlan) this.dailyPlan = JSON.parse(storedPlan);
            if (storedAppointments) this.appointments = JSON.parse(storedAppointments);
            if (storedContacts) this.contacts = JSON.parse(storedContacts);
            if (storedNotes) this.notes = JSON.parse(storedNotes);

            console.log("📁 Loaded stored data successfully");
        } catch (error) {
            console.error("❌ Error loading stored data:", error);
        }
    }

    async saveData() {
        try {
            localStorage.setItem('dailyPlan', JSON.stringify(this.dailyPlan));
            localStorage.setItem('appointments', JSON.stringify(this.appointments));
            localStorage.setItem('contacts', JSON.stringify(this.contacts));
            localStorage.setItem('notes', JSON.stringify(this.notes));
            console.log("💾 Data saved successfully");
        } catch (error) {
            console.error("❌ Error saving data:", error);
        }
    }

    setupDailyPlanner() {
        // Create daily planner UI
        const plannerHTML = `
            <div id="dailyPlanner" class="assistant-section">
                <h3>📅 Daily Planner</h3>
                <div class="planner-header">
                    <button id="generatePlanBtn" class="btn btn-primary">Generate Today's Plan</button>
                    <button id="addTaskBtn" class="btn btn-secondary">Add Task</button>
                </div>
                <div id="dailyTasks" class="tasks-container"></div>
            </div>
        `;
        
        document.getElementById('assistantContainer').innerHTML += plannerHTML;
        
        // Event listeners
        document.getElementById('generatePlanBtn').addEventListener('click', () => this.generateDailyPlan());
        document.getElementById('addTaskBtn').addEventListener('click', () => this.showAddTaskModal());
    }

    setupAppointmentSystem() {
        // Create appointment system UI
        const appointmentHTML = `
            <div id="appointmentSystem" class="assistant-section">
                <h3>📞 Appointment Manager</h3>
                <div class="appointment-header">
                    <button id="scheduleAppointmentBtn" class="btn btn-primary">Schedule Appointment</button>
                    <button id="viewCalendarBtn" class="btn btn-secondary">View Calendar</button>
                </div>
                <div id="upcomingAppointments" class="appointments-container"></div>
            </div>
        `;
        
        document.getElementById('assistantContainer').innerHTML += appointmentHTML;
        
        // Event listeners
        document.getElementById('scheduleAppointmentBtn').addEventListener('click', () => this.showScheduleModal());
        document.getElementById('viewCalendarBtn').addEventListener('click', () => this.showCalendarView());
    }

    setupNotificationSystem() {
        // Check for notifications every minute
        setInterval(() => {
            this.checkUpcomingAppointments();
            this.checkTaskDeadlines();
        }, 60000);
    }

    async generateDailyPlan() {
        try {
            console.log("📋 Generating daily plan...");
            
            // Get current date and time
            const today = new Date();
            const dayOfWeek = today.getDay();
            const timeOfDay = today.getHours();
            
            // Generate plan based on time and day
            let plan = [];
            
            if (timeOfDay < 9) {
                // Morning plan
                plan = [
                    { time: "09:00", task: "Check emails and messages", priority: "high", completed: false },
                    { time: "09:30", task: "Review daily goals", priority: "high", completed: false },
                    { time: "10:00", task: "Work on priority projects", priority: "high", completed: false },
                    { time: "12:00", task: "Lunch break", priority: "medium", completed: false },
                    { time: "13:00", task: "Afternoon work session", priority: "high", completed: false },
                    { time: "15:00", task: "Check appointments", priority: "medium", completed: false },
                    { time: "16:00", task: "Wrap up tasks", priority: "medium", completed: false },
                    { time: "17:00", task: "Plan tomorrow", priority: "low", completed: false }
                ];
            } else if (timeOfDay < 17) {
                // Afternoon plan
                plan = [
                    { time: "Now", task: "Continue current work", priority: "high", completed: false },
                    { time: "15:00", task: "Check appointments", priority: "medium", completed: false },
                    { time: "16:00", task: "Wrap up tasks", priority: "medium", completed: false },
                    { time: "17:00", task: "Plan tomorrow", priority: "low", completed: false }
                ];
            } else {
                // Evening plan
                plan = [
                    { time: "Now", task: "Review today's progress", priority: "high", completed: false },
                    { time: "Tomorrow 09:00", task: "Check emails and messages", priority: "high", completed: false },
                    { time: "Tomorrow 09:30", task: "Review daily goals", priority: "high", completed: false }
                ];
            }
            
            this.dailyPlan = plan;
            await this.saveData();
            this.displayDailyPlan();
            
            console.log("✅ Daily plan generated successfully");
        } catch (error) {
            console.error("❌ Error generating daily plan:", error);
        }
    }

    displayDailyPlan() {
        const container = document.getElementById('dailyTasks');
        if (!container) return;
        
        let html = '<div class="daily-tasks">';
        
        this.dailyPlan.forEach((task, index) => {
            const priorityClass = task.priority === 'high' ? 'priority-high' : 
                                task.priority === 'medium' ? 'priority-medium' : 'priority-low';
            
            html += `
                <div class="task-item ${priorityClass}" data-index="${index}">
                    <div class="task-time">${task.time}</div>
                    <div class="task-content">
                        <span class="task-text">${task.task}</span>
                        <span class="task-priority">${task.priority}</span>
                    </div>
                    <div class="task-actions">
                        <button class="btn btn-sm btn-success" onclick="digitalAssistant.completeTask(${index})">
                            ✓
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="digitalAssistant.editTask(${index})">
                            ✏️
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="digitalAssistant.deleteTask(${index})">
                            🗑️
                        </button>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        container.innerHTML = html;
    }

    completeTask(index) {
        if (index >= 0 && index < this.dailyPlan.length) {
            this.dailyPlan[index].completed = true;
            this.dailyPlan[index].completedAt = new Date().toISOString();
            this.saveData();
            this.displayDailyPlan();
            
            // Show completion notification
            this.showNotification(`✅ Task completed: ${this.dailyPlan[index].task}`);
        }
    }

    editTask(index) {
        if (index >= 0 && index < this.dailyPlan.length) {
            const newTask = prompt("Edit task:", this.dailyPlan[index].task);
            if (newTask && newTask.trim()) {
                this.dailyPlan[index].task = newTask.trim();
                this.saveData();
                this.displayDailyPlan();
            }
        }
    }

    deleteTask(index) {
        if (index >= 0 && index < this.dailyPlan.length) {
            if (confirm("Are you sure you want to delete this task?")) {
                this.dailyPlan.splice(index, 1);
                this.saveData();
                this.displayDailyPlan();
            }
        }
    }

    showAddTaskModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h3>Add New Task</h3>
                <form id="addTaskForm">
                    <div class="form-group">
                        <label>Time:</label>
                        <input type="time" id="taskTime" required>
                    </div>
                    <div class="form-group">
                        <label>Task:</label>
                        <textarea id="taskText" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Priority:</label>
                        <select id="taskPriority">
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Task</button>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Event listeners
        modal.querySelector('.close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('#addTaskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const time = document.getElementById('taskTime').value;
            const task = document.getElementById('taskText').value;
            const priority = document.getElementById('taskPriority').value;
            
            this.addTask(time, task, priority);
            document.body.removeChild(modal);
        });
    }

    addTask(time, task, priority) {
        const newTask = {
            time: time,
            task: task,
            priority: priority,
            completed: false
        };
        
        this.dailyPlan.push(newTask);
        this.dailyPlan.sort((a, b) => a.time.localeCompare(b.time));
        this.saveData();
        this.displayDailyPlan();
        
        this.showNotification(`✅ Task added: ${task}`);
    }

    showScheduleModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h3>Schedule Appointment</h3>
                <form id="scheduleForm">
                    <div class="form-group">
                        <label>Date:</label>
                        <input type="date" id="appointmentDate" required>
                    </div>
                    <div class="form-group">
                        <label>Time:</label>
                        <input type="time" id="appointmentTime" required>
                    </div>
                    <div class="form-group">
                        <label>Title:</label>
                        <input type="text" id="appointmentTitle" required>
                    </div>
                    <div class="form-group">
                        <label>Client Name:</label>
                        <input type="text" id="clientName" required>
                    </div>
                    <div class="form-group">
                        <label>Phone:</label>
                        <input type="tel" id="clientPhone">
                    </div>
                    <div class="form-group">
                        <label>Email:</label>
                        <input type="email" id="clientEmail">
                    </div>
                    <div class="form-group">
                        <label>Notes:</label>
                        <textarea id="appointmentNotes"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Schedule</button>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Set default date to today
        document.getElementById('appointmentDate').value = new Date().toISOString().split('T')[0];
        
        // Event listeners
        modal.querySelector('.close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('#scheduleForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const date = document.getElementById('appointmentDate').value;
            const time = document.getElementById('appointmentTime').value;
            const title = document.getElementById('appointmentTitle').value;
            const clientName = document.getElementById('clientName').value;
            const phone = document.getElementById('clientPhone').value;
            const email = document.getElementById('clientEmail').value;
            const notes = document.getElementById('appointmentNotes').value;
            
            this.scheduleAppointment(date, time, title, clientName, phone, email, notes);
            document.body.removeChild(modal);
        });
    }

    scheduleAppointment(date, time, title, clientName, phone, email, notes) {
        const appointment = {
            id: Date.now(),
            date: date,
            time: time,
            title: title,
            clientName: clientName,
            phone: phone,
            email: email,
            notes: notes,
            status: 'scheduled',
            createdAt: new Date().toISOString()
        };
        
        this.appointments.push(appointment);
        this.saveData();
        this.displayUpcomingAppointments();
        
        // Add to contacts if new
        this.addContact(clientName, phone, email);
        
        this.showNotification(`📅 Appointment scheduled: ${title} with ${clientName}`);
    }

    addContact(name, phone, email) {
        const existingContact = this.contacts.find(c => c.name === name);
        if (!existingContact) {
            const contact = {
                id: Date.now(),
                name: name,
                phone: phone,
                email: email,
                createdAt: new Date().toISOString()
            };
            this.contacts.push(contact);
            this.saveData();
        }
    }

    displayUpcomingAppointments() {
        const container = document.getElementById('upcomingAppointments');
        if (!container) return;
        
        const today = new Date();
        const upcoming = this.appointments
            .filter(apt => new Date(apt.date) >= today)
            .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
        
        let html = '<div class="upcoming-appointments">';
        
        if (upcoming.length === 0) {
            html += '<p class="no-appointments">No upcoming appointments</p>';
        } else {
            upcoming.forEach(appointment => {
                const appointmentDate = new Date(appointment.date);
                const isToday = appointmentDate.toDateString() === today.toDateString();
                const isTomorrow = appointmentDate.toDateString() === new Date(today.getTime() + 24 * 60 * 60 * 1000).toDateString();
                
                let dateDisplay = appointment.date;
                if (isToday) dateDisplay = "Today";
                else if (isTomorrow) dateDisplay = "Tomorrow";
                
                html += `
                    <div class="appointment-item">
                        <div class="appointment-date">${dateDisplay} at ${appointment.time}</div>
                        <div class="appointment-title">${appointment.title}</div>
                        <div class="appointment-client">${appointment.clientName}</div>
                        <div class="appointment-actions">
                            <button class="btn btn-sm btn-info" onclick="digitalAssistant.viewAppointment(${appointment.id})">
                                👁️
                            </button>
                            <button class="btn btn-sm btn-warning" onclick="digitalAssistant.editAppointment(${appointment.id})">
                                ✏️
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="digitalAssistant.cancelAppointment(${appointment.id})">
                                🗑️
                            </button>
                        </div>
                    </div>
                `;
            });
        }
        
        html += '</div>';
        container.innerHTML = html;
    }

    checkUpcomingAppointments() {
        const now = new Date();
        const upcoming = this.appointments.filter(apt => {
            const appointmentDateTime = new Date(apt.date + ' ' + apt.time);
            const timeDiff = appointmentDateTime - now;
            return timeDiff > 0 && timeDiff <= 30 * 60 * 1000; // 30 minutes before
        });
        
        upcoming.forEach(appointment => {
            this.showNotification(`⏰ Reminder: ${appointment.title} with ${appointment.clientName} in 30 minutes`);
        });
    }

    checkTaskDeadlines() {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const currentTime = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;
        
        this.dailyPlan.forEach(task => {
            if (!task.completed && task.time === currentTime) {
                this.showNotification(`⏰ Task reminder: ${task.task}`);
            }
        });
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 5000);
        
        // Also log to console
        console.log(`🔔 ${message}`);
    }

    showCalendarView() {
        // Simple calendar view implementation
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content calendar-modal">
                <span class="close">&times;</span>
                <h3>📅 Calendar View</h3>
                <div id="calendarView" class="calendar-container">
                    ${this.generateCalendarHTML()}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
    }

    generateCalendarHTML() {
        const today = new Date();
        const month = today.getMonth();
        const year = today.getFullYear();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        
        let html = '<div class="calendar-grid">';
        
        // Month header
        html += `<div class="calendar-header">${today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>`;
        
        // Days of week
        html += '<div class="calendar-days">';
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
            html += `<div class="day-header">${day}</div>`;
        });
        html += '</div>';
        
        // Calendar days
        html += '<div class="calendar-body">';
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const dayAppointments = this.appointments.filter(apt => apt.date === dateStr);
            
            html += `
                <div class="calendar-day ${day === today.getDate() ? 'today' : ''}">
                    <div class="day-number">${day}</div>
                    ${dayAppointments.length > 0 ? `<div class="day-appointments">${dayAppointments.length} apt(s)</div>` : ''}
                </div>
            `;
        }
        html += '</div>';
        html += '</div>';
        
        return html;
    }

    viewAppointment(id) {
        const appointment = this.appointments.find(apt => apt.id === id);
        if (appointment) {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <h3>📅 Appointment Details</h3>
                    <div class="appointment-details">
                        <p><strong>Title:</strong> ${appointment.title}</p>
                        <p><strong>Date:</strong> ${appointment.date}</p>
                        <p><strong>Time:</strong> ${appointment.time}</p>
                        <p><strong>Client:</strong> ${appointment.clientName}</p>
                        <p><strong>Phone:</strong> ${appointment.phone || 'N/A'}</p>
                        <p><strong>Email:</strong> ${appointment.email || 'N/A'}</p>
                        <p><strong>Notes:</strong> ${appointment.notes || 'No notes'}</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            modal.querySelector('.close').addEventListener('click', () => {
                document.body.removeChild(modal);
            });
        }
    }

    editAppointment(id) {
        const appointment = this.appointments.find(apt => apt.id === id);
        if (appointment) {
            // Similar to showScheduleModal but pre-filled
            this.showEditAppointmentModal(appointment);
        }
    }

    showEditAppointmentModal(appointment) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h3>Edit Appointment</h3>
                <form id="editForm">
                    <div class="form-group">
                        <label>Date:</label>
                        <input type="date" id="editDate" value="${appointment.date}" required>
                    </div>
                    <div class="form-group">
                        <label>Time:</label>
                        <input type="time" id="editTime" value="${appointment.time}" required>
                    </div>
                    <div class="form-group">
                        <label>Title:</label>
                        <input type="text" id="editTitle" value="${appointment.title}" required>
                    </div>
                    <div class="form-group">
                        <label>Client Name:</label>
                        <input type="text" id="editClientName" value="${appointment.clientName}" required>
                    </div>
                    <div class="form-group">
                        <label>Phone:</label>
                        <input type="tel" id="editPhone" value="${appointment.phone || ''}">
                    </div>
                    <div class="form-group">
                        <label>Email:</label>
                        <input type="email" id="editEmail" value="${appointment.email || ''}">
                    </div>
                    <div class="form-group">
                        <label>Notes:</label>
                        <textarea id="editNotes">${appointment.notes || ''}</textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Update</button>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.querySelector('#editForm').addEventListener('submit', (e) => {
            e.preventDefault();
            appointment.date = document.getElementById('editDate').value;
            appointment.time = document.getElementById('editTime').value;
            appointment.title = document.getElementById('editTitle').value;
            appointment.clientName = document.getElementById('editClientName').value;
            appointment.phone = document.getElementById('editPhone').value;
            appointment.email = document.getElementById('editEmail').value;
            appointment.notes = document.getElementById('editNotes').value;
            
            this.saveData();
            this.displayUpcomingAppointments();
            document.body.removeChild(modal);
            
            this.showNotification(`✅ Appointment updated: ${appointment.title}`);
        });
    }

    cancelAppointment(id) {
        const appointment = this.appointments.find(apt => apt.id === id);
        if (appointment && confirm(`Are you sure you want to cancel "${appointment.title}"?`)) {
            appointment.status = 'cancelled';
            this.saveData();
            this.displayUpcomingAppointments();
            this.showNotification(`❌ Appointment cancelled: ${appointment.title}`);
        }
    }

    // Public methods for external access
    getDailyPlan() {
        return this.dailyPlan;
    }

    getAppointments() {
        return this.appointments;
    }

    getContacts() {
        return this.contacts;
    }

    addNote(content, type = 'general') {
        const note = {
            id: Date.now(),
            content: content,
            type: type,
            createdAt: new Date().toISOString()
        };
        this.notes.push(note);
        this.saveData();
        return note;
    }

    getNotes(type = 'all') {
        if (type === 'all') return this.notes;
        return this.notes.filter(note => note.type === type);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create assistant container (hidden by default)
    if (!document.getElementById('assistantContainer')) {
        const container = document.createElement('div');
        container.id = 'assistantContainer';
        container.className = 'digital-assistant-container';
        container.style.display = 'none'; // Hidden by default
        container.style.position = 'fixed';
        container.style.top = '0';
        container.style.left = '0';
        container.style.width = '100%';
        container.style.height = '100%';
        container.style.zIndex = '9999';
        container.style.overflow = 'auto';
        document.body.appendChild(container);
    }
    
    // Initialize digital assistant
    window.digitalAssistant = new DigitalAssistant();
    
    // Add Digital Assistant button to dashboard
    addDigitalAssistantButton();
});

// Function to add Digital Assistant button to dashboard
function addDigitalAssistantButton() {
    // Find the dashboard section
    const dashboardSection = document.querySelector('.dashboard-section') || 
                            document.querySelector('[class*="dashboard"]') ||
                            document.querySelector('.hero-section');
    
    if (dashboardSection) {
        // Create Digital Assistant button
        const assistantButton = document.createElement('button');
        assistantButton.id = 'digitalAssistantBtn';
        assistantButton.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="font-size: 24px;">🤖</div>
                <div>
                    <div style="font-weight: bold; font-size: 16px;">Digital Assistant</div>
                    <div style="font-size: 12px; opacity: 0.8;">Daily Tasks & Appointments</div>
                </div>
            </div>
        `;
        
        // Style the button
        assistantButton.style.cssText = `
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 15px;
            padding: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
            font-family: 'Orbitron', sans-serif;
            margin: 20px auto;
            display: block;
            max-width: 300px;
            width: 100%;
            position: relative;
            overflow: hidden;
        `;
        
        // Hover effects
        assistantButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.5)';
        });
        
        assistantButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
        });
        
        // Click event to open Digital Assistant
        assistantButton.addEventListener('click', function() {
            openDigitalAssistant();
        });
        
        // Add button to dashboard
        dashboardSection.appendChild(assistantButton);
        
        console.log('✅ Digital Assistant button added to dashboard');
    }
}

// Function to open Digital Assistant
function openDigitalAssistant() {
    const container = document.getElementById('assistantContainer');
    if (container) {
        // Show the container with animation
        container.style.display = 'block';
        container.style.opacity = '0';
        container.style.transform = 'scale(0.9)';
        
        // Animate in
        setTimeout(() => {
            container.style.transition = 'all 0.3s ease';
            container.style.opacity = '1';
            container.style.transform = 'scale(1)';
        }, 10);
        
        // Add close button if not exists
        if (!document.getElementById('closeAssistantBtn')) {
            const closeBtn = document.createElement('button');
            closeBtn.id = 'closeAssistantBtn';
            closeBtn.innerHTML = '✕';
            closeBtn.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                border: none;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                font-size: 20px;
                cursor: pointer;
                z-index: 10000;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            `;
            
            closeBtn.addEventListener('mouseenter', function() {
                this.style.background = 'rgba(255, 0, 0, 0.8)';
                this.style.transform = 'scale(1.1)';
            });
            
            closeBtn.addEventListener('mouseleave', function() {
                this.style.background = 'rgba(0, 0, 0, 0.8)';
                this.style.transform = 'scale(1)';
            });
            
            closeBtn.addEventListener('click', function() {
                closeDigitalAssistant();
            });
            
            document.body.appendChild(closeBtn);
        }
        
        console.log('🚀 Digital Assistant opened');
    }
}

// Function to close Digital Assistant
function closeDigitalAssistant() {
    const container = document.getElementById('assistantContainer');
    const closeBtn = document.getElementById('closeAssistantBtn');
    
    if (container) {
        // Animate out
        container.style.transition = 'all 0.3s ease';
        container.style.opacity = '0';
        container.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            container.style.display = 'none';
        }, 300);
    }
    
    if (closeBtn) {
        closeBtn.remove();
    }
    
    console.log('❌ Digital Assistant closed');
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DigitalAssistant;
}
