# Oriented phase probes: exact graph criterion for arbitrary commensurate widths

The [nested-grid sign tomography](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7bdafcef6c316397289a86b7b9f49174f977bea/sources/project-zeros-nested-gram-phase-tomography-and-quartic-seam.md) uses a coarsest reference. The [mixed cubic probe](https://github.com/eliottcassidy2000/math/blob/814cdc52f6171f747682c01f10481996d5c9d77e/research/nested-grid-phase-signs-three-moment-complete-bank.md) supplies orientation. Here the widths are arbitrary positive integers, with no assumed coarsest grid containing the others. The task is to recover the effective break marks b_i mod n_i up to one common translation.

For an edge ij use the two moments E[e_i e_j] and E[e_i e_j²]. They give the oriented phase difference exactly modulo g=gcd(n_i,n_j). A bank of such edges reconstructs every chart **iff**:
1. its graph is connected;
2. for every prime power p^h, the induced subgraph on widths divisible by p^h is connected whenever it is nonempty.

Thus a spanning tree is not always enough. In the bank (6,10,15), each of the three edges is indispensable: they respectively carry the only comparisons at 2, 3, and 5. More generally, if the whole graph is connected but some prime-power layers split, every compatible transcript has exactly
```
product_(p,h) p^(c_(p,h)−1)
```
distinct charts up to translation, where c_(p,h) counts the layer components. Unlike an unlabelled pair graph, this answer remembers which prime digit each edge can read.

## How the two moments read an oriented edge

Let E_n(U)=((U−b_n) mod n)−n/2 on a common uniform period, and put z={(b_i−b_j)/g}. Conditional on U mod g, the two quotient residues are independent by CRT. The conditional means are the width-g ramps, and the conditional second moment of the j-error is its width-g ramp squared plus a constant. The constant integrates out against the i-error. With B2 and B3 the usual Bernoulli polynomials,
```
c = 2 E[e_i e_j] / g² = B2(z),
t = 3 E[e_i e_j²] / g³ = B3(z).
```
Indeed the integral of the two unit ramps is B2(z)/2. Differentiating the shifted square-ramp moment gives B2(z); the cubic moment at z=0 is zero, hence its value is B3(z)/3. The square ramp is continuous at its break so the derivative introduces no boundary atom. The inverse is especially short: at z=0 the covariance attains its unique circular maximum; otherwise `z=1/2+t/(c−1/6)`, since B3(z)=(z−1/2)(B2(z)−1/6).

## CRT and the graph test

Subtract two charts that produce the same oriented reads. The mark differences x_i at the vertices satisfy x_i≡x_j mod gcd(n_i,n_j) along each probed edge. In particular their fractional parts agree on each connected component. A disconnected graph leaves a free fractional rotation between components; assume connected and remove the common fractional shift.

Now write the remaining integer residues independently in base p at every prime dividing some width. At digit h−1, exactly the vertices divisible by p^h have a digit. Edge congruences identify that digit precisely within each component of the corresponding induced subgraph. Digits are otherwise arbitrary and their choices multiply. Common integer translation runs through the full lcm of all widths and identifies one base-p choice per nonempty layer. This proves both the exact count and the reconstructibility criterion. The ordinary coarsest-reference star is just the case in which one width is divisible by every other width.

A quick diagnostic for whether *any tree* can suffice is to take a maximum spanning tree on the complete read graph weighted by log gcd. The target total is
```
sum_p log(p) * [sum_i v_p(n_i) − max_i v_p(n_i)].
```
A tree's induced forest at a prime-power layer has at most |layer|−1 edges; equality at every layer is exactly connectivity there. Summing these layer bounds gives the target, so the maximum tree reaches it iff a tree suffices. Positive weights mean a shortfall in any one layer cannot be canceled by another.

## Integer replay of the full fibre count

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function comp(V,E){
 const S=new Set(V);let n=0;while(S.size){
  const Q=[S.values().next().value];S.delete(Q[0]);
  for(const x of Q)for(const [i,j] of E){const y=x===i?j:x===j?i:-1;if(S.delete(y))Q.push(y);}
  n++;
 }return n;
}
let checks=0;
for(const w of [[2,3,6],[6,10,15],[4,6,8,9],[2,4,6,10],[3,4,5,6]]){
 const e=[];for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)e.push([i,j]);
 const L=w.reduce(lcm,1);
 for(let mask=0;mask<2**e.length;mask++){
  const E=e.filter((_,i)=>mask>>i&1);if(comp(w.map((_,i)=>i),E)!==1)continue;
  let predicted=1;
  for(const p of [2,3,5,7])for(let q=p;q<=Math.max(...w);q*=p){
   const J=w.flatMap((n,i)=>n%q===0?[i]:[]);
   if(J.length)predicted*=p**(comp(J,E)-1);
  }
  let count=0;
  function run(t){const i=t.length;if(i===w.length){count++;return;}
   for(let x=0;x<w[i];x++)if(E.every(([a,b])=>b!==i||(x-t[a])%gcd(w[a],w[i])===0))run([...t,x]);
  }
  run([]);if(count!==L*predicted)throw Error([w,E,count,predicted]);checks++;
 }
}
if(checks!==122)throw Error("coverage");
```

The [Lean same-object comparison](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L58) remains a separate interface. This calculation tells what measured pair phases would reconstruct a *proposed* commensurate chart; it neither supplies those observations nor identifies a shared law across primes.
