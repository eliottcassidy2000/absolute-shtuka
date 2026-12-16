# Largest Frobenius fibers with a whole band of adjacent conductors erased

The [single-conductor row law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bc51d3af5a78b582637cb207c8998113887c8f4/sources/artin-complex-single-prime-power-conductor-fiber-law.md) extends to **any contiguous band** on one prime-power conductor axis. Here a conductor read means its whole Galois orbit of complex traces. Let p^b|m and erase conductors p^a through p^b, with 1≤a≤b. Set
```
  L=m/p^b, J=p^(a−1), P=p^(b−a+1).
  K=floor(N/L)=Jq+r,  0≤r<J.
```
At positive rank N, the largest complex ambiguity fiber is
```
  binom(q+P−1,P−1)^(J−r) · binom(q+P,P−1)^r .
```
The same maximum holds if every factor must have exact order m, **except** when a=1 and L divides N. Then subtract binom(K+P/p−1,P/p−1) from the ordinary maximum. This is a spectral count with no global Artin realization claim.

For example, at m=18 and rank 10, erasing adjacent conductors 3 and 9 gives **1,287** factors in the largest fiber, or **1,266** if each must have exact order 18. Keeping conductor 3 and erasing only 9 gives 108 as in the source note. Erasing the adjacent lower level frees the three previously fixed row budgets jointly.

## Invariants and the actual shape of a fiber

Fourier support in the erased band has two equivalent conditions on the signed multiplicity array: periodic modulo p^b, and zero sum over the child residues of each parent modulo p^(a−1). The first condition restricts characters to conductor dividing p^b. The second kills precisely the low characters of conductor dividing p^(a−1). This proves both directions of the description.

Each child residue modulo p^b has L lifts among eigenvalue labels. Subtract the minimum multiplicity in each such stack. The residual multiplicity array is invariant over the fiber, with at least one zero per stack. The sum of the minima among the P child stacks of each of the J parents is also invariant. Conversely these data distinguish the fibers, since their differences are precisely the periodic, zero-parent-sum arrays just described.

If the parent budgets are s_j and the residual rank is N₀, the exact fiber count and rank are
```
  ∏_j binom(s_j+P−1,P−1),    N=N₀+L Σ_j s_j.
```
Using the least residual N mod L leaves the maximum budget K. It is realizable by a single spike when positive, since then L≥2. The successive ratios (s+P)/(s+1) decrease, so shifting a unit from a larger parent budget to one at least two below it increases the product. The balanced budgets give the claimed maximum.

## Exact order at all ranks

In an occupied stack the L lifts collectively supply the full prime-power order at every prime other than p. This holds because p^b is invertible modulo every such prime, and a full set of lifts includes a unit there. The stack supplies the full p-part iff its child residue is not divisible by p. A primitive residual spike can always supply all parts at once if the residual rank is positive and L≥2.

If a≥2, p divides the number of parents. Hence this p-test depends only on the parent, not on the child within it. If K>0, assign a positive balanced budget to a unit parent and every factor in the maximizing fiber is exact. If K=0, a primitive residual spike gives an exact singleton.

If a=1 and the rank has nonzero remainder modulo L, a primitive residual preserves the full maximum as above. For a=1 and zero remainder, there is just one parent. At full budget K with zero residual, the nonexact candidates are precisely the compositions supported on its P/p nonunit children. Therefore the count drops by binom(K+P/p−1,P/p−1). If L=1 the residual is always zero. If L>1, any nonzero residual spends at least one full packet, so its entire fiber has size at most binom(K+P−2,P−1). This cannot exceed the claimed exact-order count: the one-packet difference is binom(K+P−2,P−2), which is at least binom(K+P/p−1,P/p−1) since P−2≥P/p−1. This bounds all residual profiles, not just primitive ones.

## Intermediate coefficients

The same stack minima and parent sums are the invariant data over an intermediate coefficient field. Given its cyclotomic Galois image H, group parents into H-orbits. For a representative parent with budget s, take the stabilizer's orbit sizes t_i on its P children. The ordinary count for this parent orbit is [u^s]∏(1−u^t_i)^(-1), with the global budget weighted by the parent-orbit size exactly as in the single-conductor source. Uniform balancing need not optimize these weighted counts.

## Small-rank independent replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const choose=(n,k)=>{let z=1;for(let i=1;i<=k;i++)z=z*(n-k+i)/i;return Math.round(z);};
function check(m,p,a,b,N){
 const M=p**b,J=p**(a-1),P=M/J,L=m/M,G=new Map(),c=Array(m).fill(0);
 function visit(i,R){
  if(i<m-1){for(let y=0;y<=R;y++){c[i]=y;visit(i+1,R-y);}return;}
  c[i]=R;
  const mn=Array(M).fill(Infinity),s=Array(J).fill(0);
  c.forEach((x,j)=>mn[j%M]=Math.min(mn[j%M],x));
  mn.forEach((x,j)=>s[j%J]+=x);
  const key=c.map((x,j)=>x-mn[j%M]).join(",")+"/"+s.join(",");
  let g=m;c.forEach((x,j)=>{if(x)g=gcd(g,j);});
  const old=G.get(key)??[0,0];
  old[0]++;old[1]+=Number(g===1);G.set(key,old);
 }
 visit(0,N);
 const K=Math.floor(N/L),q=Math.floor(K/J),r=K%J;
 const F=choose(q+P-1,P-1)**(J-r)*choose(q+P,P-1)**r;
 const E=F-(a===1&&N%L===0?choose(K+P/p-1,P/p-1):0);
 let f=0,e=0;for(const [x,y] of G.values()){f=Math.max(f,x);e=Math.max(e,y);}
 if(f!==F||e!==E)throw Error([m,p,a,b,N,f,e,F,E]);
}
for(const [m,p,a,b] of [[4,2,1,2],[8,2,1,2],[8,2,1,3],[8,2,2,3],[12,2,1,2],[18,3,1,2]])
 for(let N=1;N<=4;N++)check(m,p,a,b,N);
```
