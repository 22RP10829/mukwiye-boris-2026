const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

let server;

before(async () => {
    server = spawn(process.execPath, ['server.js'], {
        env: { ...process.env, PORT: '3101' },
        stdio: 'ignore'
    });

    let ready = false;

    for (let i = 0; i < 30; i++) {
        try {
            const response = await fetch('http://127.0.0.1:3101/');
            if (response.ok) {
                ready = true;
                break;
            }
        } catch (_) {
            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }

    assert.ok(ready, 'BMI application should start successfully');
});

after(() => {
    if (server) server.kill();
});

test('Homepage loads successfully', async () => {
    const response = await fetch('http://127.0.0.1:3101/');
    assert.equal(response.status, 200);

    const html = await response.text();
    assert.match(html, /BMI-Calculator/);
});

test('BMI calculation returns the correct result', async () => {
    const response = await fetch('http://127.0.0.1:3101/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'weight=70&height=1.75'
    });

    assert.equal(response.status, 200);

    const html = await response.text();
    assert.match(html, /22\.86/);
});

test('BMI chart page loads successfully', async () => {
    const response = await fetch('http://127.0.0.1:3101/chart');
    assert.equal(response.status, 200);
});
