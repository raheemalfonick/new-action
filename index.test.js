const test = require('node:test');
const assert = require('node:assert');

function add(a, b) {
    return a + b;
}

test('10 + 20 should equal 30', () => {
    assert.strictEqual(add(10, 20), 30);
});