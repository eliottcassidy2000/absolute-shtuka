# The first non-Galois layer survives a nonsplit carry, at an exact depth

The [carry-aware abelian lattice model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c1b2bf18f9cafb687d21d5d1452b52732d6e824/research/wild-carry-full-lattice-abelianization-and-galois-mark.md) retains all intermediate degrees and inclusions but forgets normality. The first missing grade is still visible intrinsically from its bidegree, even when there is no complement and its zero-lift normality probe is unavailable.

Let the cyclic inertia be A=Z/p^r, p odd, let the unramified quotient have degree h, and let T act on A by α≡1 mod p with carry c=T^h. Write a=v_p(h), s=min(r,v_p(α−1)), b=v_p(c) (∞ if c=0). Since c is invariant and α^h=1, we have b,s≥0 with **b+s≥r** and **a+s≥r** when the action is nontrivial. For each field bidegree (ramification p^k, residue d), with k≤r and d|h, put j=v_p(d), n=a−j.

* The number of all intermediate fields at that bidegree is zero if b<min(k,n). Otherwise it is p^min(k,n).
* The number of Galois fields is zero if k>s+j. If k≤s+j, it is zero if b<min(k,n+max(0,k−s)); otherwise it is p^min(min(k,n),s).
* If s<r, the smallest ramification exponent at which a non-Galois field exists is **s+1**, and among such fields its smallest residue degree is **1 if b≥s+1**, and **p^max(0,a−b)** otherwise. At that first bidegree every field is non-Galois, and there are p^min(s+1,a,b) of them. If s=r, all fields are Galois.

## Proof

In the abelian model write y=U_d⁻¹x mod p^k for the normalized lift. The subgroup equation is (h/d)y=−c mod p^k. This has precisely the solution count in the first bullet. Normality on the original side requires (α^d−1)A⊂p^k A and (α−1)y≡0 mod p^k. By the odd-prime lifting law the former is k≤s+j, and the second requires y divisible by p^v with v=max(0,k−s). Imposing that divisibility on the one linear equation gives the second bullet. Its number when soluble is p^(k−max(v,k−n))=p^min(k,n,s).

For k≤s every field is Galois. If s<r then a≥r−s≥1 and b≥r−s≥1. Set k=s+1. If b≥k, the stride d=1 is admissible and none of its fields are normal since j=0. If b<k, the least allowable residue exponent is j=max(0,a−b), and the least d attaining it is p^j. For j=0 the first normality test fails. Otherwise n=b and the second test would require b≥min(s+1,b+1), impossible. The first-bidegree cardinality is the first formula evaluated there, namely p^min(s+1,a,b) in both cases.

Example with a genuine carry: set p=7, r=2, h=49, α=8, c=7, so s=b=1. There is no totally ramified degree-49 subfield over the base, but at ramification 49 and residue degree 7 there are exactly seven fields, all non-Galois. A zero carry at the same parameters gives the first non-Galois grade at ramification 49 and residue degree one. The action threshold and its shift in residue cost are separate.

The [normal/subfield chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/673c00da688d9fc889f7e9cce4e59f764bc708aa/research/wild-tower-distributive-normal-lattice-criterion.md) supplies the marked conjugation conditions, and the [refined carry-lattice map](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c1b2bf18f9cafb687d21d5d1452b52732d6e824/research/wild-carry-full-lattice-abelianization-and-galois-mark.md) turns legality into a scalar equation. Neither alone counts which lifts are Galois.
