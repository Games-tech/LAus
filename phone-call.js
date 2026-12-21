// Chapter 1 phone call script with Bunty.
// ---------- story cutscene: the phone call ----------
const CALL=[
 ['BENNY','Finally, you picked up! Were you still sleeping?'],
 ['YOU','It is six in the morning, Benny. What do you want?'],
 ['BENNY','The crew has a job. A big one. The biggest we have ever tried.'],
 ['YOU','How big?'],
 ['BENNY','Big enough that you stop catching rain in buckets. For life.'],
 ['BENNY','Not on the phone. Come to Marina Dock. I will take you to the crew.'],
 ['BENNY','Get off at Marina Dock station. Come alone, and make sure nobody follows you.'],
 ['YOU','I am on my way.']];
// used instead when Bunty had to call two or more times
const angryCall=n=>[
 ['BENNY',(n===2?'TWICE! I had to call you TWICE!':n+' TIMES! I had to call you '+n+' TIMES!')+' Are you deaf?'],
 ['YOU','Relax, Benny. I was busy.'],
 ['BENNY','Busy? Doing what? Counting the leaks in your roof?'],
 ['BENNY','Shut up and listen. The crew has a job. The biggest we have ever tried.'],
 ['YOU','How big?'],
 ['BENNY','Big enough that you can buy a phone you actually answer.'],
 ['BENNY','Come to Marina Dock. I will take you to the crew.'],
 ['BENNY','Get off at Marina Dock station. Come alone. And do NOT keep me waiting again.'],
 ['YOU','Fine. I am on my way.']];
const RING_TIME=10.4,RING_GAP=5;   // seconds: four rings, then quiet before he redials
const angry=()=>call.tries>1;
const script=()=>angry()?angryCall(call.tries):CALL;
let call,lastRing=0;
