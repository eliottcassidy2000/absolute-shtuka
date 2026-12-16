// Node.js, no dependencies. Count actual primitive projective addresses.
const mod=(a,m)=>((a%m)+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const idx=(x,y,p,m)=>{
  if(y%p){let b=1;while(mod(b*y,m)!==1)b++;return mod(x*b,m);}
  let b=1;while(mod(b*x,m)!==1)b++;
  return m+mod(y*b,m)/p;
};
const groups=[[0,3,6],[1,4,7],[2,5,8],[9,10,11]];
function bounds(H){
 const cap=Array.from({length:36},()=>Array(12).fill(0));
 for(let y=0;y<=H;y++)for(let x=-H;x<=H;x++){
   if(!y&&x!==1||gcd(Math.abs(x),y)!==1)continue;
   const a=idx(x,y,2,4),b=idx(x,y,3,9),c=idx(x,y,5,5);
   cap[a*6+c][b]++;
 }
 const triples=cap.map(v=>groups.map(g=>g.map(j=>v[j])));
 const sum=a=>a.reduce((s,x)=>s+x,0);
 return [Math.min(...triples.flat().map(sum)),
         Math.min(...triples.map(g=>g.filter(t=>t.filter(x=>x>0).length>=2).length)),
         Math.min(...triples.flat().map(t=>sum(t)-Math.max(...t))),sum(cap.flat())];
}
const expected={29:[0,2,0,1080],30:[1,3,0,1112],59:[1,4,1,4288],60:[17,4,9,4408]};
for(const [H,exp] of Object.entries(expected)){
 const a=bounds(+H);console.log(H,a);
 if(a[0]!==exp[0] || (+H===30&&a[1]!==3) || (+H===60&&a.join()!==exp.join()))throw Error("replay mismatch");
}
