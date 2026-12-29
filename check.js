// 퀴즈 문제 생성 자체 점검: 모든 표현 × 두 방향에서 보기 4개가 서로 다르고, 정답과 뜻이 같은 보기가 정답 하나뿐인지
const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');
const s=h.slice(h.indexOf('const U='),h.indexOf('// --- 저장 ---'));
const {ALL,makeQ,buildSession}=new Function(s+';return {ALL,makeQ,buildSession}')();
let n=0;
for(let r=0;r<20;r++)for(const w of ALL)for(const d of ['es','ko']){
  const q=makeQ(w,d);n++;
  console.assert(q.opts.length===4,'len',w.es,d);
  console.assert(new Set(q.opts).size===4,'dup',w.es,d);
  const key=d==='es'?'ko':'es';
  const valid=q.opts.filter(o=>ALL.some(x=>x[key]===o&&(d==='es'?x.ko===w.ko:x.es===w.es)||(d==='es'?false:x.es===o&&x.ko===w.ko)));
  console.assert(valid.length===1&&valid[0]===q.ans,'ambiguous',w.es,d,q.opts);
}
const ses=buildSession(ALL,'mix',20);console.assert(ses.length===20&&new Set(ses.map(q=>q.w.es)).size===20,'session');
console.log('checked',n,'questions; total expressions',ALL.length);
