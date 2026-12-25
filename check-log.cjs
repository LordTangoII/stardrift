// Exercise the game's history loader against the local branch before publishing.
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = readFileSync(__dirname + '/index.html', 'utf8');
const source = html.slice(html.indexOf('const flightLog='), html.indexOf('function mixerPanel()'));
const history = execFileSync('git', ['log', '--format=%H%x00%as%x00%B%x00'], {
  cwd: __dirname, encoding: 'utf8'
}).trim().split('\0');
const records = [];
for (let i = 0; i + 2 < history.length; i += 3) {
  const [sha,date,message] = history.slice(i,i+3).map(s=>s.trim());
  records.push({sha,commit:{author:{date},message}});
}
const context = vm.createContext({
  document:{title:'',querySelector:()=>null},
  $:id=>{
    if(id==='buildNumber')return {};
    assert.equal(id,'conceptHistory');
    return {textContent:html.match(/<script id="conceptHistory" type="application\/json">([\s\S]*?)<\/script>/)[1]};
  },
  fetch:async url=>{
    const offset = (Number(new URL(url).searchParams.get('page'))-1)*100;
    return {ok:true,json:async()=>records.slice(offset,offset+100)};
  }
});
async function check(){
  const {log,menus} = await vm.runInContext(source+'\nsyncLog().then(()=>({log:[...flightLog,...archiveRows()],menus:logMenus}))',context);
  // Feed the full history to syncLog above. Independently verify that a
  // wording correction replaces the immediately preceding, same-title entry.
  const revised = new Set();
  for (const [i,record] of records.entries()) {
    const revision = record.commit.message.match(/^Revises-Release: ([a-f0-9]{40})$/m);
    if (!revision) continue;
    const original = records[i+1];
    assert.equal(original?.sha,revision[1]);
    assert.equal(original.commit.message.split('\n')[0],record.commit.message.split('\n')[0]);
    revised.add(original.sha);
  }
  const releases = records.filter(r=>!revised.has(r.sha));
  assert.equal(log.length,releases.length);
  log.forEach(([id,date,title,...notes],i)=>{
    const record = releases[i];
    if(id==='release'+(releases.length-i))assert.equal(record.commit.message.split('\n')[0],title);
    else assert(record.sha.startsWith(id));
    assert.equal(date,record.commit.author.date);
    assert(title && notes.length);
    for(const note of notes){
      const tags=/^(Added|Changed|Fixed|Removed) \[([^\]]+)\] \S/.exec(note);
      assert(tags && tags[2].split(',').every(tag=>menus.includes(tag.trim())),title+' — missing or invalid menu tag in '+note);
    }
    if(id.length===40||id.startsWith('release')){
      const bullets=record.commit.message.split(/\r?\n/).filter(line=>line.startsWith('- '));
      assert(bullets.length===notes.length && bullets.every((line,j)=>line==='- '+notes[j]),
        title+' — write one change per bullet starting with Added, Changed, Fixed or Removed.');
    }
  });
  console.log('Verified '+log.length+' changelog entries against git history.');
}
check().catch(error=>{console.error(error);process.exitCode=1});
