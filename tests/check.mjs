// Run: node tests/check.mjs   (no dependencies, no key)
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const grab=(a,b)=>{const i=js.indexOf(a);return js.slice(i,js.indexOf(b,i))};
globalThis.window=globalThis;
eval(fs.readFileSync(new URL('../scam-data.js',import.meta.url),'utf8'));
const run=new Function(`let lang='en';${grab('const WORD=',"\n$('#chips')")}\n${grab('/* Kavach data engine','/* Claude analysis */')}\nreturn {SAMPLES,dataCheck,D};`);
const {SAMPLES,dataCheck,D}=run();
let ok=0;for(const x of SAMPLES){if(dataCheck(x.t).verdict===x.exp)ok++}console.log('samples',ok+'/'+SAMPLES.length);
let t=0;for(const x of D.templates){if(dataCheck(x.t).verdict!=='scam')t++}console.log('templates missed',t+'/'+D.templates.length);
const unseen=[
['scam','Your Paytm wallet KYC expired. Account will be suspended in 24 hours. Complete KYC now at http://paytm-kyc.online'],
['scam','Hello sir, I am calling from Customs department. Your international parcel has illegal items. Pay penalty ₹15,000 now or police case will be filed.'],
['scam','तुम्हारा बेटा पुलिस हिरासत में है। उसे छुड़ाने के लिए तुरंत ₹50,000 भेजें, किसी को मत बताना।'],
['scam','You have received ₹5,000 cashback. To receive money enter your UPI PIN in the request.'],
['scam','Earn ₹500 per task. Rate hotels on Google maps. Daily payout. Contact on Telegram now.'],
['suspicious|scam','Hey, is this Rahul? Long time! Saw your profile, I have a great business opportunity for you. Call me.'],
['safe','Hi beta, reached home safely. Will call you tonight after dinner.'],
['safe','Your Swiggy order is on the way and will reach in 20 minutes.'],
['safe','Reminder: your SBI credit card bill of ₹4,560 is due on 12 Dec. Pay via YONO app or onlinesbi.sbi. Ignore if already paid.'],
['safe','Meeting moved to 4pm today, see you at the office.'],
['safe','Your Aadhaar has been successfully updated. Download e-Aadhaar from uidai.gov.in'],
]
let u=0;for(const [e,m] of unseen){const d=dataCheck(m);const hit=e.split('|').includes(d.verdict);u+=hit;console.log(hit?'OK  ':'MISS',e.padEnd(16),d.verdict.padEnd(10),String(d.score).padStart(3),m.slice(0,60))}
console.log('unseen',u+'/'+unseen.length);

