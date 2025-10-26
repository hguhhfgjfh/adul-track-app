// Global variables
let currentTest = null;
let testResults = [];
let sensorInterval = null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadTestHistory();
    
    // Add click listeners to navigation links
    setupNavigation();
});

// Initialize the application
function initializeApp() {
    // Navigation toggle for mobile
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Initialize sensor readings
    resetSensorReadings();
}

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1); // Remove # symbol
            showSection(sectionId);
            
            // Close mobile menu if open
            const navMenu = document.getElementById('navMenu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        });
    });
}

// Navigation functions
function showSection(sectionId) {
    console.log('Showing section:', sectionId); // Debug log
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    } else {
        console.error('Section not found:', sectionId);
        // Fallback to home
        document.getElementById('home').classList.add('active');
    }
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
    
    // Special handling for specific sections
    if (sectionId === 'results') {
        updateTestHistory();
    }
}

// Test selection
function selectTest(testType) {
    currentTest = testType;
    const testInterface = document.getElementById('testInterface');
    const testTitle = document.getElementById('testTitle');
    const instructions = document.getElementById('instructions');
    
    // Update test interface based on selection
    switch(testType) {
        case 'milk':
            testTitle.textContent = 'Milk Adulteration Test';
            instructions.textContent = 'Place 50ml milk sample in testing chamber. Ensure sensors are properly immersed. Avoid air bubbles for accurate readings.';
            break;
        case 'turmeric':
            testTitle.textContent = 'Turmeric Adulteration Test';
            instructions.textContent = 'Mix 1g turmeric powder with 10ml water. Place sample in testing chamber. Color sensor will detect lead chromate.';
            break;
        case 'salt':
            testTitle.textContent = 'Salt Adulteration Test';
            instructions.textContent = 'Dissolve 5g salt in 20ml distilled water. Place solution in testing chamber. Conductivity sensor detects chalk powder.';
            break;
        case 'sugar':
            testTitle.textContent = 'Sugar Adulteration Test';
            instructions.textContent = 'Dissolve 10g sugar in 30ml water. Place solution in testing chamber. pH sensor detects washing soda.';
            break;
    }
    
    // Show test interface
    testInterface.classList.remove('hidden');
    resetSensorReadings();
    
    // Scroll to test interface
    testInterface.scrollIntoView({ behavior: 'smooth' });
}

// Start test simulation
function startTest() {
    if (!currentTest) return;
    
    resetSensorReadings();
    
    // Clear any existing interval
    if (sensorInterval) {
        clearInterval(sensorInterval);
    }
    
    // Simulate sensor readings
    let progress = 0;
    sensorInterval = setInterval(() => {
        progress += 10;
        
        // Update sensor values based on test type
        switch(currentTest) {
            case 'milk':
                updateMilkSensors(progress);
                break;
            case 'turmeric':
                updateTurmericSensors(progress);
                break;
            case 'salt':
                updateSaltSensors(progress);
                break;
            case 'sugar':
                updateSugarSensors(progress);
                break;
        }
        
        if (progress >= 100) {
            clearInterval(sensorInterval);
            const analyzeBtn = document.querySelector('.btn-primary');
            if (analyzeBtn) {
                analyzeBtn.disabled = false;
            }
        }
    }, 300);
    
    // Disable analyze button until test completes
    const analyzeBtn = document.querySelector('.btn-primary');
    if (analyzeBtn) {
        analyzeBtn.disabled = true;
    }
}

// Reset sensor readings
function resetSensorReadings() {
    const phValue = document.getElementById('phValue');
    const conductivityValue = document.getElementById('conductivityValue');
    const colorValue = document.getElementById('colorValue');
    
    if (phValue) phValue.textContent = '--';
    if (conductivityValue) conductivityValue.textContent = '--';
    if (colorValue) colorValue.textContent = '--';
}

// Sensor simulation functions
function updateMilkSensors(progress) {
    const phValue = document.getElementById('phValue');
    const conductivityValue = document.getElementById('conductivityValue');
    const colorValue = document.getElementById('colorValue');
    
    if (progress < 30) {
        if (phValue) phValue.textContent = '6.5';
        if (conductivityValue) conductivityValue.textContent = '250 µS';
        if (colorValue) colorValue.textContent = '85';
    } else if (progress < 60) {
        if (phValue) phValue.textContent = '6.8';
        if (conductivityValue) conductivityValue.textContent = '280 µS';
        if (colorValue) colorValue.textContent = '82';
    } else if (progress < 90) {
        if (phValue) phValue.textContent = '7.1';
        if (conductivityValue) conductivityValue.textContent = '320 µS';
        if (colorValue) colorValue.textContent = '80';
    } else {
        if (phValue) phValue.textContent = '7.2';
        if (conductivityValue) conductivityValue.textContent = '350 µS';
        if (colorValue) colorValue.textContent = '78';
    }
}

