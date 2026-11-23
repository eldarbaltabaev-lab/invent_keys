// Отправляет push всем устройствам городка, когда руководитель создаёт задание.
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');
admin.initializeApp();

exports.pushNotice = onDocumentCreated('notices/{id}', async (event) => {
  const n = event.data.data();
  const db = admin.firestore();
  const snap = await db.collection('tokens').where('camp', '==', n.camp).get();
  const tokens = snap.docs.map(d => d.id);
  if (!tokens.length) return;
  const title = n.kind === 'inventory' ? 'Провести инвентаризацию' : 'Сообщение от руководителя';
  const body = (n.due ? 'Срок: ' + n.due + '. ' : '') + (n.text || '');
  const res = await admin.messaging().sendEachForMulticast({ tokens, notification: { title, body } });
  const dead = [];
  res.responses.forEach((r, i) => {
    const c = r.error && r.error.code;
    if (!r.success && (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token')) dead.push(tokens[i]);
  });
  await Promise.all(dead.map(t => db.collection('tokens').doc(t).delete()));
});
