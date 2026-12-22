# Global Euclidean Hilbert–Burch ladder for two Frobenius projective grids

The [Euclidean exact sequence](gauss-project03-two-grid-euclidean-exact-sequence-balanced-degrees.md) extends to **all degrees** once the second syzygy is retained instead of suppressed. This gives the complete minimal generator and syzygy degree lists of the union of any two projective plane grids.

Use the earlier notation R=k[X,Y,Z], I_e=(v×v^[q^e]), J_(a,b)=I_a∩I_b, a<b, s=b mod a>0, A=q^a, B=q^b, S=q^s, D=B+S+1, Delta=det(v,v^[S],v^[B]). The same vector representation F=U·C_b is now ambiguous by both P v and Z v^[B]. Under the map to U·C_s, the latter ambiguity is exactly ±Z Delta. Therefore there is an exact graded module sequence
```
0 → R(-D) -- multiplication by Delta --> J_(a,b)
  --> (J_(s,a)/(Delta)) (-(B−S)) → 0.
```
The quotient is legitimate since Delta vanishes on both s and a grids. At each degree, the proof of surjectivity is exactly the prior Euclidean transfer. For the kernel, if U·C_s is a multiple of Delta, subtract the corresponding v^[B]-syzygy of C_b, leaving U·C_s=0. Then U=P v+H v^[S], giving F=±H Delta. This proves the sequence without any degree cutoff.

Taking Hilbert series of the actual ideals gives
```
H_(a,b)(t) = t^(B−S) H_(s,a)(t) + [t^(B+S+1)−t^(2B+1)]/(1−t)^3.
```
The nested base case J_(a,b)=I_b has numerator 3t^(B+1)−t^(B+2)−t^(2B+1), from the two explicit syzygies v and v^[B].

## Minimal generator and syzygy degrees, not just Hilbert numerators

Let G(a,b) and E(a,b) denote multisets of minimal homogeneous generator and relation degrees respectively. In the nested case
    G=(B+1,B+1,B+1), E=(B+2,2B+1).
For a nonnested step,
```
G(a,b) = {B+S+1} ∪ (B−S+G(s,a)),
E(a,b) = {2B+1} ∪ (B−S+E(s,a)).
```
Indeed recursively lift minimal generators of J_(s,a) and adjoin Delta. Delta belongs to the irrelevant ideal times J_(s,a), since its degree exceeds every smaller-stage generator degree; inductively the latter degrees are bounded by A+S+1. Thus taking the quotient by Delta does not reduce the minimal generators of the target. In the full source, Delta itself is minimal (it is of the lowest nonzero degree, and the same-degree lifted generators are independent modulo it). The generator recursion is therefore genuinely minimal, even when several degrees coincide. The saturated union-point ideal in a three-variable polynomial ring has height two and is perfect (a reduced finite projective point set is arithmetically Cohen–Macaulay); its length-one Hilbert–Burch resolution then has the displayed relation-degree list, uniquely read from the Hilbert numerator using those proved generator degrees. No explicit choice of minimal relation matrix is claimed.

Hence the number of minimal generators is three plus the number of nonnested Euclidean steps. This is a recursive degree ledger across the actual overlap, rather than dimension counting at one special degree.

Examples:
```
[
  {
    "q": 2,
    "a": 2,
    "b": 3,
    "G": [
      11,
      11,
      11,
      11
    ],
    "S": [
      17,
      12,
      15
    ],
    "N": 87
  },
  {
    "q": 2,
    "a": 3,
    "b": 4,
    "G": [
      19,
      23,
      23,
      23
    ],
    "S": [
      33,
      24,
      31
    ],
    "N": 339
  },
  {
    "q": 2,
    "a": 3,
    "b": 5,
    "G": [
      37,
      39,
      39,
      39,
      39
    ],
    "S": [
      65,
      45,
      40,
      43
    ],
    "N": 1123
  },
  {
    "q": 2,
    "a": 4,
    "b": 5,
    "G": [
      35,
      47,
      47,
      47
    ],
    "S": [
      65,
      48,
      63
    ],
    "N": 1323
  },
  {
    "q": 2,
    "a": 4,
    "b": 6,
    "G": [
      69,
      77,
      77,
      77
    ],
    "S": [
      129,
      78,
      93
    ],
    "N": 4413
  },
  {
    "q": 2,
    "a": 5,
    "b": 8,
    "G": [
      265,
      285,
      287,
      287,
      287,
      287
    ],
    "S": [
      513,
      313,
      293,
      288,
      291
    ],
    "N": 66843
  },
  {
    "q": 3,
    "a": 2,
    "b": 3,
    "G": [
      31,
      34,
      34,
      34
    ],
    "S": [
      55,
      35,
      43
    ],
    "N": 835
  },
  {
    "q": 3,
    "a": 3,
    "b": 4,
    "G": [
      85,
      106,
      106,
      106
    ],
    "S": [
      163,
      107,
      133
    ],
    "N": 7387
  },
  {
    "q": 3,
    "a": 3,
    "b": 5,
    "G": [
      253,
      265,
      268,
      268,
      268
    ],
    "S": [
      487,
      289,
      269,
      277
    ],
    "N": 60037
  }
]
```
For F27/F243, five generators at 253,265,268,268,268 and four relations at 269,277,289,487. The final degree487 relation is invisible in the principal band; it restores the full global Hilbert function. Scheme length is exactly 60,037. All nine examples agree with the direct size A²+A+B²+B−q^(2g)−q^g+1, g=gcd(a,b). The monomial incidence kernel agrees at 100 exact probes including every generator/relator threshold and selected degrees beyond 2B+1.

[Standalone replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b84e260406de76fd0f5aa30a982d025d032f4924/research/code/gauss-project03-two-grid-full-hilbert-burch-euclid.js).

The residual balanced-factor issue for the first wrapped mixtures remains separate. This exact sequence gives a finite, explicit module of possible low-degree product failures, not a reconstruction of the source's all-polynomial primality axiom.