function updateTurmericSensors(progress) {
    const phValue = document.getElementById('phValue');
    const conductivityValue = document.getElementById('conductivityValue');
    const colorValue = document.getElementById('colorValue');
    
    if (progress < 30) {
        if (phValue) phValue.textContent = '6.8';
        if (conductivityValue) conductivityValue.textContent = '180 µS';
        if (colorValue) colorValue.textContent = '210';
    } else if (progress < 60) {
        if (phValue) phValue.textContent = '7.0';
        if (conductivityValue) conductivityValue.textContent = '190 µS';
        if (colorValue) colorValue.textContent = '215';
    } else if (progress < 90) {
        if (phValue) phValue.textContent = '7.1';
        if (conductivityValue) conductivityValue.textContent = '200 µS';
        if (colorValue) colorValue.textContent = '220';
    } else {
        if (phValue) phValue.textContent = '7.2';
        if (conductivityValue) conductivityValue.textContent = '210 µS';
        if (colorValue) colorValue.textContent = '225';
    }
}

function updateSaltSensors(progress) {
    const phValue = document.getElementById('phValue');
    const conductivityValue = document.getElementById('conductivityValue');
    const colorValue = document.getElementById('colorValue');
    
    if (progress < 30) {
        if (phValue) phValue.textContent = '7.0';
        if (conductivityValue) conductivityValue.textContent = '4800 µS';
        if (colorValue) colorValue.textContent = '95';
    } else if (progress < 60) {
        if (phValue) phValue.textContent = '7.1';
        if (conductivityValue) conductivityValue.textContent = '4850 µS';
        if (colorValue) colorValue.textContent = '94';
    } else if (progress < 90) {
        if (phValue) phValue.textContent = '7.2';
        if (conductivityValue) conductivityValue.textContent = '4900 µS';
        if (colorValue) colorValue.textContent = '93';
    } else {
        if (phValue) phValue.textContent = '7.3';
        if (conductivityValue) conductivityValue.textContent = '4950 µS';
        if (colorValue) colorValue.textContent = '92';
    }
}

function updateSugarSensors(progress) {
    const phValue = document.getElementById('phValue');
    const conductivityValue = document.getElementById('conductivityValue');
    const colorValue = document.getElementById('colorValue');
    
    if (progress < 30) {
        if (phValue) phValue.textContent = '6.9';
        if (conductivityValue) conductivityValue.textContent = '150 µS';
        if (colorValue) colorValue.textContent = '98';
    } else if (progress < 60) {
        if (phValue) phValue.textContent = '7.0';
        if (conductivityValue) conductivityValue.textContent = '155 µS';
        if (colorValue) colorValue.textContent = '97';
    } else if (progress < 90) {
        if (phValue) phValue.textContent = '7.1';
        if (conductivityValue) conductivityValue.textContent = '160 µS';
        if (colorValue) colorValue.textContent = '96';
    } else {
        if (phValue) phValue.textContent = '7.2';
        if (conductivityValue) conductivityValue.textContent = '165 µS';
        if (colorValue) colorValue.textContent = '95';
    }
}

