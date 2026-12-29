// 퀴즈 문제 생성 자체 점검: 주요표현·단어 모두, 모든 항목 × 두 방향에서 보기 4개가 서로 다르고 정답과 같은 뜻(또는 같은 스페인어)인 보기가 정답 하나뿐인지
const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');
const s=h.slice(h.indexOf('const WD='),h.indexOf('// --- 저장 ---'));
const {ALL,WALL,makeQ,buildSession}=new Function(s+';return {ALL,WALL,makeQ,buildSession}')();
let n=0,bad=0;
for(const [name,L] of [['표현',ALL],['단어',WALL]])for(let r=0;r<5;r++)for(const w of L)for(const d of ['es','ko']){
  const q=makeQ(w,d);n++;
  const ok=q.opts.length===4&&new Set(q.opts).size===4&&q.opts.includes(q.ans)
    &&q.opts.filter(o=>d==='es'?o===w.ko:L.some(x=>x.es===o&&x.ko===w.ko)).length===1;
  if(!ok){bad++;if(bad<5)console.log('BAD',name,d,w.es,q.opts)}
}
for(const L of [ALL,WALL]){const ses=buildSession(L,'mix',20);if(ses.length!==20||new Set(ses.map(q=>q.w.es)).size!==20){bad++;console.log('BAD session')}}
console.log('checked',n,'questions; expressions',ALL.length,'words',WALL.length,'bad',bad);
if(bad)process.exit(1);
