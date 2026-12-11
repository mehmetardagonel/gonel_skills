// node tests/test-modes.js
const { execFileSync } = require('child_process');
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const hook = path.join(__dirname, '..', 'hooks', 'mode.js');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'modes-'));
const sid = 'aaaaaaaa-2222-4333-8444-555555555555';
const run = (data) => {
  const out = execFileSync('node', [hook], {
    input: JSON.stringify({ session_id: sid, ...data }),
    env: { ...process.env, CLAUDE_CONFIG_DIR: dir },
    encoding: 'utf8',
  });
  return out ? JSON.parse(out).hookSpecificOutput.additionalContext : '';
};
const say = (prompt, permission_mode = 'default') => run({ hook_event_name: 'UserPromptSubmit', prompt, permission_mode });
const start = () => run({ hook_event_name: 'SessionStart' });
const subagent = () => run({ hook_event_name: 'SubagentStart' });
const on = (s) => assert(/MODE ACTIVE/.test(s), s);
const off = (s) => assert(/PAUSED/.test(s), s);
const caveman = (mode) => {
  fs.mkdirSync(path.join(dir, '.caveman-sessions'), { recursive: true });
  fs.writeFileSync(path.join(dir, '.caveman-sessions', sid + '.mode'), mode);
};
const envelope = (n) => `<command-message>${n}</command-message>\n<command-name>/${n}</command-name>`;

assert.equal(say('hi'), ''); // caveman not installed: no reminder
caveman('caveman');
on(say('hi'));
off(say('plan', 'plan'));
off(say('/grill-me x'));
on(say('go', 'acceptEdits'));
assert(start().includes('Two modes') && !start().includes('PAUSED ('));
assert.equal(subagent(), '');
for (const prefix of ['', 'gonel:']) {
  for (const wrap of [(n) => '/' + prefix + n + ' topic', (n) => envelope(prefix + n)]) {
    for (const n of ['learning', 'first-principles', 'pair-mentor', 'active-recall']) {
      off(say(wrap(n)));
      off(say('why?'));
      off(start());
      off(subagent());
      on(say(wrap('development')));
    }
    for (const n of ['iterate', 'unslop', 'verification', 'recall']) {
      say('/learning');
      on(say(wrap(n)));
    }
  }
}
say('/learning');
off(say('what does /development do?'));
say('/development');
for (const p of ['stop caveman', '/caveman off', envelope('caveman')]) assert.equal(say(p), '');
caveman('off');
assert.equal(say('hi'), '');
fs.rmSync(dir, { recursive: true });
console.log('all mode checks passed');
