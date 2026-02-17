// Import EventEmitter
const EventEmitter = require('events');
const customEmitter = new EventEmitter();


// ---------------- USER LOGIN LISTENER ----------------
customEmitter.on('userLogin', async (username) => {
    console.log(`User "${username}" is logging in...`);

    // Simulate async credential checking
    await simulateAsyncProcess('Checking user credentials...');

    console.log(`User "${username}" successfully logged in!`);
});


// ---------------- SENSOR READING LISTENER ----------------
customEmitter.on('sensorReading', async (sensorType, value) => {
    console.log(`Received a reading from ${sensorType}: ${value}`);

    // Simulate async processing
    await simulateAsyncProcess(`Processing ${sensorType} data...`);

    if (sensorType === 'temperature' && value > 30) {
        console.log('Warning: Temperature is too high!');
    } else {
        console.log('Sensor data processed successfully.');
    }
});


// ---------------- ASYNC FUNCTION ----------------
async function simulateAsyncProcess(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(message);
            resolve();
        }, 2000); // 2 seconds delay
    });
}


// ---------------- SIMULATED EVENTS ----------------

// Simulate user login
setTimeout(() => {
    customEmitter.emit('userLogin', 'john_doe');
}, 1000);


// Simulate temperature sensor reading
setTimeout(() => {
    customEmitter.emit('sensorReading', 'temperature', 35);
}, 3000);


// Simulate humidity sensor reading
setTimeout(() => {
    customEmitter.emit('sensorReading', 'humidity', 50);
}, 5000);