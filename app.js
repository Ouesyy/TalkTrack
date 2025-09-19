// Equipment Tracking System
class EquipmentTracker {
    constructor() {
        this.equipment = [];
        this.users = [];
        this.transactions = [];
        this.currentScanner = null;
        this.currentSection = 'dashboard';
        
        this.init();
    }

    init() {
        this.loadData();
        this.initEventListeners();
        this.renderDashboard();
        this.showSection('dashboard');
        this.registerServiceWorker();
    }

    // Data Management
    loadData() {
        // Load from localStorage or use default data
        const storedEquipment = localStorage.getItem('cinepro_equipment');
        const storedUsers = localStorage.getItem('cinepro_users');
        const storedTransactions = localStorage.getItem('cinepro_transactions');

        if (storedEquipment) {
            this.equipment = JSON.parse(storedEquipment);
        } else {
            this.equipment = [
                {
                    id: "EQ001",
                    name: "Sony FX6 Camera",
                    category: "Camera",
                    serial_number: "SN123456789",
                    condition: "Excellent",
                    status: "Available",
                    location: "Main Warehouse - Shelf A1",
                    checked_out_by: null,
                    checkout_date: null,
                    expected_return: null,
                    last_maintenance: "2024-11-15",
                    purchase_date: "2024-01-15",
                    value: 6500.00
                },
                {
                    id: "EQ002", 
                    name: "Canon 5D Mark IV",
                    category: "Camera",
                    serial_number: "CN987654321",
                    condition: "Good",
                    status: "Checked Out",
                    location: "Location Set B",
                    checked_out_by: "John Smith",
                    checkout_date: "2024-12-18",
                    expected_return: "2024-12-22",
                    last_maintenance: "2024-10-20",
                    purchase_date: "2023-06-10",
                    value: 3200.00
                },
                {
                    id: "EQ003",
                    name: "ARRI SkyPanel S60-C LED Light",
                    category: "Lighting",
                    serial_number: "AR456789123",
                    condition: "Excellent",
                    status: "Available",
                    location: "Main Warehouse - Shelf B2",
                    checked_out_by: null,
                    checkout_date: null,
                    expected_return: null,
                    last_maintenance: "2024-11-01",
                    purchase_date: "2024-03-20",
                    value: 2800.00
                },
                {
                    id: "EQ004",
                    name: "Sennheiser MKE 600 Microphone",
                    category: "Audio",
                    serial_number: "SE789123456",
                    condition: "Good",
                    status: "In Maintenance",
                    location: "Repair Shop",
                    checked_out_by: null,
                    checkout_date: null,
                    expected_return: null,
                    last_maintenance: "2024-12-15",
                    purchase_date: "2023-09-05",
                    value: 350.00
                },
                {
                    id: "EQ005",
                    name: "Manfrotto Carbon Fiber Tripod",
                    category: "Support",
                    serial_number: "MF321654987",
                    condition: "Excellent",
                    status: "Checked Out",
                    location: "Studio 1",
                    checked_out_by: "Maria Garcia",
                    checkout_date: "2024-12-19",
                    expected_return: "2024-12-20",
                    last_maintenance: "2024-08-15",
                    purchase_date: "2023-11-12",
                    value: 450.00
                }
            ];
        }

        if (storedUsers) {
            this.users = JSON.parse(storedUsers);
        } else {
            this.users = [
                {
                    id: "U001",
                    name: "John Smith",
                    email: "john.smith@company.com",
                    role: "Director",
                    department: "Production",
                    phone: "+1-555-0123"
                },
                {
                    id: "U002",
                    name: "Maria Garcia", 
                    email: "maria.garcia@company.com",
                    role: "Cinematographer",
                    department: "Camera",
                    phone: "+1-555-0456"
                },
                {
                    id: "U003",
                    name: "David Johnson",
                    email: "david.johnson@company.com", 
                    role: "Gaffer",
                    department: "Lighting",
                    phone: "+1-555-0789"
                },
                {
                    id: "U004",
                    name: "Sarah Wilson",
                    email: "sarah.wilson@company.com",
                    role: "Sound Engineer",
                    department: "Audio",
                    phone: "+1-555-0321"
                },
                {
                    id: "U005",
                    name: "Alex Brown",
                    email: "alex.brown@company.com",
                    role: "Equipment Manager",
                    department: "Warehouse",
                    phone: "+1-555-0654"
                }
            ];
        }

        if (storedTransactions) {
            this.transactions = JSON.parse(storedTransactions);
        } else {
            this.transactions = [
                {
                    id: "T001",
                    equipment_id: "EQ002",
                    equipment_name: "Canon 5D Mark IV",
                    user_id: "U001",
                    user_name: "John Smith",
                    action: "Check Out",
                    timestamp: "2024-12-18T09:30:00Z",
                    location: "Location Set B",
                    notes: "For outdoor shoot scene 15-20"
                },
                {
                    id: "T002",
                    equipment_id: "EQ005",
                    equipment_name: "Manfrotto Carbon Fiber Tripod",
                    user_id: "U002",
                    user_name: "Maria Garcia",
                    action: "Check Out",
                    timestamp: "2024-12-19T14:15:00Z",
                    location: "Studio 1",
                    notes: "Studio interview setup"
                },
                {
                    id: "T003",
                    equipment_id: "EQ004",
                    equipment_name: "Sennheiser MKE 600 Microphone",
                    user_id: "U005",
                    user_name: "Alex Brown",
                    action: "Maintenance",
                    timestamp: "2024-12-15T11:00:00Z",
                    location: "Repair Shop",
                    notes: "Scheduled maintenance and calibration"
                }
            ];
        }
    }

