// Keeps each session's work mode in <claudeDir>/session-modes/<session_id> and
// tells the model whether caveman compression applies. Needs CAVEMAN_REINFORCE=0,
// otherwise caveman sends its own reminder next to the pause notice.
const fs = require('fs');
const os = require('os');
const path = require('path');

const LEARNING = ['learning', 'first-principles', 'pair-mentor', 'active-recall'];
const DEVELOPMENT = ['development', 'iterate', 'unslop', 'verification', 'recall'];
const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');

const readText = (file) => {
  try { return fs.readFileSync(file, 'utf8').trim(); } catch (e) { return ''; }
};

const pauseNotice = (reason) => 'CAVEMAN PAUSED (' + reason + '). This overrides any caveman rules in context:'
  + ' write normal, complete prose.';

function context(data) {
  const sid = /^[A-Za-z0-9_-]{1,128}$/.test(data.session_id) ? data.session_id : null;
  const stateFile = sid && path.join(claudeDir, 'session-modes', sid);
  const prompt = String(data.prompt || '').trim();
  const envelope = /<command-name>\s*([^<\s]+)\s*<\/command-name>/.exec(prompt);
  const typed = envelope ? envelope[1] : prompt.split(/\s+/)[0];
  const command = typed.startsWith('/') ? typed.slice(1).replace(/^gonel:/, '') : '';

  let mode = stateFile && readText(stateFile) === 'learning' ? 'learning' : 'development';
  const wanted = LEARNING.includes(command) ? 'learning' : DEVELOPMENT.includes(command) ? 'development' : null;
  if (wanted) {
    mode = wanted;
    if (stateFile) {
      fs.mkdirSync(path.dirname(stateFile), { recursive: true });
      fs.writeFileSync(stateFile, mode + '\n');
    }
  }

  if (data.hook_event_name === 'SessionStart') {
    const rules = fs.readFileSync(path.join(__dirname, 'rules.md'), 'utf8');
    return mode === 'learning' ? rules + '\n' + pauseNotice('learning mode') : rules;
  }
  if (mode === 'learning') return pauseNotice('learning mode');
  if (data.hook_event_name !== 'UserPromptSubmit') return '';
  if (data.permission_mode === 'plan') return pauseNotice('plan mode');
  if (command === 'grill-me') return pauseNotice('/grill-me');

  // Remind only while caveman itself is on, and stay quiet on the turn that changes it.
  if (/^\/(caveman|ultracave|megacave)|stop caveman|normal mode/i.test(command ? typed : prompt)) return '';
  const caveman = sid && readText(path.join(claudeDir, '.caveman-sessions', sid + '.mode'));
  if (!['caveman', 'ultracave', 'megacave'].includes(caveman)) return '';
  return 'CAVEMAN MODE ACTIVE (' + caveman + '). Keep following its rules.'
    + ' Technical terms, code, commands, paths, and errors stay exact.';
}

const data = JSON.parse(fs.readFileSync(0, 'utf8'));
const text = context(data);
if (text) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: data.hook_event_name, additionalContext: text },
  }));
}
