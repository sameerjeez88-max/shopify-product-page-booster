const test=require('node:test'); const assert=require('node:assert/strict');
const { stockMessage }=require('./index.js');
test('stockMessage worked example',()=>{ assert.equal(stockMessage(3),'Only 3 left'); });