    saveData() {
        localStorage.setItem('cinepro_equipment', JSON.stringify(this.equipment));
        localStorage.setItem('cinepro_users', JSON.stringify(this.users));
        localStorage.setItem('cinepro_transactions', JSON.stringify(this.transactions));
    }

    // Event Listeners
    initEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn, .quick-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.getAttribute('data-section');
                if (section) {
                    this.showSection(section);
                }
            });
        });

        // Scanner controls
        document.getElementById('start-scanner').addEventListener('click', () => this.startScanner());
        document.getElementById('stop-scanner').addEventListener('click', () => this.stopScanner());
        document.getElementById('switch-camera').addEventListener('click', () => this.switchCamera());
        document.getElementById('upload-image').addEventListener('click', () => document.getElementById('file-input').click());
        document.getElementById('file-input').addEventListener('change', (e) => this.handleFileUpload(e));

        // Scan actions
        document.getElementById('checkout-btn').addEventListener('click', () => this.showCheckoutModal());
        document.getElementById('checkin-btn').addEventListener('click', () => this.showCheckinModal());
        document.getElementById('scan-another').addEventListener('click', () => this.resetScanner());

        // Modal controls
        document.querySelectorAll('.modal__close, [data-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = e.target.getAttribute('data-modal');
                if (modalId) {
                    this.hideModal(modalId);
                }
            });
        });

        // Checkout/Checkin confirmations
        document.getElementById('confirm-checkout').addEventListener('click', () => this.confirmCheckout());
        document.getElementById('confirm-checkin').addEventListener('click', () => this.confirmCheckin());

        // Search and filters
        document.getElementById('equipment-search').addEventListener('input', (e) => this.filterEquipment());
        document.getElementById('category-filter').addEventListener('change', (e) => this.filterEquipment());
        document.getElementById('status-filter').addEventListener('change', (e) => this.filterEquipment());
        document.getElementById('history-search').addEventListener('input', (e) => this.filterHistory());
        document.getElementById('action-filter').addEventListener('change', (e) => this.filterHistory());

        // Close modals on overlay click
        document.querySelectorAll('.modal__overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    e.target.parentElement.classList.add('hidden');
                }
            });
        });

        // Equipment card clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.equipment-card')) {
                const card = e.target.closest('.equipment-card');
                const equipmentId = card.getAttribute('data-equipment-id');
                this.showEquipmentDetails(equipmentId);
            }
        });
    }

    // Navigation
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('section--active');
        });

        // Show target section
        document.getElementById(sectionId).classList.add('section--active');

        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('btn--active');
            if (btn.getAttribute('data-section') === sectionId) {
                btn.classList.add('btn--active');
            }
        });

        this.currentSection = sectionId;

        // Render section content
        switch (sectionId) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'equipment':
                this.renderEquipment();
                break;
            case 'users':
                this.renderUsers();
                break;
            case 'history':
                this.renderHistory();
                break;
        }
    }

    // QR Scanner
    async startScanner() {
        try {
            const scannerElement = document.getElementById('scanner-viewer');
            scannerElement.innerHTML = '';
            
            this.currentScanner = new Html5Qrcode("scanner-viewer");
            
            const cameras = await Html5Qrcode.getCameras();
            if (cameras && cameras.length) {
                const cameraId = cameras[0].id;
                
                await this.currentScanner.start(
                    cameraId,
                    {
                        fps: 10,
                        qrbox: { width: 250, height: 250 },
                        aspectRatio: 1.0
                    },
                    (decodedText, decodedResult) => {
                        this.handleScanSuccess(decodedText);
                    },
                    (errorMessage) => {
                        // Ignore frequent scan errors
                    }
                );

                document.getElementById('start-scanner').style.display = 'none';
                document.getElementById('stop-scanner').style.display = 'inline-flex';
                if (cameras.length > 1) {
                    document.getElementById('switch-camera').style.display = 'inline-flex';
                }
            }
        } catch (err) {
            console.error('Scanner error:', err);
            this.showAlert('error', 'Unable to start camera. Please check permissions.');
        }
    }

    async stopScanner() {
        if (this.currentScanner) {
            try {
                await this.currentScanner.stop();
                this.currentScanner.clear();
                this.currentScanner = null;
                
                document.getElementById('scanner-viewer').innerHTML = `
                    <div class="scanner-placeholder">
                        <div class="scanner-placeholder__icon">📷</div>
                        <p>Click "Start Scanner" to begin</p>
                    </div>
                `;
                
                document.getElementById('start-scanner').style.display = 'inline-flex';
                document.getElementById('stop-scanner').style.display = 'none';
                document.getElementById('switch-camera').style.display = 'none';
            } catch (err) {
                console.error('Stop scanner error:', err);
            }
        }
    }

    async switchCamera() {
        if (this.currentScanner) {
            try {
                const cameras = await Html5Qrcode.getCameras();
                if (cameras.length > 1) {
                    await this.currentScanner.stop();
                    
                    // Use rear camera if available
                    const rearCamera = cameras.find(camera => 
                        camera.label.toLowerCase().includes('back') || 
                        camera.label.toLowerCase().includes('rear')
                    ) || cameras[1];
                    
                    await this.currentScanner.start(
                        rearCamera.id,
                        {
                            fps: 10,
                            qrbox: { width: 250, height: 250 },
                            aspectRatio: 1.0
                        },
                        (decodedText, decodedResult) => {
                            this.handleScanSuccess(decodedText);
                        },
                        (errorMessage) => {
                            // Ignore frequent scan errors
                        }
                    );
                }
            } catch (err) {
                console.error('Switch camera error:', err);
            }
        }
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            Html5Qrcode.scanFile(file, true)
                .then(decodedText => {
                    this.handleScanSuccess(decodedText);
                })
                .catch(err => {
                    console.error('File scan error:', err);
                    this.showAlert('error', 'Unable to read QR code from image.');
                });
        }
    }

    handleScanSuccess(decodedText) {
        // Stop scanner
        this.stopScanner();

        // Find equipment by ID
        const equipment = this.equipment.find(eq => eq.id === decodedText);
        
        if (equipment) {
            this.showScanResult(equipment);
        } else {
            this.showAlert('error', `Equipment with ID "${decodedText}" not found.`);
        }
    }

    showScanResult(equipment) {
        document.getElementById('scan-result').style.display = 'block';
        
        const infoElement = document.getElementById('scanned-equipment-info');
        infoElement.innerHTML = `
            <div class="equipment-info">
                <h4 class="equipment-info__title">${equipment.name}</h4>
                <div class="equipment-info__details">
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">ID:</span>
                        <span>${equipment.id}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Category:</span>
                        <span>${equipment.category}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Status:</span>
                        <span class="equipment-status equipment-status--${equipment.status.toLowerCase().replace(' ', '-')}">${equipment.status}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Location:</span>
                        <span>${equipment.location}</span>
                    </div>
                </div>
            </div>
        `;

        // Show appropriate action buttons
        const checkoutBtn = document.getElementById('checkout-btn');
        const checkinBtn = document.getElementById('checkin-btn');
        
        if (equipment.status === 'Available') {
            checkoutBtn.style.display = 'inline-flex';
            checkinBtn.style.display = 'none';
        } else if (equipment.status === 'Checked Out') {
            checkoutBtn.style.display = 'none';
            checkinBtn.style.display = 'inline-flex';
        } else {
            checkoutBtn.style.display = 'none';
            checkinBtn.style.display = 'none';
        }

        this.currentScannedEquipment = equipment;
    }

    resetScanner() {
        document.getElementById('scan-result').style.display = 'none';
        this.currentScannedEquipment = null;
    }

    // Checkout/Checkin
    showCheckoutModal() {
        const equipment = this.currentScannedEquipment;
        if (!equipment) return;

        // Populate equipment info
        document.getElementById('checkout-equipment-info').innerHTML = `
            <div class="equipment-info">
                <h4 class="equipment-info__title">${equipment.name}</h4>
                <div class="equipment-info__details">
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">ID:</span>
                        <span>${equipment.id}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Category:</span>
                        <span>${equipment.category}</span>
                    </div>
                </div>
            </div>
        `;

        // Populate users dropdown
        const userSelect = document.getElementById('checkout-user');
        userSelect.innerHTML = '<option value="">Choose a user...</option>';
        this.users.forEach(user => {
            userSelect.innerHTML += `<option value="${user.id}">${user.name} (${user.role})</option>`;
        });

        // Set default expected return date (tomorrow)
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('checkout-expected-return').value = tomorrow.toISOString().split('T')[0];

        this.showModal('checkout-modal');
    }

    showCheckinModal() {
        const equipment = this.currentScannedEquipment;
        if (!equipment) return;

        // Populate equipment info
        document.getElementById('checkin-equipment-info').innerHTML = `
            <div class="equipment-info">
                <h4 class="equipment-info__title">${equipment.name}</h4>
                <div class="equipment-info__details">
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">ID:</span>
                        <span>${equipment.id}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Checked out by:</span>
                        <span>${equipment.checked_out_by}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Checkout Date:</span>
                        <span>${new Date(equipment.checkout_date).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        `;

        // Set default location and condition
        document.getElementById('checkin-location').value = equipment.location;
        document.getElementById('checkin-condition').value = equipment.condition;

        this.showModal('checkin-modal');
    }

    confirmCheckout() {
        const equipment = this.currentScannedEquipment;
        const userId = document.getElementById('checkout-user').value;
        const location = document.getElementById('checkout-location').value;
        const expectedReturn = document.getElementById('checkout-expected-return').value;
        const notes = document.getElementById('checkout-notes').value;

        if (!userId) {
            this.showAlert('error', 'Please select a user.');
            return;
        }

        if (!location) {
            this.showAlert('error', 'Please enter a location.');
            return;
        }

        const user = this.users.find(u => u.id === userId);
        
        // Update equipment
        const equipmentIndex = this.equipment.findIndex(eq => eq.id === equipment.id);
        this.equipment[equipmentIndex] = {
            ...equipment,
            status: 'Checked Out',
            location: location,
            checked_out_by: user.name,
            checkout_date: new Date().toISOString(),
            expected_return: expectedReturn || null
        };

        // Add transaction
        const transaction = {
            id: `T${Date.now()}`,
            equipment_id: equipment.id,
            equipment_name: equipment.name,
            user_id: userId,
            user_name: user.name,
            action: 'Check Out',
            timestamp: new Date().toISOString(),
            location: location,
            notes: notes
        };
        this.transactions.unshift(transaction);

        this.saveData();
        this.hideModal('checkout-modal');
        this.resetScanner();
        this.showAlert('success', `${equipment.name} checked out to ${user.name}`);
        
        // Clear form
        document.getElementById('checkout-user').value = '';
        document.getElementById('checkout-location').value = '';
        document.getElementById('checkout-notes').value = '';
    }

    confirmCheckin() {
        const equipment = this.currentScannedEquipment;
        const location = document.getElementById('checkin-location').value;
        const condition = document.getElementById('checkin-condition').value;
        const notes = document.getElementById('checkin-notes').value;

        if (!location) {
            this.showAlert('error', 'Please enter a return location.');
            return;
        }

        const previousUser = equipment.checked_out_by;

        // Update equipment
        const equipmentIndex = this.equipment.findIndex(eq => eq.id === equipment.id);
        this.equipment[equipmentIndex] = {
            ...equipment,
            status: condition === 'Needs Repair' ? 'In Maintenance' : 'Available',
            location: location,
            condition: condition,
            checked_out_by: null,
            checkout_date: null,
            expected_return: null
        };

        // Add transaction
        const transaction = {
            id: `T${Date.now()}`,
            equipment_id: equipment.id,
            equipment_name: equipment.name,
            user_id: null,
            user_name: previousUser,
            action: 'Check In',
            timestamp: new Date().toISOString(),
            location: location,
            notes: notes
        };
        this.transactions.unshift(transaction);

        this.saveData();
        this.hideModal('checkin-modal');
        this.resetScanner();
        this.showAlert('success', `${equipment.name} checked in successfully`);
        
        // Clear form
        document.getElementById('checkin-location').value = '';
        document.getElementById('checkin-notes').value = '';
    }

    // Rendering
    renderDashboard() {
        // Update stats
        const totalEquipment = this.equipment.length;
        const availableEquipment = this.equipment.filter(eq => eq.status === 'Available').length;
        const checkedOutEquipment = this.equipment.filter(eq => eq.status === 'Checked Out').length;
        const maintenanceEquipment = this.equipment.filter(eq => eq.status === 'In Maintenance').length;

        document.getElementById('total-equipment').textContent = totalEquipment;
        document.getElementById('available-equipment').textContent = availableEquipment;
        document.getElementById('checked-out-equipment').textContent = checkedOutEquipment;
        document.getElementById('maintenance-equipment').textContent = maintenanceEquipment;

        // Recent activity
        const recentTransactions = this.transactions.slice(0, 5);
        const activityList = document.getElementById('recent-activity-list');
        
        if (recentTransactions.length === 0) {
            activityList.innerHTML = '<p class="activity-item__text">No recent activity</p>';
        } else {
            activityList.innerHTML = recentTransactions.map(transaction => `
                <div class="activity-item">
                    <span class="activity-item__text">
                        <strong>${transaction.user_name}</strong> ${transaction.action.toLowerCase()}d <strong>${transaction.equipment_name}</strong>
                    </span>
                    <span class="activity-item__time">${this.formatTimeAgo(transaction.timestamp)}</span>
                </div>
            `).join('');
        }
    }

    renderEquipment() {
        this.filterEquipment();
    }

    filterEquipment() {
        const searchTerm = document.getElementById('equipment-search').value.toLowerCase();
        const categoryFilter = document.getElementById('category-filter').value;
        const statusFilter = document.getElementById('status-filter').value;

        let filteredEquipment = this.equipment.filter(equipment => {
            const matchesSearch = equipment.name.toLowerCase().includes(searchTerm) ||
                                equipment.id.toLowerCase().includes(searchTerm) ||
                                equipment.serial_number.toLowerCase().includes(searchTerm);
            const matchesCategory = !categoryFilter || equipment.category === categoryFilter;
            const matchesStatus = !statusFilter || equipment.status === statusFilter;

            return matchesSearch && matchesCategory && matchesStatus;
        });

        const grid = document.getElementById('equipment-grid');
        grid.innerHTML = filteredEquipment.map(equipment => `
            <div class="equipment-card" data-equipment-id="${equipment.id}">
                <div class="equipment-card__header">
                    <div>
                        <h4 class="equipment-card__title">${equipment.name}</h4>
                        <div class="equipment-card__id">${equipment.id}</div>
                    </div>
                    <div class="equipment-card__category">${equipment.category}</div>
                </div>
                <div class="equipment-card__info">
                    <div class="equipment-card__info-item">
                        <span class="equipment-card__info-label">Serial:</span>
                        <span>${equipment.serial_number}</span>
                    </div>
                    <div class="equipment-card__info-item">
                        <span class="equipment-card__info-label">Condition:</span>
                        <span>${equipment.condition}</span>
                    </div>
                    <div class="equipment-card__info-item">
                        <span class="equipment-card__info-label">Location:</span>
                        <span>${equipment.location}</span>
                    </div>
                    ${equipment.checked_out_by ? `
                        <div class="equipment-card__info-item">
                            <span class="equipment-card__info-label">Checked out by:</span>
                            <span>${equipment.checked_out_by}</span>
                        </div>
                    ` : ''}
                </div>
                <div class="equipment-card__footer">
                    <span class="equipment-status equipment-status--${equipment.status.toLowerCase().replace(' ', '-')}">${equipment.status}</span>
                    <span class="equipment-card__value">$${equipment.value.toLocaleString()}</span>
                </div>
            </div>
        `).join('');
    }

    renderUsers() {
        const grid = document.getElementById('users-grid');
        grid.innerHTML = this.users.map(user => {
            const userEquipment = this.equipment.filter(eq => eq.checked_out_by === user.name);
            
            return `
                <div class="user-card">
                    <div class="user-card__header">
                        <h4 class="user-card__name">${user.name}</h4>
                        <div class="user-card__role">${user.role} - ${user.department}</div>
                    </div>
                    <div class="user-card__info">
                        <div class="equipment-card__info-item">
                            <span class="equipment-card__info-label">Email:</span>
                            <span>${user.email}</span>
                        </div>
                        <div class="equipment-card__info-item">
                            <span class="equipment-card__info-label">Phone:</span>
                            <span>${user.phone}</span>
                        </div>
                    </div>
                    <div class="user-card__equipment">
                        <div class="user-card__equipment-title">Current Equipment (${userEquipment.length})</div>
                        ${userEquipment.length > 0 ? `
                            <ul class="user-equipment-list">
                                ${userEquipment.map(eq => `
                                    <li class="user-equipment-item">${eq.name} (${eq.id})</li>
                                `).join('')}
                            </ul>
                        ` : '<p class="user-equipment-item">No equipment checked out</p>'}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderHistory() {
        this.filterHistory();
    }

    filterHistory() {
        const searchTerm = document.getElementById('history-search').value.toLowerCase();
        const actionFilter = document.getElementById('action-filter').value;

        let filteredTransactions = this.transactions.filter(transaction => {
            const matchesSearch = transaction.equipment_name.toLowerCase().includes(searchTerm) ||
                                transaction.user_name.toLowerCase().includes(searchTerm) ||
                                transaction.equipment_id.toLowerCase().includes(searchTerm);
            const matchesAction = !actionFilter || transaction.action === actionFilter;

            return matchesSearch && matchesAction;
        });

        const list = document.getElementById('history-list');
        list.innerHTML = filteredTransactions.map(transaction => `
            <div class="history-item">
                <div class="history-item__main">
                    <div class="history-item__title">${transaction.equipment_name}</div>
                    <div class="history-item__details">
                        ${transaction.user_name} • ${transaction.location}
                        ${transaction.notes ? ` • ${transaction.notes}` : ''}
                    </div>
                </div>
                <div class="history-item__meta">
                    <div class="history-item__time">${this.formatDateTime(transaction.timestamp)}</div>
                    <div class="history-item__action history-item__action--${transaction.action.toLowerCase().replace(' ', '')}">${transaction.action}</div>
                </div>
            </div>
        `).join('');
    }

    showEquipmentDetails(equipmentId) {
        const equipment = this.equipment.find(eq => eq.id === equipmentId);
        if (!equipment) return;

        const content = document.getElementById('equipment-detail-content');
        content.innerHTML = `
            <div class="equipment-info">
                <h4 class="equipment-info__title">${equipment.name}</h4>
                <div class="equipment-info__details">
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">ID:</span>
                        <span>${equipment.id}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Category:</span>
                        <span>${equipment.category}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Serial Number:</span>
                        <span>${equipment.serial_number}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Condition:</span>
                        <span>${equipment.condition}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Status:</span>
                        <span class="equipment-status equipment-status--${equipment.status.toLowerCase().replace(' ', '-')}">${equipment.status}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Location:</span>
                        <span>${equipment.location}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Value:</span>
                        <span>$${equipment.value.toLocaleString()}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Purchase Date:</span>
                        <span>${new Date(equipment.purchase_date).toLocaleDateString()}</span>
                    </div>
                    <div class="equipment-info__item">
                        <span class="equipment-info__label">Last Maintenance:</span>
                        <span>${new Date(equipment.last_maintenance).toLocaleDateString()}</span>
                    </div>
                    ${equipment.checked_out_by ? `
                        <div class="equipment-info__item">
                            <span class="equipment-info__label">Checked out by:</span>
                            <span>${equipment.checked_out_by}</span>
                        </div>
                        <div class="equipment-info__item">
                            <span class="equipment-info__label">Checkout Date:</span>
                            <span>${new Date(equipment.checkout_date).toLocaleDateString()}</span>
                        </div>
                        ${equipment.expected_return ? `
                            <div class="equipment-info__item">
                                <span class="equipment-info__label">Expected Return:</span>
                                <span>${new Date(equipment.expected_return).toLocaleDateString()}</span>
                            </div>
                        ` : ''}
                    ` : ''}
                </div>
            </div>
        `;

        this.showModal('equipment-detail-modal');
    }

    // Modal Management
    showModal(modalId) {
        document.getElementById(modalId).classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    hideModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Utilities
    formatTimeAgo(timestamp) {
        const now = new Date();
        const date = new Date(timestamp);
        const diff = now - date;
        
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        
        if (minutes < 60) {
            return `${minutes}m ago`;
        } else if (hours < 24) {
            return `${hours}h ago`;
        } else {
            return `${days}d ago`;
        }
    }

    formatDateTime(timestamp) {
        return new Date(timestamp).toLocaleString();
    }

    showAlert(type, message) {
        // Remove existing alerts
        document.querySelectorAll('.alert').forEach(alert => alert.remove());
        
        const alert = document.createElement('div');
        alert.className = `alert alert--${type}`;
        alert.textContent = message;
        
        document.body.insertBefore(alert, document.body.firstChild);
        
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }

    // PWA Service Worker
    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            const swCode = `
                const CACHE_NAME = 'cinepro-tracker-v1';
                const urlsToCache = [
                    '/',
                    '/index.html',
                    '/style.css',
                    '/app.js',
                    'https://unpkg.com/html5-qrcode/minified/html5-qrcode.min.js'
                ];

                self.addEventListener('install', function(event) {
                    event.waitUntil(
                        caches.open(CACHE_NAME)
                            .then(function(cache) {
                                return cache.addAll(urlsToCache);
                            })
                    );
                });

                self.addEventListener('fetch', function(event) {
                    event.respondWith(
                        caches.match(event.request)
                            .then(function(response) {
                                if (response) {
                                    return response;
                                }
                                return fetch(event.request);
                            }
                        )
                    );
                });
            `;

            const blob = new Blob([swCode], { type: 'application/javascript' });
            const swUrl = URL.createObjectURL(blob);

            navigator.serviceWorker.register(swUrl)
                .then(registration => {
                    console.log('ServiceWorker registration successful');
                })
                .catch(error => {
                    console.log('ServiceWorker registration failed');
                });
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new EquipmentTracker();
});