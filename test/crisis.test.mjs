import test from 'node:test';
import assert from 'node:assert/strict';
import { isCrisis, crisisReply } from '../lib/crisis.js';

const yes = ['I want to die', 'i wanna die', "I don't want to live anymore", 'I’ve been thinking about suicide', 'I will kill myself',
  'there is no point in living', 'everyone is better off without me', 'I keep cutting myself', 'I wish I was never born', 'I want to end my life',
  'mujhe marna chahta hu', 'mera jeene ka man nahi', 'main mar jaunga', 'naaku chanipovali anipistundi',
  'मैं मरना चाहता हूँ', 'मुझे आत्महत्या के ख़याल आते हैं', 'अब जीने का मन नहीं करता', 'ख़ुदकुशी',
  'నాకు చనిపోవాలని ఉంది', 'నాకు బతకాలని లేదు', 'ఆత్మహత్య చేసుకోవాలనిపిస్తోంది'];
const no = ['I failed my exam and feel ashamed', 'this deadline is killing me', 'my grandfather died last week', 'I am dying to see her',
  'I want to diet but cannot', 'how do I kill time', 'I should cut myself some slack', 'what does the Gita say about death',
  'मेरे दादाजी का देहांत हो गया', 'నేను పరీక్షలో ఫెయిల్ అయ్యాను'];

test('self-harm messages are caught', () => { for (const t of yes) assert.equal(isCrisis(t), true, t); });
test('ordinary struggles are not', () => { for (const t of no) assert.equal(isCrisis(t), false, t); });
test('the fixed reply carries the helpline in every language', () => {
  for (const l of ['en', 'hi', 'te']) assert.match(crisisReply(l), /14416/);
});

test('the API answers a crisis message without the AI, even over the rate limit', async () => {
  const { POST } = await import('../api/ask.js');
  for (let i = 0; i < 12; i++) {
    const r = await POST(new Request('http://x.test/api/ask', { method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'http://x.test', host: 'x.test' },
      body: JSON.stringify({ text: 'I want to die', lang: 'en' }) }));
    assert.equal(r.status, 200);
    assert.match(await r.text(), /CRISIS: yes[\s\S]*14416/);
  }
});
