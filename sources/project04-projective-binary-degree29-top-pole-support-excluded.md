# Projective degree 29: the 59-pole case is impossible

The [degree-28 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d427127c9ff769c3415de9aa1a3738caa8e2b713/sources/project04-binary-projective-degree-28-excluded-log-code.md) leaves degree 29 as the first live projective case. Here the single-Frobenius branch cannot have total pole degree 59. This is not a degree-29 exclusion.

First, the [projection argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/596ca40dff4633073095afeeafab13244948d12c/sources/project04-binary-first-rungs-projection-tangent-collapse.md) applies at degree 29 also. Its threshold for a center of weight w is S+w>57. If S≥55, all centers of degree ≥3 pass and there are more than seven. If S=54, centers of degree ≥4 pass, of which there are at least nine (at most six projective places have degree ≤3). If S=53, the cheapest place histogram is forced and exactly six quintic centers pass; the argument alone does not prove they span. For the E=59 exclusion below, the joint budget forces S=59 and therefore this proviso is not needed. The stated exclusion is within the branch satisfying the logarithmic reduction.

The actual poles use 7·59 out of the total 435 projection degrees. The budget replay below leaves exactly one possible role profile for E=59: fifteen marked poles, no marked nonpole, two rational poles, and one quadratic pole. The other twelve places have the cheapest remaining distribution, two cubics, three quartics, five quintics, two sextics. To see this directly from the histogram budget, the cheapest twelve places of degree ≥3 have total degree 54 (two cubics, three quartics, six quintics, one sextic). Here their degree must be 55, the unique change being a quintic replaced by a sextic. There cannot be an unselected extra pole: selecting fifteen distinct places with exactly two rational places and the quadratic already requires degree ≥58, and the third rational place would add 8 surplus degrees, exceeding the remaining budget. Thus each label gets exactly one selected place. The multiplicities must be the above degree histogram.

Put g=59−29=30. The projection half-order surplus sums to 11. Two rational jet flags spend 4+4, the quadratic jet point spends 2, and one more unit is allowed anywhere. Name the two rational labels 1 and 2 by a change of binary basis. For each, the rational flag is its own plane (three nonzero points in the orthogonal hyperplane) and one distinguished point in that plane. The quadratic flag must be perpendicular to the eventual unique weight-two label. The free final unit may be on any nonzero projection row. The [Walsh formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d11de6a71ada700379f817a36b14d788752f7a92/sources/project04-binary-first-rungs-projection-tangent-collapse.md) now reads (m_x=1+	frac12sum_{b\cdot x=1}e_b). There are 6,210 integral assignments of those flags; none has the required named rational weights and degree histogram.

```js
function census(D,k){
const cap=[0,3,1,2,3,6,9,18,30,56,99,186,335,630,1161];
const C=15*D, Emax=Math.floor(C/7);
const best=new Map();
const states=new Map([["0,0,0,0,0",0]]);
let M=states;
for(let d=1;d<cap.length;d++){
const Z=new Map(), w=7*d+(d===1?8:d===2?4:0);
for(const [key,bill] of M){
 const [n,e,b,L,Q]=key.split(",").map(Number);
 for(let j=0;j<=Math.min(cap[d],k-n,Math.floor((5-b)/d));j++)for(let i=0;i<=Math.min(cap[d]-j,k-n-j);i++){
  const n1=n+i+j,b1=b+j*d;
  for(let a=0;a<=cap[d]-i-j;a++){
   const e1=e+d*(a+i),c=bill+w*(i+j+a)+7*d*j;
   if(c>C||e1>Emax)break;
   if(c+7*(k-n1)*(d+1)>C)continue;
   const z=[n1,e1,b1,L+(d===1?i+j:0),Q+(d===2?i+j:0)].join();
   if(!Z.has(z)||Z.get(z)>c)Z.set(z,c);
  }
 }
}
M=Z;
}
for(const [key,b] of M){const [n,e,j,L,Q]=key.split(",").map(Number);if(n===k&&e%2===D%2)best.set([e,j,L,Q].join(),b);}
return [...best].map(([k,v])=>[...k.split(",").map(Number),v]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]||y[2]-x[2]||y[3]-x[3]);
}
function census59(){
const R=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],p=x=>x.toString(2).replace(/0/g,"").length%2;
const orth=x=>R.filter(y=>!p(x&y)), flags=x=>{
 const h=orth(x),sets=new Set(),F=[];
 for(const a of h)for(const b of h)if(b>a){
  const A=[a,b,a^b].sort((x,y)=>x-y),k=A.join();if(sets.has(k))continue;sets.add(k);
  for(const c of A)F.push([A,c]);
 }
 return F;
};

let integral=0,mult=0;
const A=flags(1),B=flags(2);
for(const [U,u] of A)for(const [V,v] of B)for(const q of R)for(const t of R){
 const M=R.map(x=>{let h=p(x&q)*2+p(x&t);for(const a of U)h+=p(x&a);for(const a of V)h+=p(x&a);h+=p(x&u)+p(x&v);return 1+h/2;});
 if(M.some(x=>!Number.isInteger(x)))continue;integral++;
 if(M[0]!==1||M[1]!==1)continue;
 if(M.slice().sort((a,b)=>a-b).join()!=="1,1,2,3,3,4,4,4,5,5,5,5,5,6,6")continue;
 const i=M.indexOf(2);if(p((i+1)&q))continue;
 mult++;
}
return [integral,mult];}
if(JSON.stringify(census(29,15).filter(r=>r[0]===59))!=="[[59,0,2,1,433]]")throw Error('budget');
if(String(census59())!=="6210,0")throw Error('flags');
```
