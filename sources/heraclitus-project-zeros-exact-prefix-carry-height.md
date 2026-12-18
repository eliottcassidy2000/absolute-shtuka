# Exact height of a shared integral prefix carry

The [branch-register theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01b00a8bd60175b4ac9947c527ab8380095f3e0f/sources/project-zeros-exact-prefix-carry-for-branched-grid-comparisons.md) identifies which normalized branch phases have an integral prefix witness. This note measures the cost of such a witness, independently of the [quadratic energy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md). Charge row j a positive constant c_j times |m_j|, where m_j is its change in integer grid strides. This is a weighted digit height, not a claimed absolute arithmetic height.

Let a_j=q_j/q_(j−1) be an integer, W_j the prefix mass, w_j the mass at row j, and F_j=q_j Σ_(i≤j)w_i Δu_i as in the branch-register theorem. The base is pinned. A legal transition is

    F_j = a_j F_(j−1)+w_j m_j,         W_(j−1) divides a_j F_(j−1).

At the final prefix r, take the least period of all branch reads on the whole integer line,

    M_r = lcm_i W_r/gcd(W_r, lambda_i).
    L_j = lcm(M_j,W_(j−1));    M_(j−1) = L_j/gcd(L_j,a_j).

The second equality is an exact reduction compared with retaining all of L_j. Indeed an input translation δ preserves the congruence predicate for every integer input and the output residue (with a fixed m_j) precisely when L_j divides a_jδ. This is minimal on the full integer line; some reachable subsets could compress further.

Maintain the least total height per residue F_j mod M_j, assigning infinity to unreachable residues. At each step project every legal previous residue to a_j F_(j−1) mod M_j, taking the minimum across equal images; call this array Z. Then minimize Z[x]+c_j|t| over x+w_j t congruent to the desired next residue. Translation by w_j decomposes the M_j residues into gcd(w_j,M_j) cycles. Inside each cycle the least |t| between two positions is the cycle graph distance. Hence one forward and one reverse scan, each walking twice around every cycle, compute the exact lower envelope: the first lap initializes the wrapped minima and only the second lap is output. This takes O(Σ M_j) arithmetic operations, not polynomial time in the bitlengths of the moduli. Recording the source residue and direction of a minimum gives a concrete optimal witness by backtracking. Induction is valid because the whole next feasibility predicate and all future costs depend only on the recorded residue, while the physical digits still unwind along one path.

## A sharp gap between late-only and shared-prefix witnesses

Take any odd W≥3, weights (1,1,W−2), inverse-width ratios (1,W−1), and a branch read with multiplier 1. With unit digit costs, F_1=m_1 and the second congruence is automatic (W−1 is even). Thus the branch residue is −m_1−2m_2 mod W. If d=min(k,W−k) for target residue k, every solution costs at least ceil(d/2) because the absolute signed sum before reduction is at most twice its digit cost. Taking a shortest signed representative and decomposing its absolute value into twos and at most one one attains equality.

For k=W−1 a single early digit costs **one**. Restricting to the last digit instead costs **(W−1)/2**: it must solve 2 m_2=1 mod W. Therefore a promise that a late coordinate alone generates the phase says nothing uniform about the cost of realizing it.

## Replay

```js

const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,m)=>((a%m)+m)%m;
function height(w,a,lam,c=w.map(()=>1),slow=false){
 const r=w.length-1,W=w.map((_,j)=>w.slice(0,j+1).reduce((s,x)=>s+x,0));
 const M=Array(r+1);
 M[r]=lam.reduce((m,v)=>lcm(m,W[r]/gcd(W[r],v)),1);
 for(let j=r;j>0;j--){
  const L=lcm(M[j],W[j-1]);
  M[j-1]=slow?L:L/gcd(L,a[j-1]);
 }
 let D=Array(M[0]).fill(Infinity);D[0]=0;
 for(let j=1;j<=r;j++){
  const m=M[j],s=a[j-1],wt=w[j],cost=c[j],Z=Array(m).fill(Infinity);
  D.forEach((v,x)=>{if((s*x)%W[j-1]===0)Z[s*x%m]=Math.min(Z[s*x%m],v);});
  const d=gcd(wt,m),e=m/d;
  if(slow){
   D=Array(m).fill(Infinity);
   for(let x=0;x<m;x++)if(Number.isFinite(Z[x]))for(let t=-e;t<=e;t++) {
     const y=mod(x+wt*t,m);D[y]=Math.min(D[y],Z[x]+cost*Math.abs(t));
   }
  }else{
   D=Z.slice();
   for(let k=0;k<d;k++)for(const sign of [1,-1]){
    let x=k,v=Infinity;
    for(let i=0;i<2*e;i++){
      v=Math.min(Z[x],v+cost);if(i>=e)D[x]=Math.min(D[x],v);
      x=mod(x+sign*wt,m);
    }
   }
  }
 }
 return {M,D};
}

const out=[
 height([1,2,3,4,5,6],[2,2,2,2,2],[3,7]),
 height(Array(9).fill(1),Array(8).fill(2),[3,2]),
 height([2,3,2,4],[5,2,3],[1]),
], same=(a,b)=>a.every((x,i)=>x===b[i]);let tests=0;
for(let h=1;h<=4;h++)for(let i=1;i<=4;i++)for(let j=1;j<=4;j++)
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(const l of [[1],[2,4],[3,7]]){
 const args=[[h,i,j],[a,b],l,[0,2,3]];
 if(!same(height(...args).D,height(...args,true).D))throw Error('cycle transform');
 tests++;
}

for(let W=3;W<=99;W+=2){
 const H=height([1,1,W-2],[1,W-1],[1]).D;
 if(!H.every((a,k)=>a===Math.ceil(Math.min(k,W-k)/2)))throw Error("family");
}
if(tests!==3072)throw Error("coverage");
console.log(tests,out);
```

The compact calculation uses the same marked-prefix idea as the repo's [signed deterministic transport](https://github.com/eliottcassidy2000/math/blob/c995952de78bb6e3f994a4e51d73847544b75a79/research/heraclitus-septenary39-invariant-minimum-negative-mass.md): reachability does not determine the least correction cost. That is an analogy, not a transfer of the Fano bound. In the [original project-zeros Lean rounding block](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105), the supplied estimate is L² control of a rounding step; it does not identify these shared integer strides across primes. This calculation is a falsifiable requirement on a candidate integral chart, not its construction.
