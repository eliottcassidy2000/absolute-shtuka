# An integral inverse for quadratic rank-two Frobenius probing

Extend the [Fano complement budget](https://github.com/eliottcassidy2000/math/blob/388c768ba3d7e01a47d97fbdcc97d38080f26745/research/shtuka-rank-two-frobenius-probes-fano-complement-budget.md) and the [clean F₉ census](https://github.com/eliottcassidy2000/math/blob/ee64c3b86abe62632974bdfe07d4da5145f2a485/research/shtuka-rank-two-frobenius-probes-over-f9.md) in a different direction: the entire incidence operator of the marked finite reduction test has an explicit inverse with a sharp denominator over Z.

Let q=p^a, F be the q-power map on PG(2,q²). A moving input is a conjugate point pair in this dual plane. A probe is a conjugate pair of nonrational lines, recording whether the input representative lies on exactly one of a line and its conjugate. This is precisely the rank comparison of a two-row plane of probes on a hyperplane, against q-power conjugation. Put N_(x,L)=1 for those moving point/probe pairs. There are
     
    g=q²+q+1 rational points or lines,
    b=q(q−1)/2 moving pairs per rational trace line or probe center,
    v=gb=(q⁴−q)/2 moving pairs in all.

Let I₀ have rows indexed by probes, columns indexed by moving points, with entry 1 iff the rational center of the probe lies on the rational trace line of the moving pair. Then

    q³ N⁻¹ = q Nᵀ − 2 I₀.

In particular the Smith cokernel is p-primary of order q^(v−(g−3)/2), and its exponent is q³/gcd(q,2). Except at q=2, the number of cyclic summands of maximum order is binom(p+1,2)^a+1. At q=2 there is exactly one maximal summand, of order four. At q=3 the 39×39 incidence matrix therefore has cokernel of order 3^34, with precisely seven order-27 summands.

## Proof

Every nonrational projective point is on exactly one rational line (the one spanned by it and its conjugate), and the dual assertion gives the unique rational center for each moving probe. Each point pair is detected by q² probe pairs. Two distinct moving pairs on the same trace line have no common detecting probe: the only line joining their representatives is rational. Two pairs on different trace lines have exactly two common probes: their four connections pair under conjugation into two, and none is rational. No connections coalesce, since no nonrational line contains both members of a moving point pair. Therefore, with B the block diagonal matrix of all-ones b×b blocks and J the full all-ones matrix,
     
    N Nᵀ = q² I + 2(J−B).

The eigenvalues are q² on the within-block zero-sum directions, q on the block-constant total-zero directions, and q⁴ on constants. Their multiplicities are v−g,g−1,1, giving the determinant and hence order above. Inverting on these three projectors gives (N Nᵀ)⁻¹ = I/q² + 2B/q³ − 2J/q⁵. For one probe, summing across one trace block gives 0 if its center lies on that trace line, otherwise 1: the nonrational probe line meets that rational trace line at exactly one nonrational point in the latter case. Thus NᵀB=J−I₀ and NᵀJ=q²J, proving the inverse formula.

For a detecting pair the inverse entry is 1/q²; for a center on the trace line it is −2/q³; otherwise it is zero. The smallest common denominator of the inverse entries is the exponent of the cokernel and is exactly q³/gcd(q,2). If E is that exponent, the p-rank of E N⁻¹ counts maximum Smith summands by diagonalizing over Z_p. At q>2 the reduction is a nonzero scalar multiple of I₀ mod p. Duplicating every rational row and column b times does not change rank. Now apply [Smith's projective point–hyperplane p-rank theorem](https://doi.org/10.1016/S0021-9806(69)80046-3). For q=2, E N⁻¹=Nᵀ−I₀ reduces to J, giving rank one directly.

## Recursion and what can safely be suppressed

A literal product of r independent **named** registers uses the tensor power N^⊗r. Its maximum denominator is E^r, realized by tensoring a maximum-denominator entry; its maximal summand multiplicity is the r-th power of the one-layer multiplicity, by reducing (E N⁻¹)^⊗r modulo p. This is one exact recursive arithmetic model: even though the probe rule is the same on each layer, the integral index cannot be assigned just once at the root. It is not a claim about all geometric subdivisions.

With each physical probe available at most once, the exact bank for detection coverage 2q²−1 consists of all 2v nonrational lines except b probes at one rational center, one from each conjugate pair there. Any two omissions at different centers share targets (dual to the overlap calculation above); conjugate probes also share targets. Conversely distinct probe pairs at the same center have disjoint witness sets, so all b such omissions are safe. For q=3 this gives exactly 75 of the 78 physical probes for coverage 17. This is not a full finite fault-budget classification, and is not an absolute shtuka or a continuous Lonely Runner result.

## Replay

```js
function geometry(p){
 let d=2; if(p>2){const sq=new Set(Array.from({length:p},(_,i)=>i*i%p));while(sq.has(d))d++;}
 const mod=x=>(x%p+p)%p,add=(x,y)=>mod(x%p+y%p)+p*mod((x/p|0)+(y/p|0));
 const mul=(x,y)=>{const a=x%p,b=x/p|0,c=y%p,e=y/p|0;
   return p===2?mod(a*c+b*e)+p*mod(a*e+b*c+b*e):mod(a*c+d*b*e)+p*mod(a*e+b*c);};
 const F=x=>{let z=1;for(let j=0;j<p;j++)z=mul(z,x);return z;};
 const dot=(x,y)=>x.reduce((s,v,j)=>add(s,mul(v,y[j])),0),Q=p*p;
 const P=[],Rat=[],Mov=[];
 for(let i=0;i<3;i++)for(let j=0;j<Q**(2-i);j++){
  const A=[...Array(i).fill(0),1,...Array.from({length:2-i},(_,k)=>Math.floor(j/Q**k)%Q)];P.push(A);
  if(A.every(x=>x<p))Rat.push(A);
  else if(A.join()<A.map(F).join())Mov.push(A);
 }
 const id=x=>Rat.findIndex(y=>!dot(x,y));
 const groups=Mov.map(id);
 const N=Mov.map(x=>Mov.map(y=>+(!dot(x,y)!==!dot(x,y.map(F)))));
 if(N.length!==(p**4-p)/2||N.some(r=>r.reduce((a,b)=>a+b,0)!==p*p))throw Error("size");
 for(let i=0;i<N.length;i++)for(let j=0;j<N.length;j++){
  const e=i===j?p*p:groups[i]===groups[j]?0:2;
  if(N[i].reduce((a,b,k)=>a+b*N[j][k],0)!==e)throw Error([p,i,j]);
 }
 return {N,groups,p,inc:Mov.map(x=>Mov.map(y=>+(dot(Rat[id(x)],Rat[id(y)])===0)))};
}
for(const p of [2,3,5]){
 const {N,inc}=geometry(p),v=N.length;
 const C=Array.from({length:v},(_,i)=>Array.from({length:v},(_,j)=>p*N[j][i]-2*inc[i][j]));
 if(N.some((row,i)=>C.some((_,j)=>row.reduce((s,a,k)=>s+a*C[k][j],0)!==(i===j?p**3:0))))throw Error("inverse");
 const mod=x=>(x%p+p)%p;
 const A=C.map(row=>row.map(x=>mod(x/(p===2?2:1))));
 let rank=0;
 for(let j=0;j<v;j++){
  let i=rank;while(i<v&&!A[i][j])i++;if(i===v)continue;
  [A[i],A[rank]]=[A[rank],A[i]];
  for(let k=rank+1;k<v;k++)if(A[k][j]){
   const a=A[k][j],b=A[rank][j];
   for(let l=j;l<v;l++)A[k][l]=mod(b*A[k][l]-a*A[rank][l]);
  }
  rank++;
 }
 if(rank!==({2:1,3:7,5:16})[p])throw Error([p,rank]);
}
```
