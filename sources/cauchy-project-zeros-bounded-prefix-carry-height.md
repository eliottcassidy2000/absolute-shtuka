# The sharp height of a common prefix carry

The [unbounded prefix carry register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01b00a8bd60175b4ac9947c527ab8380095f3e0f/sources/project-zeros-exact-prefix-carry-for-branched-grid-comparisons.md) determines which phases can occur, without controlling the size of the physical lifts. Bound every integer lift by |mᵢ|≤H in that same model. Two branches can each have full range at a strictly smaller height than their common register.

For 21 equal-weight atoms on a dyadic grid with branches ×3 and ×7, the sharp separate caps are **3 and 1**, while the full joint cap is **4**. At H=3 the seven physical residues are exactly −3,…,3 mod 21. Each branch sees its entire projected range, but jointly only seven of the 21 combinations occur. For ordered weights (1,2,3,4,5,6), the seven attainable states already occur at H=1. Reversing those weights makes all 21 states attainable, but their sharp joint cap is **6**; the separate caps are again 3 and 1. Order changes both the unbounded register and its height profile.

## Exact bounded carries by a smaller checkpoint

Use the prefix weight sums Wⱼ and ratios aⱼ, with F₀=0 and
```
Fⱼ = aⱼ Fⱼ₋₁ + wⱼ mⱼ,      Wⱼ₋₁ divides aⱼ Fⱼ₋₁.
```
Start with the actual final modulus Lᵣ. Work backwards:
```
Lⱼ₋₁ = lcm(Wⱼ₋₁/gcd(Wⱼ₋₁,aⱼ), Lⱼ/gcd(Lⱼ,aⱼ)).
```
This is the smallest period on the unrestricted incoming integer line preserving gate legality and output residue for any fixed legal move. The first term is the gate period (test the translate of zero); the second preserves the output at fixed mⱼ=0. A reachable subgroup may permit more compression. The forward table retains actual reachable residues and enumerates the bounded moves. Each checkpoint residue can retain any one witness: all its representatives pass the same gate and give the same output if the move is fixed. Induction lifts all retained paths to one compatible integer prefix. The replay validates a genuine path for every terminal residue at the sharp caps.

## Arbitrarily large joint-versus-separate height gap

Let W=pq for distinct odd primes and use a two-row prefix with weights (W−1,1). The base is pinned, so F₁=m₁ and its gate is automatic. Branches ×p and ×q see orders q and p. A centered integer interval covers all residues modulo odd s iff H≥(s−1)/2. Thus the joint full range needs H=(pq−1)/2, versus max((p−1)/2,(q−1)/2) if one may recompute the prefix independently for each branch. More generally, for W a product of distinct odd primes and multiplier W/p for each prime p, the exact ratio is (W−1)/(max p−1). The height separation survives even when the unbounded register is known exactly.

The [short-cycle fiber ledger](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md) motivates keeping the restricted response; the [clock-versus-cokernel distinction](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) separates order from cost; the [dyadic gate mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/figurate-four-zero-grid-curried-gilbreath-carry.md) motivates retaining actual compatible lifts. The height here is max |mᵢ|, not the source L² objective. No common cross-prime integer chart has been identified in Lean.

## Replay
```js

const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,b)=>(a%b+b)%b;
function build(w,a,H,L){
 const W=w.map((_,j)=>w.slice(0,j+1).reduce((x,y)=>x+y,0)),r=w.length-1;
 const M=Array(w.length);M[r]=L;
 for(let j=r;j>0;j--)M[j-1]=lcm(W[j-1]/gcd(W[j-1],a[j-1]),M[j]/gcd(M[j],a[j-1]));
 let R=new Map([[0,[]]]);
 for(let j=1;j<=r;j++){
  const S=new Map(),s=a[j-1];
  for(const [x,P] of R)if(s*x%W[j-1]===0)for(let m=-H;m<=H;m++){
   const y=mod(s*x+w[j]*m,M[j]);if(!S.has(y))S.set(y,[...P,m]);
  }
  R=S;
 }
 return {M,R};
}

const cases=[
 [Array(21).fill(1),Array(20).fill(2),[1,3,5,7,21],1,3,4],
 [[1,2,3,4,5,6],Array(5).fill(2),[1,7,7],0,1,1],
 [[6,5,4,3,2,1],Array(5).fill(2),[1,3,5,11,13,15,21],1,3,6]
];
for(const [w,a,counts,h7,h3,hBoth] of cases){
 const levels=counts.map((_,H)=>build(w,a,H,21).R), final=levels.at(-1);
 if(levels.map(R=>R.size).join()!==counts.join())throw Error("carry counts");
 const size=(R,m)=>new Set([...R.keys()].map(x=>m*x%21)).size;
 if(levels.findIndex(R=>size(R,7)===size(final,7))!==h7||
    levels.findIndex(R=>size(R,3)===size(final,3))!==h3||
    levels.findIndex(R=>R.size===final.size)!==hBoth)throw Error("height threshold");
 for(const [k,P] of levels[hBoth]){
  let f=0,W=w[0];
  for(let j=1;j<w.length;j++){if(Math.abs(P[j-1])>hBoth||a[j-1]*f%W)throw Error("bad witness");f=a[j-1]*f+w[j]*P[j-1];W+=w[j];}
  if(mod(f,21)!==k)throw Error("bad terminal mark");
 }
}

```
