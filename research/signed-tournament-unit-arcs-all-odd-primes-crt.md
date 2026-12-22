# Full unit-arc signed tournament realizations for all odd primes

This extends [Euler's exact ternary six-state construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73fb0e7fb2933ce166b6d769b6a8f2f86fc530e5/research/euler-six-state-ternary-unit-interval-realization.md), and separates the finite-prime conditions from [Erdős's integral trace criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/938ae0897a8663f5fc039998c51ba3fed190e227/research/erdos-signed-tournament-five-state-trace-lattice-sharp-integer-classification.md).

**Theorem.** Let n>=6, P monic integral of degree n, and integer diagonals d_i with the prescribed first and second root power sums. Fix a finite set of odd primes. If for every such prime p the d_i all agree mod p, then P has a single full signed integer chain tournament with these exact diagonals, unit forward weights 1, and every backward weight prime to every listed prime. For p>=5 the equal-diagonal condition can be replaced, at any one of the listed primes, by d_1!=d_n mod p. The impulse transfer is unchanged. In particular every centered nilpotent impulse T^n, n>=6, can avoid any finite set of odd primes on every arc.

## Finite-field construction

The chain has arcs i to i+1 of weight 1 and each nonconsecutive pair points backwards. A simple cycle is one contiguous interval of length L>=3, with one backward weight. The determinant sums disjoint collections of these intervals with a factor minus the weight per interval, and T-d_i for each unused vertex. We call all backward weights with interval length L the L rail. In coefficient T^(n-L) their contribution is minus the rail sum, while longer rails are invisible. Every nonfinal rail has at least two positions. In an odd field any specified sum of two units is possible (choose the first avoiding 0 and the target sum); after fixing unused positions to 1 this covers every longer rail.

For equal residue diagonals, shift them to zero. If n>=7, choose the triangle rail first; it is fully nonzero. Stop at rail n-3, whose four intervals start at 1,2,3,4. Only the first and fourth can be completed to a permutation by a complementary triangle. Their effects on the constant are respectively x times the last triangle weight and y times the first triangle weight. The other two slots let x and y independently take any unit values without changing the rail sum: pay the remainder with two units. Both slopes are units, so the possible constant shifts exhaust the field. For n=6 the chosen rail is itself the triangle rail: the only disjoint pair is first and last, whose unit product has at least two choices, while the two middle slots pay any residual sum. This again avoids the one forbidden constant. In both cases the nonfinal later rails occupy n-2 or n-1 vertices per cycle and cannot contribute to the constant, as they leave fewer than three vertices and the unused diagonals are zero. Choose the final full backward arc uniquely to match the constant; it is nonzero by the reserved choice.

For unequal endpoint diagonals mod p and p>=5, the two penultimate weights can be traded by +x,-x at fixed sum. The constant then varies with nonzero slope d_n-d_1, from the single unused endpoint. Avoid at most three values (the two slot zeros and the final arc zero). This makes no assumption on the other diagonal residues.

At p=2 there is an exact parity obstruction: all arc units reduce to 1, so on this fixed chain and fixed diagonal the entire polynomial mod 2 is predetermined. If the target satisfies that single polynomial congruence, the same lifting argument also makes every backward weight odd.

## Exact lifts and endpoint transfer

For all listed primes choose the above full chart and merge corresponding arc residues by CRT. Work from short rails to long ones over Z, with the actual integer d_i. Once previous coefficients are correct, correct the needed coefficient by adding its signed discrepancy to one backward weight in the current rail. Its effect is exactly -1 and it changes no earlier coefficient. The discrepancy vanishes at every chosen prime, by preservation of the merged chart, so all weights remain units at each chosen prime. The full return arc remains nonzero.

The first N-2 endpoint walk coefficients vanish because forward motion is at most one per edge, and the N-1 coefficient is 1 from the unique chain. Its resolvent numerator has degree at most N-1, hence is exactly z^(N-1). This establishes literal recurrence realization, not just the determinant.

## Replay and archive

715 exact integral targets for n=6,...,18 over each of p=3,5,7,11,13. The chosen diagonals were distinct integer multiples of p with their exact trace and square trace preserved. At each check the lifted characteristic polynomial was rebuilt by the interval continuant and every backward arc was checked for being a unit.

- [Moser unit spines and flip gauge](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/unit-distance-moser-unit-spine-gauge-separation-s626.md): separates the mandatory unit path from optional coordinates; here the path is fixed and every return must additionally retain its prime-unit mark.
- [S66 miss-count partition function](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-miss-count-partition-function-and-its-zeros.md): keeping the actual disjoint pairs reveals a term invisible to single-rail sums; here it is the two complementary cycles in the constant.
- [June determinant lens](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-determinant-lens-sgn-vs-chi-and-the-three-geometries.md): determinant coefficients and their residues are different observations of an oriented geometry. The forced 2-adic reduction is the literal contrast with the odd-prime local freedom.

~~~js

const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));const sc=(a,c)=>a.map(x=>c*x);
function cha(d,W){const v=[[1n]];for(let k=1;k<=d.length;k++){let a=add([0n,...v[k-1]],sc(v[k-1],-d[k-1]));for(let i=0;i<=k-3;i++)a=add(a,sc(v[i],-W[k-i][i]));v.push(a);}return v.at(-1);}
const mod=(x,p)=>(x%p+p)%p;
function exact(d,T,p,W){
 const n=d.length;for(let L=3;L<=n;L++){let j=W[L].length-1;let gap=cha(d,W)[n-L]-T[n-L];if(gap%p)throw Error("bad residue");W[L][j]+=gap;}
 if(cha(d,W).some((x,i)=>x!==T[i])||W.slice(3).flat().some(x=>mod(x,p)===0n))throw Error("not exact");
}
function solve(T,p){
 const n=T.length-1,d=Array(n).fill(0n);
 for(let x=1n;x<p;x++)for(let y=1n;y<p;y++){
 const W=Array.from({length:n+1},(_,L)=>L>=3?Array(n-L+1).fill(0n):[]);
 for(let L=3;L<=n;L++){
  const a=W[L],target=mod(cha(d,W)[n-L]-T[n-L],p);
  if(a.length===1){if(!target)break;a[0]=target;return W;}
  if(L===n-3){a[0]=x;a[3]=y;for(let z=1n;z<p;z++)if(mod(target-x-y-z,p)){a[1]=z;a[2]=mod(target-x-y-z,p);break;}if(!a[1])throw Error("sum");}
  else {for(let j=0;j<a.length-2;j++)a[j]=1n;const q=target-BigInt(a.length-2);
   for(let z=1n;z<p;z++)if(mod(q-z,p)){a[a.length-2]=z;a[a.length-1]=mod(q-z,p);break;}}
 }
 }
 throw Error("no solution");
}
let count=0,seed=22271;
for(const p of [3n,5n,7n,11n,13n])for(let n=6;n<=18;n++)for(let it=0;it<11;it++){
 const d=Array.from({length:n},()=>{seed=(48271*seed)%2147483647;return p*(BigInt(seed%9)-4n);});
 const P=cha(d,Array.from({length:n+1},(_,i)=>Array(n+1).fill(0n)));
 for(let j=0;j<=n-3;j++){seed=(48271*seed)%2147483647;P[j]=BigInt(seed%25000)-12500n;}
 exact(d,P,p,solve(P,p));count++;
}
console.log(count);
~~~
