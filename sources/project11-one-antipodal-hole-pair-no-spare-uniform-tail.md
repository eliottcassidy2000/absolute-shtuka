# A uniform budget tail with one antipodal hole pair

Fix holes at ±1 in the fully split first-wild problem. The [29/31 antipodal census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aee675bf8bcd5d27cb0f4bd7b0c3b5e5cb10c895/sources/project11-antipodal-hole-sharp-square-root-budgets-29-31.md) gives consecutive-square minima for those two primes, considering any antipodal hole set. A separate [fixed-pair tail](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4653d3486ec71a550bb2d0f84d39879bafe367e/sources/project11-fixed-antipodal-pair-complete-no-spare-tail.md) starts at 30 packets for p=29. Here the tail exists at every p≥7 with a uniform bound, and the square phenomenon does not persist for the fixed pair.

Let ell be the [finite logarithm](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md). Place one packet at every occupied residue and add k extras, with repetition allowed. Write a=ell(−1)−1 and v(u)=(ell(u),ell(−u),u) for u outside {0,±1}. The two hole charges are respectively the first extra sum minus a and a minus the second extra sum. The top mark is the third extra sum. Hence a no-spare inventory exists at exactly k extras iff the k-fold sumset of the v(u) contains (a,a,g) for some g≠0. The packet count is p−3+k. The first two coordinates alone are insufficient.

**Uniform tail.** For p≥7 the v(u) affinely span F_p³. Indeed, if alpha ell(X)+beta ell(−X)+gamma X−delta vanishes on the occupied residues, it is divisible by
```
A(X)=(X^(p−1)−1)/(X²−1)=1+X²+...+X^(p−3)
```
with a quadratic quotient. Compare the X³ and X⁵ coefficients. They are equal on the product side and proportional to 1/3 and 1/5 on the left; thus alpha=beta, and the quotient's odd coefficient is zero. Comparing X² and X⁴ also forces alpha+beta=0. Then gamma and delta vanish. All denominators and the differences are units for p≥7. Choose a reference v_0 and three differences forming a basis. Any desired vector minus k v_0 is a combination of those differences with least coefficients between 0 and p−1. Use those numbers of the three basis vectors' source positions, filling the remaining slots with v_0. This reaches every vector at every exact k≥3(p−1). Thus **every packet budget at least 4p−6 is attainable without a spare**, for each p≥7. At p=5 only the two extras vectors from u=2,3 are available; equality of charge coordinates forces equal multiplicities mod5 and hence g=0, so the one-pair no-spare sector is empty there.

**A one-extra witness.** Through p=251, the only prime with a no-spare solution at one extra is **107**, using u=52: ell(52)=ell(−52)=ell(−1)−1=80. Thus the fixed-pair minimum there is 105 packets, or **11,235 roots**, one below 106². No zero-extra witness is possible (g=0). This is also an upper bound on the unrestricted antipodal minimum, not an exact unrestricted census.

For audit, among primes 5..251 the first no-spare extra count is one at 1 prime, two at 9, three at 36, four at 4. At p=5 it never exists and at p=11 the first is five, checked directly. Beyond this finite range no claim about the least extra count is made. A meet-in-the-middle check can keep at most two different top marks per charge pair: a compatible other half rules out only one of them. Here is the replay through four extras and the independent check at 11.

```js
function data(p){
 const mod=x=>(x%p+p)%p, inv=Array(p).fill(0), ell=Array(p).fill(0);
 for(let j=1;j<p;j++)for(let i=1;i<p;i++)if(j*i%p===1){inv[j]=i;break;}
 for(let x=1;x<p;x++){let n=1;for(let j=1;j<p;j++){n=n*x%p;ell[x]=mod(ell[x]+n*inv[j]);}}
 return {mod,ell,a:mod(ell[p-1]-1),V:Array.from({length:p-3},(_,i)=>[ell[i+2],ell[p-i-2],i+2])};
}
const hist=[0,0,0,0,0],one=[];
for(let p=5;p<=251;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0))continue;
 const {mod,a,V}=data(p),Z=[[[0,0,0]],V];
 function compact(L){
  const m=new Map();for(const [x,y,g] of L){const k=x*p+y,b=m.get(k)??[];
   if(b.length<2&&!b.includes(g)){b.push(g);m.set(k,b);}}
  return m;
 }
 const X=compact(V),Y=new Map();
 for(const [x,y,g] of V)for(const [u,v,h] of V){
  const k=mod(x+u)*p+mod(y+v),b=Y.get(k)??[],s=mod(g+h);
  if(b.length<2&&!b.includes(s)){b.push(s);Y.set(k,b);}
 }
 Z.push([...Y].flatMap(([k,L])=>L.map(g=>[Math.floor(k/p),k%p,g])));
 const C=[compact(Z[0]),X,Y];let ans=0;
 for(let k=1;k<=4;k++){const j=k>>1;
  if(Z[j].some(([x,y,g])=>C[k-j].get(mod(a-x)*p+mod(a-y))?.some(h=>mod(g+h)))){ans=k;break;}
 }
 ++hist[ans];
 if(ans===1)one.push([p,V.find(([x,y])=>x===a&&y===a)[2]]);
}
if(hist.join()!=='2,1,9,36,4'||JSON.stringify(one)!=='[[107,52]]')throw Error([hist,one]);
const p=11,{mod,a,V}=data(p);let R=new Set([0]);
for(let step=0;step<=5;step++){
 const ok=[...R].some(i=>Math.floor(i/p)===a*p+a&&i%p);
 if(ok!==(step===5))throw Error([step,ok]);
 const S=new Set();
 for(const k of R)for(const [x,y,g] of V)
  S.add((mod(Math.floor(k/(p*p))+x)*p+mod(Math.floor(k/p)%p+y))*p+mod(k%p+g));
 R=S;
}
```

The exact-k filler differs from allowing arbitrary extra packets without tracking their count. It is the same marked-inventory principle as [the finite bridge to the full-support tail](https://github.com/eliottcassidy2000/abstract-structures/blob/ec1c4f12d36d0cf35dd0c56ad95d0caeef766204/abstract-concepts/wild-packet-budget-finite-bridge-and-full-support-tail.md), but here the two holes stay fixed. This does not construct the terminal Witt witness.
