// Extend the existing local records rather than replace their storage keys.
const validPractice=r=>r&&Number.isFinite(r.score)&&Number.isFinite(r.total)&&r.total>0&&r.score>=0&&r.score<=r.total&&Number.isFinite(Date.parse(r.time));
const practiceFields=r=>({score:r.score,total:r.total,time:r.time});
export function knownAttempts(record){
  if(!validPractice(record))return [];
  const attempts=Array.isArray(record.attempts)?record.attempts.filter(validPractice).map(practiceFields):[];
  if(!attempts.some(a=>a.score===record.score&&a.total===record.total&&a.time===record.time))attempts.push(practiceFields(record));
  return attempts;
}
export function recordPractice(previous,score,total,time=new Date().toISOString()){
  const next={score,total,time};
  return {...next,attempts:[...knownAttempts(previous),next]};
}
export function summarizeLearning(activityRecords,guideRecords,activities,lessons,now=new Date(),goal=3){
  const records=[...Object.entries(activityRecords||{}).filter(([id])=>Object.hasOwn(activities,id)).map(([id,r])=>({id,kind:'activity',title:activities[id].name,record:r})),...Object.entries(guideRecords||{}).filter(([id])=>lessons.some(l=>l.slug===id)).map(([id,r])=>({id,kind:'guide',title:lessons.find(l=>l.slug===id).title,record:r}))].filter(x=>validPractice(x.record)).map(x=>{
    const attempts=knownAttempts(x.record).reverse().sort((a,b)=>Date.parse(b.time)-Date.parse(a.time));
    const best=attempts.reduce((a,b)=>b.score/b.total>a.score/a.total?b:a);
    return {...x,attempts,last:attempts[0],best};
  }).sort((a,b)=>Date.parse(b.last.time)-Date.parse(a.last.time));
  const monday=new Date(now);monday.setHours(0,0,0,0);monday.setDate(now.getDate()-(now.getDay()+6)%7);
  const all=records.flatMap(r=>r.attempts);const weekly=all.filter(r=>Date.parse(r.time)>=+monday&&Date.parse(r.time)<=+now).length;
  return {records,completed:records.filter(r=>r.kind==='activity').length,guideCompleted:records.filter(r=>r.kind==='guide').length,attempts:all.length,weekly,goal,last:records[0]?.last||null};
}
