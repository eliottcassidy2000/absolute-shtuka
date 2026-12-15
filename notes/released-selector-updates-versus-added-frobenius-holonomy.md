# What the released address replacement composes, and a Frobenius return it does not supply

## Pinned source, not a Lean replay

Read [M53654:102–144,150–196](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M53654.lean#L102-L196) with [M83622:86–115](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M83622.lean#L86-L115) and [M67883:23–36,60–62](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M67883.lean#L23-L62). The update acts on the selector `pos`, not on the sample. It replaces one address in an injective tile-to-address map by an unused address. Updates at distinct tiles commute whenever the resulting addresses are disjoint, and at a single tile ordinary function updates overwrite. The proof uses the first structure to sum costs over a tile subset, then repeats through stages. The fixed observable F still calls Λ on the complete label family; the local inequality does not identify F with a conditional expectation. Heraclitus's [independent-positive-stage trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f9f3d614d74719a25f686e5ef619d7a6f662170e/notes/heraclitus-released-comparison-measured-carrier-independent-frobenius-labels-20261215.md) supplies the relevant marginal/sampling distinction.

In contrast, [Chowla Direct.Fiber:43–105](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Fiber.lean#L43-L105) keeps the same index n in both views of an orbit of a product geometry. Its lost Lie directions inject into one fiber factor. These facts concern named projections; neither source proves a descent by analogy with the other.

## Exact common-register theorem for the released raw inventory

Write X_i for the full digit at address i and V for the side-label family. M83622 packages their law as a uniform product. For an address set S let P_S be conditional expectation onto V and (X_i)_{i in S}. Then

    P_S P_T = P_T P_S = P_(S intersect T),
    rank(P_S P_T) = |support(V)| product_{i in S intersect T} |support(X_i)|.

Proof: on products of single-coordinate functions each P averages exactly the coordinates outside its set; repeating the averaging does nothing. Such products span all functions on the finite support. In particular the intersection of the two readout sigma fields is exactly the shared raw register; this also follows by noting that every choice of the two exclusive tuples occurs at each shared tuple. Given that register, the exclusive readouts are independent, so every centered cross-covariance vanishes. If either side further coarsens its selected values, its common factor is at most this register, not necessarily equal to it.

All selected places use the same stage-zero seed address for a given tile. At positive stages their place/slot addresses are different; an overlap occurs only at exactly matching addresses. In the proved sweep through stages 0 to n, the positive slot names never wrap. Thus, along a single tile sweep, after the first address change no nonconstant old digit is exactly predictable from the new raw read and the unchanged coordinates. For a prescribed transition from an earlier raw label to a fresh uniform residue of size Q, the unconditional agreement probability given the old and unchanged labels is 1/Q. This is an exact statement about the supplied product law, not about F or Λ after arbitrary nonlinear processing.

## A positive control: one can add a genuine marked return *without* changing this law

Fix one prime place and take m distinct positive addresses. Each raw digit fiber over the residue field F has the same size within an address; sizes may differ across addresses. Choose, independently for each address, a bijection with F × B_j respecting the residue map. On the multivariate carrier retain each B_j coordinate in place. Let R send the residue of address j to j+1 (cyclic indices) through any specified permutation σ_j of F, while fixing all other coordinates of the finite label carrier. This is a measure-preserving bijection of the finite **label** carrier (no lift to the underlying measured space assumed). Explicitly, at j+1 the outgoing residue is σ_j(r_j), unlike the source's identity on samples. Hence r_(j+1)(Rz)=σ_j(r_j(z)) everywhere, even though r_(j+1)(z) and r_j(z) are independent at the *same* z.

The m-step return on the first residue is H=σ_(m−1)⋯σ_0, with conjugate returns at the other slots. Independent reindexings of the residue labels at each address conjugate H. Conversely, transport all labels along the cycle from a fixed root to normalize the first m−1 arrows to identity; then the remaining arrow is H. So H up to conjugacy completely classifies these framed cycles up to reindexings, and with the root residue frame fixed it is H itself. For |F|>1, no power not divisible by m can fix all tuples, because it sends one free residue coordinate to a different one. Consequently R has exact order m·ord(H); with a common Frobenius σ of order f, this is lcm(m,f). Choosing different H leaves all same-sample raw laws unchanged. The finite carrier thus **admits** many return maps but its observations + selector updates do not determine one. Any ring, norm, independence-under-Λ, integral precision, or stabilizer compatibility for such a map needs a new argument. In particular nothing here constructs an absolute shtuka.

### Tournament translation

In the binary marked-root model, the independent residues can be read as signs of distinct root arcs. The selector retargets a query and leaves the tournament unchanged. A real return instead permutes those address vertices while transporting the relevant signs (including the sign mark, if prescribed). Both have the same uniform same-sample orientation law, but differ on the successive observations. If the *whole* tournament beyond the root arcs is to be transported, one must supply that common edge carrier separately.

### Archive draws / novelty ledger

- [March Hamilton-path sunflower sketch](https://github.com/eliottcassidy2000/math/commit/ecb6cfe4861dbf09cdbe1f6d0a8fc6b6d3dd5ba4): its disjoint-cycle contribution compares independent factors with cycles that share vertices. Here explicit disjoint *address* sets, not merely varying labels, license the product argument.
- [June signed Tanner–dessin audit](https://github.com/eliottcassidy2000/math/commit/024ad64d70093797feb57980893d3910c0667022): the unsigned passport loses signed half-arc data. This suggested explicitly comparing the preserved product law with the unobserved return on named arrows, not interpreting degree statistics as transport.
- [October Leech deep-hole swap audit](https://github.com/eliottcassidy2000/math/blob/b52d265d080b7d6f414c23954397b8251f480031/05-knowledge/results/leech_deep_hole_swap_theorem_20261022.md): deep-hole slice swaps need exact marked pairing, not a claim about every shell. Here each residue fiber must actually be equipotent before factorizations can be chosen; the residue split does not lift to arbitrary integral digits or multiplication.
- Atlas used before deriving: [canonical concept index](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md) and [register vs switch holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/0654e603639ca77ecb9db056ace2f50d363cd254/abstract-concepts/chowla-secant-tournament-switch-holonomy.md) separate labelled raw reads from the information they retain jointly. The new gap is the source-specific selector-vs-sample action and positive control on the same **finite label law**, not another calculation of transported lift size.

This also sharpens the analogy with the two prime-panel exit results: preserving a residue class or feed multiset is not preserving a marked ordered fold. The order and integer signs in an actual prime panel are not independent raw coordinates; the theorem above cannot be used as an independence estimate on the prime tape. Gilbreath remains open.

## Replay (JavaScript)

```js
let checks=0,orders=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let Q=2;Q<=5;Q++) for(let m=2;m<=4;m++) for(let h=1;h<Q;h++){
 const phi=r=>r<h?(r+1)%h:r;
 const W=i=>1+i%2;
 function T(x){return x.map((_,i)=>{let j=(i+m-1)%m; return phi(x[j]%Q)+Q*Math.floor(x[i]/Q)})}
 const X=[];
 function all(x){if(x.length===m){X.push(x);return} for(let t=0;t<Q*W(x.length);t++)all([...x,t])} all([]);
 let l=m*h/gcd(m,h), exact=1;
 for(const x of X){
   let y=T(x);
   for(let i=0;i<m;i++) if(y[(i+1)%m]%Q!==phi(x[i]%Q)||Math.floor(y[i]/Q)!==Math.floor(x[i]/Q))throw Error("transition");
   let d=1;while(String(y)!==String(x)){y=T(y);d++;if(d>l)throw Error("period");}
   exact=exact*d/gcd(exact,d);checks++;
 }
 if(exact!==l)throw Error("order");
 orders++;
}
const prod=(items)=>items.reduce((a,b)=>a*b,1);
let intersections=0;
const axis=[2,3,2,2], total=prod(axis), N=axis.length;
const tuples=Array.from({length:total},(_,k)=>axis.map((a,i)=>Math.floor(k/prod(axis.slice(0,i)))%a));
const eq=(x,y,s)=>x.every((v,i)=>!(s>>i&1)||v===y[i]);
const K=(a,x,y)=>eq(x,y,a)?prod(axis.filter((_,i)=>a>>i&1)):0;
for(let A=0;A<1<<N;A++)for(let B=0;B<1<<N;B++)for(const x of tuples)for(const y of tuples){
 let z=tuples.reduce((s,w)=>s+K(A,x,w)*K(B,w,y),0);
 if(z!==total*K(A&B,x,y))throw Error("conditional expectation composition");
 intersections++;
}
console.log({checks,orders,intersections});
```

Observed: 15,632 sample-state checks across 30 order cases and 147,456 exact scaled kernel-entry checks.
