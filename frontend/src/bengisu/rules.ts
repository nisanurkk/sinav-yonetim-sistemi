// Bengisu prototipindeki validate/tryMove/changed mantığının mevcut veri modeline uyarlanması.
export type Exam = {id:number;name:string;grade:number;date:string;time:string;rooms:string;locked:boolean;invigilator?:string};
type Rows = string[][];
export type Context = { exams:Exam[]; courses:Rows; enrollments:Rows; rooms:Rows; staff:Rows; staffUnavailable:Rows; roomUnavailable:Rows; period:{start:string;end:string;common:string}; rules:Record<string,{type:string;note:string}>; mode:string; settings:{start:string;end:string;gap:number;weekend:boolean} };
export const defaultSettings={start:'09:00',end:'17:00',gap:30,weekend:true};
export const mins=(s:string)=>/^\d{2}:\d{2}$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):NaN;
export const fmt=(n:number)=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
export const split=(s:string)=>[...new Set(s.split(/[,;\-]+/).map(x=>x.trim()).filter(Boolean))];
export const assignments=(s?:string)=>Object.fromEntries((s||'').split(';').map(x=>x.split(':').map(y=>y.trim())).filter(x=>x.length===2&&x[0]&&x[1]));
const overlap=(a:number,b:number,c:number,d:number)=>a<d&&c<b;
const course=(e:Exam,c:Context)=>c.courses.find(r=>r[1]===e.name&&Number(r[2])===e.grade);
export const duration=(e:Exam,c:Context)=>{const n=Number(course(e,c)?.[3]);return Number.isFinite(n)&&n>0?n:60};
const weekend=(d:string)=>[0,6].includes(new Date(d+'T12:00:00').getDay());
export function validate(e:Exam,c:Context,approval=false){
 const errors:string[]=[], warnings:string[]=[];
 const E=(x:string)=>errors.push(x), W=(x:string)=>warnings.push(x);
 const t=mins(e.time), end=t+duration(e,c), wk=weekend(e.date), rule=c.rules[e.date]?.type;
 const old=c.exams.find(x=>x.id===e.id);
 if(old?.locked&&e.locked&&(old.date!==e.date||old.time!==e.time)) E('Kilitli sınavın gün ve saati değiştirilemez. Önce kilidi kaldırın.');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.date<c.period.start||e.date>c.period.end) E('Sınav aktif dönem dışında.');
 if(['ÖSYM','Resmî tatil','Komisyon kapalı'].includes(rule||'')) E('Kapalı gün: '+rule);
 if(e.date===c.period.common&&e.grade===1) E('Ortak zorunlu ders günü 1. sınıfa kapalı.');
 if(rule==='Açık öğretim') W('Açık öğretim sınavı: son tercih.');
 if(wk) {if(!c.settings.weekend) E('Hafta sonu kullanımı kapalı.'); else W('Hafta sonu sınavı: son tercih.');}
 if(!Number.isFinite(t)||t<mins(c.settings.start)||end>mins(c.settings.end)) E('Sınav günlük saat aralığı dışında.');
 if(!wk&&overlap(t,end,720,780)) E('Sınav öğle arasıyla çakışıyor.');
 const rooms=split(e.rooms), map=assignments(e.invigilator), people=rooms.map(r=>map[r]).filter(Boolean);
 const records=rooms.map(r=>c.rooms.find(x=>x[0]===r));
 if(!rooms.length||records.some(r=>!r||r[4]!=='Aktif')) E('Bilinmeyen, pasif veya eksik salon.');
 if(people.length!==rooms.length) (approval?E:W)('Her salon için bir gözetmen atanmalı.');
 if(new Set(people).size!==people.length) E('Aynı gözetmen birden fazla salonda görevli.');
 for(const n of people){if(!c.staff.some(r=>r[0]===n&&r[4]==='Aktif')) E(n+': gözetmen pasif veya bilinmiyor.');if(n===course(e,c)?.[6]) W(n+': kendi dersinde görevli.');}
 const count=Number(course(e,c)?.[4]);
 if(Number.isFinite(count)&&records.every(Boolean)&&rooms.length){const normal=records.reduce((a,r)=>a+Number(r![2]),0), max=records.reduce((a,r)=>a+Number(r![3]),0);if(count>max) E(`Salon kapasitesi yetersiz (${count}/${max}).`);else if(count>normal) W(`Maksimum kapasite kullanımı gerekebilir (${count}/${normal} normal).`);}
 const checkUnavailable=(rows:Rows, names:string[], label:string)=>{for(const r of rows)if(names.includes(r[0])&&r[1]===e.date&&overlap(t,end,mins(r[2]),mins(r[3]))) E(`${r[0]}: ${label} müsait değil.`)};
 checkUnavailable(c.staffUnavailable,people,'gözetmen');checkUnavailable(c.roomUnavailable,rooms,'salon');
 const others=c.exams.filter(x=>x.id!==e.id&&x.date===e.date);
 const limit=c.mode==='SIKI'?2:1;
 if(others.filter(x=>x.grade===e.grade).length>=limit) E(`${e.grade}. sınıf için günlük sınır (${limit}) aşılıyor.`);
 const code=course(e,c)?.[0], students=new Set(c.enrollments.filter(r=>r[1]===code).map(r=>r[0]));
 for(const o of others){const ot=mins(o.time), oe=ot+duration(o,c), otherCode=course(o,c)?.[0];
  const common=c.enrollments.some(r=>r[1]===otherCode&&students.has(r[0]));
  const sameGrade=e.grade===o.grade&&!(course(e,c)?.[7]==='Seçmeli'&&course(o,c)?.[7]==='Seçmeli');
  if(overlap(t,end,ot,oe)){
   if(common||sameGrade) E(`${o.name}: ${common?'ortak öğrenci':'sınıf düzeyi'} çakışması.`);
   if(Object.values(assignments(o.invigilator)).some(n=>people.includes(n))) E(`${o.name}: gözetmen çakışması.`);
  }
  if(overlap(t-c.settings.gap,end+c.settings.gap,ot,oe)&&split(o.rooms).some(r=>rooms.includes(r))) E(`${o.name}: salon çakışması (${c.settings.gap} dk ara dahil).`);
 }
 return {errors:[...new Set(errors)],warnings:[...new Set(warnings)]};
}
export function allIssues(c:Context,approval=false){if(approval&&!c.exams.length)return [{exam:'Program',message:'Programda sınav yok.',error:true}];return c.exams.flatMap(e=>{const r=validate(e,c,approval);return [...r.errors.map(message=>({exam:e.name,message,error:true})),...r.warnings.map(message=>({exam:e.name,message,error:false}))]});}
export type Version={number:number;at:string;reason:string;exams:Exam[]};
export type Review={version:number;rejection:string;versions:Version[]};
export const initialReview:Review={version:1,rejection:'',versions:[]};
export function read<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem('exam-demo-'+key)||'null')??fallback}catch{return fallback}}
export function write<T>(key:string,value:T){localStorage.setItem('exam-demo-'+key,JSON.stringify(value));}
export function invalidate(reason:string, previous:Exam[]){
 const status=read('status','Taslak');
 if(status==='Taslak')return;
 const r=read('bengisu-review',initialReview);
 write('bengisu-review',{version:r.version+1,rejection:'',versions:[...r.versions,{number:r.version,at:new Date().toLocaleString('tr-TR'),reason,exams:previous}]});
 write('status','Taslak');write('placed',false);
}
export function capacityError(row:string[]){const n=Number(row[2]),m=Number(row[3]);if(!Number.isInteger(n)||!Number.isInteger(m)||n<1||m<1)return 'Kapasiteler pozitif tam sayı olmalı.';if(n>m)return 'Normal kapasite maksimum kapasiteyi aşamaz.';if(row[1]==='Normal'&&[row[5],row[6]].some(x=>!/^\d+$/.test(x)||Number(x)<1||Number(x)>100))return 'Sıra sayıları 1–100 arasında tam sayı olmalı.';return '';}
export function layout(row:string[]){const fallback=row[0]==='211'?11:12;const w=Math.max(1,Math.min(100,Math.floor(Number(row[5])||fallback))),d=Math.max(1,Math.min(100,Math.floor(Number(row[6])||fallback)));const base=2*(w+d),extras=Math.max(0,Math.min(w+d,Number(row[3])-base));const sides=[w,d].map((n,s)=>Array.from({length:n},(_,i)=>{const offset=s?2*w:0;const extraIndex=Array.from({length:Math.max(w,d)},(_,j)=>[...(j<w?['0:'+j]:[]),...(j<d?['1:'+j]:[])]).flat().indexOf(s+':'+i);return [offset+i+1,extraIndex<extras?base+extraIndex+1:0,offset+n+i+1]}));return sides;}
