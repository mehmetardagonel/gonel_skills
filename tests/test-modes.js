const {execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert');
const H=process.argv[2],dir=fs.mkdtempSync(path.join(os.tmpdir(),'cave-')),env={...process.env,CLAUDE_CONFIG_DIR:dir,CLAUDE_CODE_ENTRYPOINT:'cli'};
let sid='aaaaaaaa-2222-4333-8444-555555555555';
const run=(f,d,...a)=>execFileSync('node',[path.join(H,f),...a],{input:JSON.stringify({session_id:sid,cwd:dir,...d}),env,encoding:'utf8'});
const start=source=>run('caveman-activate.js',{source});
const sub=()=>run('caveman-activate.js',{agent_type:'x'},'--subagent');
const say=(prompt,permission_mode='default')=>{const o=run('caveman-mode-tracker.js',{prompt,permission_mode});return o?JSON.parse(o).hookSpecificOutput.additionalContext:''};
const env_=n=>`<command-message>${n}</command-message>\n<command-name>/${n}</command-name>\n<command-args>x</command-args>`;
const saved=()=>{try{return fs.readFileSync(path.join(dir,'session-modes',sid),'utf8').trim()}catch{return null}};
const on=s=>assert(/CAVEMAN MODE ACTIVE/.test(s)&&!/PAUSED/.test(s),s), off=s=>assert(/PAUSED/.test(s)&&!/MODE ACTIVE/.test(s),s);
on(start('startup')); on(say('fix it')); assert.equal(saved(),null);
off(say('plan','plan')); on(say('go','acceptEdits')); off(say('/grill-me x')); off(say(env_('grill-me'))); on(say('ok'));
for(const wrap of [n=>'/'+n+' topic',env_]){
 for(const n of ['learning','first-principles','pair-mentor','active-recall']){off(say(wrap(n)));assert.equal(saved(),'learning');off(say('why?'));off(say('why?','plan'));
  off(start('compact'));off(start('resume'));assert.equal(sub(),'');
  const back=say(wrap('development'));on(back);assert(back.length>2000,'ruleset re-injected');assert.equal(saved(),'development');on(sub());assert(say('next').length<1500)}
 for(const n of ['unslop','verification','recall']){say('/learning');on(say(wrap(n)));assert.equal(saved(),'development')}}
say('/learning'); for(const p of ['/learningx','what does /development do?','/recaller']){off(say(p));assert.equal(saved(),'learning')}
off(say('/caveman')); on(say('/development'));
say('stop caveman'); say('/learning'); assert.equal(say('/development'),''); assert.equal(say('x'),'');
const first=sid; say('/learning'); sid='bbbbbbbb-2222-4333-8444-555555555555'; on(start('startup')); on(say('hi')); sid=first; assert.equal(saved(),'learning');
sid='../../evil'; say('/learning'); assert.deepEqual(fs.readdirSync(path.join(dir,'session-modes')),[first]);
fs.rmSync(dir,{recursive:true}); console.log('all mode checks passed');