// Analyze results
function analyzeResults() {
    if (!currentTest) return;
    
    const resultStatus = document.getElementById('resultStatus');
    const resultDetails = document.getElementById('resultDetails');
    
    if (!resultStatus || !resultDetails) return;
    
    // Simulate analysis based on test type
    let status, message, details, icon;
    
    // Random result for demonstration (in real app, this would be based on actual sensor data)
    const isSafe = Math.random() > 0.3; // 70% chance of safe
    
    switch(currentTest) {
        case 'milk':
            if (isSafe) {
                status = 'SAFE';
                message = 'Milk sample appears to be pure';
                icon = '✅';
                details = 'pH levels and conductivity are within normal ranges. No signs of detergent, starch, or urea detected.';
            } else {
                status = 'ADULTERATED';
                message = 'Potential adulteration detected';
                icon = '⚠️';
                details = 'Abnormal conductivity readings detected. Possible presence of urea or detergent. Recommend further laboratory testing.';
            }
            break;
            
        case 'turmeric':
            if (isSafe) {
                status = 'SAFE';
                message = 'Turmeric appears authentic';
                icon = '✅';
                details = 'Color analysis shows natural pigment levels. No signs of lead chromate adulteration.';
            } else {
                status = 'ADULTERATED';
                message = 'Lead chromate suspected';
                icon = '🚫';
                details = 'Abnormal color intensity detected. Possible lead chromate adulteration. This is hazardous to health.';
            }
            break;
            
        case 'salt':
            if (isSafe) {
                status = 'SAFE';
                message = 'Salt sample is pure';
                icon = '✅';
                details = 'Conductivity readings indicate pure sodium chloride. No chalk powder detected.';
            } else {
                status = 'ADULTERATED';
                message = 'Possible chalk powder detected';
                icon = '⚠️';
                details = 'Lower than expected conductivity. Possible presence of chalk powder or other fillers.';
            }
            break;
            
        case 'sugar':
            if (isSafe) {
                status = 'SAFE';
                message = 'Sugar appears unadulterated';
                icon = '✅';
                details = 'pH levels are normal. No signs of washing soda or other chemical adulterants.';
            } else {
                status = 'ADULTERATED';
                message = 'Washing soda suspected';
                icon = '🚫';
                details = 'Abnormal pH levels detected. Possible washing soda adulteration. Avoid consumption.';
            }
            break;
    }
    
    // Update result display
    resultStatus.innerHTML = `
        <div class="status-icon">${icon}</div>
        <h3 class="${isSafe ? 'safe' : 'danger'}">${status}</h3>
        <p>${message}</p>
    `;
    
    resultDetails.innerHTML = `
        <h4>Analysis Details:</h4>
        <p>${details}</p>
        <div class="sensor-readings">
            <div class="sensor">
                <label>Final pH</label>
                <div class="sensor-value">${document.getElementById('phValue').textContent}</div>
            </div>
            <div class="sensor">
                <label>Conductivity</label>
                <div class="sensor-value">${document.getElementById('conductivityValue').textContent}</div>
            </div>
            <div class="sensor">
                <label>Color Score</label>
                <div class="sensor-value">${document.getElementById('colorValue').textContent}</div>
            </div>
        </div>
    `;
    
    // Save to test history
    const testRecord = {
        type: currentTest,
        status: status,
        message: message,
        timestamp: new Date().toLocaleString(),
        isSafe: isSafe
    };
    
    testResults.push(testRecord);
    saveTestHistory();
    updateTestHistory();
    
    // Show results section
    showSection('results');
}

// Test history management
function saveTestHistory() {
    localStorage.setItem('adulTrackTestHistory', JSON.stringify(testResults));
}

function loadTestHistory() {
    const savedHistory = localStorage.getItem('adulTrackTestHistory');
    if (savedHistory) {
        testResults = JSON.parse(savedHistory);
        updateTestHistory();
    }
}

function updateTestHistory() {
    const historyList = document.getElementById('testHistory');
    if (!historyList) return;
    
    if (testResults.length === 0) {
        historyList.innerHTML = '<p class="no-history">No test history available</p>';
        return;
    }
    
    // Show latest 5 tests
    const recentTests = testResults.slice(-5).reverse();
    
    historyList.innerHTML = recentTests.map(test => `
        <div class="history-item">
            <div>
                <strong>${test.type.charAt(0).toUpperCase() + test.type.slice(1)} Test</strong>
                <div class="test-time">${test.timestamp}</div>
            </div>
            <div class="status ${test.isSafe ? 'safe' : 'danger'}">
                ${test.status}
            </div>
        </div>
    `).join('');
}

// Report submission
function submitReport() {
    const vendorName = document.getElementById('vendorName');
    const location = document.getElementById('location');
    const product = document.getElementById('product');
    const testResult = document.getElementById('testResult');
    
    if (!vendorName || !location || !testResult) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (!vendorName.value || !location.value || !testResult.value) {
        alert('Please fill in all required fields');
        return;
    }
    
    // In a real app, this would send data to a server
    // For demo, we'll just show success message
    
    const reportStatus = document.getElementById('reportStatus');
    if (reportStatus) {
        reportStatus.classList.remove('hidden');
    }
    
    // Clear form
    vendorName.value = '';
    location.value = '';
    if (product) product.value = 'milk';
    testResult.value = '';
    
    // Scroll to status
    if (reportStatus) {
        reportStatus.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Simulate API call
    setTimeout(() => {
        alert('Report successfully submitted to FSSAI authorities. Reference ID: ADT' + Date.now());
    }, 1000);
}

// Export functions for global access
window.showSection = showSection;
window.selectTest = selectTest;
window.startTest = startTest;
window.analyzeResults = analyzeResults;
window.submitReport = submitReport;