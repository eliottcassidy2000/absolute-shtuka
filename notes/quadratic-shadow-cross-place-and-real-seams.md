# A quadratic shadow detects a missing cross-place seam

This is an exact local-to-global test for an **optional rank-one finite-order realization** of an absolute-shtuka candidate, not an asserted definition or a reconstruction of Alpöge's. It complements the existing cyclotomic test by making the archimedean place visibly non-independent and by giving a complete finite compatibility criterion in one marked sector.

Freeze the allowed ramification at finite primes to S={2,3,5}. Every quadratic character of G_Q unramified outside S is the character of Q(√d) for exactly one squareclass
```
d = (−1)^a 2^b 3^c 5^e,    a,b,c,e ∈ F₂.
```
Indeed a nontrivial quadratic field has a unique squarefree representative, and its discriminant is d or 4d; outside 2 the primes dividing that discriminant are precisely the odd primes dividing d. Include the identity character. At an odd unramified prime ℓ its character on Frobenius is the Legendre symbol of d; the real complex-conjugation character is (−1)^a. These are honest local unramified quadratic lines, not just formal parity labels.

Writing each sign as (−1)^bit, the matrix of five probes on (a,b,c,e), in the stated bit order, is

| ℓ | a | b | c | e |
| --- | ---: | ---: | ---: | ---: |
| 7 | 1 | 0 | 1 | 1 |
| 11 | 1 | 1 | 0 | 0 |
| 13 | 0 | 1 | 0 | 1 |
| 17 | 0 | 0 | 1 | 1 |
| 19 | 1 | 1 | 1 | 0 |

The first four rows are invertible: recover a=v7+v17, b=v11+a, e=v13+b, c=v17+e. The exact two additional conditions on the five finite observations and the real sign are
```
χ(Frob_19)=χ(Frob_7) χ(Frob_13),
χ(c_∞)=χ(Frob_7) χ(Frob_17).
```
Necessity is read by adding the rows; sufficiency follows by reconstructing d over the first four rows. Exactly 16 of the 64 sign assignments extend, and each does so uniquely in this quadratic sector.

For example, all five finite signs +1 and a real sign −1 are individually realizable by local lines and satisfy the relation among the finite probes, yet cannot come from a global quadratic character with this ramification support. Taking only the 19-sign negative gives a distinct failure, already within the finite places. In a proposed tensor-compatible arithmetic realization these are elementary tests that a product of unrestricted local charts can pass all local validity checks while failing actual gluing. Dropping the ramification support would invalidate the stated obstructions: it is a necessary retained mark. This does not constrain a proposed category that has no such Galois realization, and it does not claim that rank one determines higher-rank descent.

The connection to the project's [joint Frobenius chart test](https://github.com/eliottcassidy2000/abstract-structures/blob/e2b49b797d50019b25a4efde01f17e8670359c2c/abstract-concepts/frobenius-joint-tame-return-character-and-digit-budget.md) is precise but limited: this is an actual character lattice with cross-place linear relations, rather than merely a separate character on each local return group.

```js
const places=[7,11,13,17,19], generators=[-1,2,3,5];
const rows=places.map(p=>{
 const Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 return generators.reduce((b,d,j)=>b+(!Q.has((d+p)%p)?1<<j:0),0);
});
if(rows.join()!=="13,3,10,12,7"||(rows[0]^rows[2])!==rows[4]||(rows[0]^rows[3])!==1)throw Error("seam");
const rank=new Set();
for(let t=0;t<16;t++)rank.add(rows.slice(0,4).map(r=>Array.from({length:4},(_,j)=>((r&t)>>j)&1).reduce((a,b)=>a^b,0)).join(""));
if(rank.size!==16)throw Error("rank");
```
