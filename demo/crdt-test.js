import * as Y from 'yjs';

console.log('--- 1. Sequential 3-doc sync (A -> B -> C) ---');
const docA = new Y.Doc();
const docB = new Y.Doc();
const docC = new Y.Doc();

docA.getText('t').insert(0, 'Hello ');
const updateA = Y.encodeStateAsUpdate(docA);

Y.applyUpdate(docB, updateA);
docB.getText('t').insert(6, 'Yjs!');
const updateB = Y.encodeStateAsUpdate(docB);

Y.applyUpdate(docC, updateB);
console.log('docA:', docA.getText('t').toString());
console.log('docB:', docB.getText('t').toString());
console.log('docC:', docC.getText('t').toString());

console.log('\n--- 2. Reverse-order applyUpdate ---');
const r1 = new Y.Doc();
const r2 = new Y.Doc();
const rReceiverNormal = new Y.Doc();
const rReceiverReverse = new Y.Doc();

r1.getText('t').insert(0, 'First ');
const u1 = Y.encodeStateAsUpdate(r1);

r2.getText('t').insert(0, 'Second');
const u2 = Y.encodeStateAsUpdate(r2);

// Apply u1 then u2
Y.applyUpdate(rReceiverNormal, u1);
Y.applyUpdate(rReceiverNormal, u2);

// Apply u2 then u1
Y.applyUpdate(rReceiverReverse, u2);
Y.applyUpdate(rReceiverReverse, u1);

console.log('Normal order :', rReceiverNormal.getText('t').toString());
console.log('Reverse order:', rReceiverReverse.getText('t').toString());
console.log('Identical?   :', rReceiverNormal.getText('t').toString() === rReceiverReverse.getText('t').toString());

console.log('\n--- 3. Duplicate applyUpdate ---');
const dSource = new Y.Doc();
const dTarget = new Y.Doc();

dSource.getText('t').insert(0, 'Once');
const dupUpdate = Y.encodeStateAsUpdate(dSource);

Y.applyUpdate(dTarget, dupUpdate);
Y.applyUpdate(dTarget, dupUpdate);
Y.applyUpdate(dTarget, dupUpdate);

console.log('After applying 3 times:', dTarget.getText('t').toString());
