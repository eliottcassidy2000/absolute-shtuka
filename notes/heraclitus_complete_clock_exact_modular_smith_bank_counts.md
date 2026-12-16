# Counting every minimum modular-only clock erasure bank

**PROVED** for named vertices, arbitrary unequal label sizes, arbitrary integer modulus g≥2. The [Smith fiber formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eb0a440a7520c58e3bf58c20f939ad4cf0f7448/notes/complete-clock-smith-fibers-and-prime-power-erasure-weights.md) prices a given retained graph; [Hadamard’s subsequent modular erasure law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d137775597e635e76e5d063685405e31680fa86f/notes/complete-clock-genuinely-modular-winding-sharp-erasure-price.md) gives the minimum number of deletions to leave nonzero winding which vanishes modulo g. Here we count **all** optimum named edge sets, and determine the integer Smith factor of every optimum.

## Statement

On a complete M-clock, M≥3, let n_i be the size of label i. There is no modular-only bank if some n_i<g. Otherwise put u_i=n_i−g and B_i=u_i u_(i+1). Define
```
H = product over u_i>0 of (n_i)_(g−1)  ·  product over u_i=0 of g!,
```
where (n)_j=n(n−1)…(n−j+1). The number of different minimum deletion banks is:

* **All u_i positive.** H times the number of seams attaining min B_i.
* **Positive and zero u_i coexist.** H·g^(s−1), where s counts cyclic runs of positive u_i.
* **Every u_i is zero.** H/g.

Every optimum leaves one connected graph with **integer winding gcd exactly g**. Thus every minimum budget for nonzero winding killed modulo g is automatically an exact Smith-g budget. Its nonempty fiber at any testing modulus D has size gcd(D,g), not merely a lower bound at the originally requested modulus. For equal q>g the number of optimum banks is M·[(q)_(g−1)]^M; for q=g it is (g!)^M/g. For example a three-clock of sizes (3,3,3) has 81 exact winding-two minimum banks and 72 winding-three ones; sizes (2,3,2) have 12 winding-two minimum banks.

## Proof

Use the phase lift from the cited modular erasure law. A nonzero winding divisible by g travels through every lifted label of the gM-clock. All g phase buckets of every original label are therefore nonempty; this necessity does not require connectivity. Fix phases on each component and restore every compatible comparison. This cannot destroy the nonzero winding or introduce a winding not divisible by g, so maximality ensures every compatible edge was already present. Such a returned board with every lifted label nonempty is connected (each bucket is a clique, every successive pair has a complete seam) and it contains a simple gM-cycle choosing a vertex at each lifted label. The original winding gcd is therefore exactly g. On this connected graph phases are uniquely recovered from the named edge set up to a common additive translation: two solutions of the same edge differences have constant difference. This holds over composite moduli too.

Strict convexity of the internal clique counts forces all extras of a label into one phase as in the cited optimization. Each positive-extras label has (n_i)_(g−1) ways to assign ordered singleton vertices to its other buckets; a label without extras has g! assignments. These are independent once the heavy phases are specified.

If all u_i>0, each mismatched seam loses B_i>0; the net phase shift around the clock is one, so some mismatch is necessary. Exactly one seam must mismatch at equality, and it must have the cheapest B_i. After specifying that seam and one heavy phase, all other heavy phases are forced along the remaining path. It gives g phase assignments per cheapest seam, canceled by the common-translation quotient. If some extras vanish, the full cross-seam bonus is possible. Each positive run independently chooses one phase and then all its alignments are forced. The g^s choices reduce to g^(s−1) after the same quotient. Without any heavy phase, only the g! permutations remain in each label, and the translation action is still free on assignments. This proves all three counts with no further automorphism quotient.

Scope: minimum **genuinely modular** erasures retaining nonzero integral winding, not the cheaper unrestricted fiber ambiguity optimum; not a shtuka construction.

## Exact checks

Exhaust every one of the 32,768 edge sets for (2,2,2), using a forest gcd rather than a phase assignment. The wider check independently enumerates 79,060 gauge-fixed assignments across nine fixtures and counts distinct maximizing masks. It checks both the retained-edge optimum and the number of named banks.

```js
function test(n,g,exhaust=false){
 const M=n.length,L=n.flatMap((q,i)=>Array(q).fill(i)),N=L.length;
 const E=[];
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)
  if([0,1,M-1].includes(L[b]-L[a]))E.push([a,b,L[b]-L[a]===M-1?-1:0]);
 const U=n.map(q=>q-g), B=U.map((u,i)=>u*U[(i+1)%M]), min=Math.min(...B);
 const max=U.reduce((a,u,i)=>a+u*(u+1)/2+g+2*u+B[i],0)-min;
 const runs=U.filter((u,i)=>u>0&&U[(i+M-1)%M]===0).length;
 const phase=U.every(Boolean)?B.filter(v=>v===min).length
  :runs?g**(runs-1):1/g;
 const fact=k=>k<2?1:k*fact(k-1);
 const cnt=phase*n.reduce((a,q)=>a*(q===g?fact(g):fact(q)/fact(q-g+1)),1);
 let best=-1, assignments=0; const set=new Set(),A=Array(N).fill(0);
 const ids=n.map((_,i)=>L.flatMap((l,j)=>l===i?[j]:[]));
 function go(j){
   if(j<N){for(let h=0;h<g;h++){A[j]=h;go(j+1)}return;}
   if(ids.some(I=>new Set(I.map(j=>A[j])).size!==g))return;
   assignments++; let c=0,bits=0n;
   E.forEach(([a,b,w],k)=>{if((A[b]-A[a]-w)%g===0){c++;bits|=1n<<BigInt(k)}});
   if(c>best){best=c;set.clear();}if(c===best)set.add(bits);
 }
 go(1);
 if(best!==max||set.size!==cnt)throw Error(JSON.stringify([n,g,best,max,set.size,cnt]));
 if(exhaust){
   let top=-1, count=0;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
   for(let m=0;m<2**E.length;m++){
    const D=Array.from({length:N},()=>[]);let c=0;
    E.forEach(([a,b,w],k)=>{if(m>>k&1){D[a].push([b,w]);D[b].push([a,-w]);c++;}});
    if(c<top)continue;const Q=[0],P=Array(N).fill(null);P[0]=0;
    let h=0;
    for(let j=0;j<Q.length;j++){const a=Q[j];for(const [b,w] of D[a]){
       if(P[b]===null){P[b]=P[a]+w;Q.push(b);}
       else h=gcd(h,P[a]+w-P[b]);
    }}
    if(Q.length!==N||!h||h%g)continue;
    if(c>top){top=c;count=0;}count++;
    if(c>=max&&h!==g)throw Error("unexpected gcd");
   }
   if(top!==max||count!==cnt)throw Error(JSON.stringify([top,count]));
 }
 return [assignments,cnt];
}
const S=[[[2,2,2],2,true],[[2,3,2],2],[[3,3,3],2],[[3,3,3],3],
 [[3,2,4,2],2],[[3,3,2,4],2],[[4,3,4],3],[[3,4,5],3],[[4,4,5],3]];
const out=S.map(a=>test(...a));
if(JSON.stringify(out)!=="[[4,4],[12,12],[108,81],[72,72],[168,96],[504,72],[2592,864],[10800,1440],[64800,2880]]")throw Error(JSON.stringify(out));
```
