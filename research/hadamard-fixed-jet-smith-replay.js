// Run with node. Exact ranks over F2 and F3; probabilities are checked as counts.
function rank(A,p){A=A.map(r=>[...r]);let r=0;for(let j=0;j<(A[0]?.length||0)&&r<A.length;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[r],A[i]]=[A[i],A[r]];for(i=r+1;i<A.length;i++){let a=A[r][j],b=A[i][j];for(let k=j;k<A[i].length;k++)A[i][k]=(a*A[i][k]-b*A[r][k]+p*p)%p;}r++;}return r;}
let seed=40173351;const rr=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);let tested=0,pass=0,tries=0,contained=0;
for(const p of [2,3])for(const h of [1,2,3])for(let rep=0;rep<25000;rep++){
const pow=x=>p**x, ri=n=>Math.floor(rr()*n),n=2+ri(2),N=2*n;
let a=Array.from({length:N},()=>ri(5)),c=Array.from({length:n},()=>ri(5));
let V=c.map(t=>a.map(s=>{const d=Math.min(h,Math.max(0,t-s));return pow(d)*ri(pow(h-d));}));
if([0,n].some(i=>rank(V.map(r=>r.slice(i,i+n).map(x=>x%p)),p)!==n))continue;
const B=c.map((t,i)=>a.map((s,j)=>t<s||t-s>=h?0:Math.floor(V[i][j]/pow(t-s))%p));
let predict=[...new Set(a)].every(s=>{
let ix=c.map((t,i)=>[t,i]).filter(([t])=>t<s+h).map(([,i])=>i);
return a.filter(t=>t<s).length+rank(ix.map(i=>B[i].filter((_,j)=>a[j]>=s)),p)>=ix.length;});
let free=[];c.forEach((t,i)=>a.forEach((s,j)=>{if(t-s>=h)free.push([i,j]);}));
if(free.length>7)continue;
let exact=false,hits=0, prob=1;const ord=c.map((x,i)=>[x,i]).sort((a,b)=>a[0]-b[0]);for(let i=0;i<n;i++){const [x]=ord[i], D=a.filter(y=>y<=x-h).length, proj=k=>ord.slice(0,k).map(([,j])=>B[j].filter((_,l)=>a[l]>x-h)),f=rank(proj(i),p),g=rank(proj(i+1),p);if(g===f){if(i-f>=D){prob=0;break}prob*=1-p**(i-f-D);}}
for(let m=0;m<p**free.length;m++){let z=m;for(const [i,j] of free){B[i][j]=z%p;z=Math.floor(z/p);}tries++;if(rank(B,p)===n){exact=true;hits++;}}
if(Math.abs(prob*p**free.length-hits)>1e-7)throw Error('density '+JSON.stringify({c,a,prob,hits}));
if(predict!==exact)throw Error(JSON.stringify({p,h,a,c,V,B,predict,exact}));
tested++;pass+=+exact;
}console.log({tested,pass,tries});
