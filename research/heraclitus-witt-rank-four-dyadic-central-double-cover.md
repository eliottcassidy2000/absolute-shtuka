# At rank four, exactly one dyadic sign survives

Let G=GL₄(Z/4), Q=GL₄(F₂), and ρ be reduction. This closes the rank-four level-one case left open by the [rank-five forced-kernel calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1226ba005227c4a8a042d6c71ef1a2bb480dff/research/heraclitus-witt-dyadic-level-one-forced-traceless-kernel.md).

**Exact classification.** A subgroup S≤G covering Q is either G, SL₄(Z/4), or a central double cover with kernel {I,−I}. There are exactly 32,768 of the last kind, all conjugate by matrices congruent to I mod 2. Their order is 40,320. Thus the best composition-closed lift bank has exactly two entries over each pair of boundary maps, although a matrix-valued section does not exist. This deals with mod 4, not deeper ranks or levels.

## Sharp lower bound and two generators

An honest section would lift T₁₂ and T₃₄ to commuting involutions. Write the first lift as I+E₁₂+2A. Its square forces A₂₁=0 and A₁₁+A₂₂=1; commutation at (3,4) forces A₃₃=A₄₄. Its determinant is −1, contradicting the fact that T₁₂ is a commutator in Q and determinant of a section is a character. Therefore size one is impossible. Two entries suffice, as certified by these generators in row-major order:
```
X = (1,1,0,0; 0,3,0,0; 0,0,1,2; 0,0,2,3)
Y = (0,1,0,0; 2,0,1,0; 0,0,0,1; 3,0,2,0).
```
Both have determinant one mod 4. Their reductions are the elementary transvection and the cyclic coordinate permutation. Conjugating the transvection by the cycle gives the four directed neighbour transvections; commutators along directed paths give every elementary transvection. In particular the downstairs group has (16−1)(16−2)(16−4)(16−8)=20,160 elements.

## Rank-15 replay and exact count

Choose the two baseline generators T₁₂ and the coordinate permutation over Z/4 (both have precisely the claimed reductions), and write their unknown lifts as H_g+2U_g where each U_g has 16 binary entries. A breadth-first word for every element downstairs gives a baseline matrix W(x) over Z/4 and a first-order term V(x) linear in the 32 unknown bits. On appending g, the term is V(x) H_g+W(x) U_g mod 2; products of two corrections vanish mod 4. For every edge x→xg, the lifted product and canonical representative must agree up to overall sign. Their difference, divided by 2, must lie in the binary line spanned by the matrix xg. Subtract its first nonzero coordinate times xg; the remaining comparisons are affine equations. Imposing all edge comparisons is equivalent to a section modulo {±I}: every word then follows the canonical representative up to sign, and conversely. The following exact replay gives rank 15 and consistency. It also independently checks closure of the explicit two-generator certificate.

```javascript
const d=4,Id=Array.from({length:16},(_,i)=>+(i%5===0));
const P=Array.from({length:16},(_,i)=>+((Math.floor(i/4)+1)%4===i%4));
const T=Id.slice();T[1]=1;const GS=[T,P];
const M=(A,B,m)=>Id.map((_,k)=>{let i=k>>2,j=k&3,v=0;for(let h=0;h<4;h++)v+=A[4*i+h]*B[4*h+j];return v&(m-1)});
const key=(A,m)=>A.map(x=>x&(m-1)).join("");
const basis=Array(32).fill(0), rhs=Array(32).fill(0);let rank=0,conflict=0;
function eq(v,b){for(let j=31;j>=0;j--)if((v>>>j)&1){if(basis[j]){v^=basis[j];b^=rhs[j]}else{basis[j]=v;rhs[j]=b;rank++;return;}}if(b)conflict++;}
const states=new Map([[key(Id,2),[Id,Array(16).fill(0)]]]);
for(const [L,U] of states.values())for(let g=0;g<2;g++){
 const G=GS[g],H=M(L,G,4),k=key(H,2),V=Id.map((_,s)=>{let i=s>>2,j=s&3,v=0;for(let h=0;h<4;h++){if(G[4*h+j]&1)v^=U[4*i+h];if(L[4*i+h]&1)v^=1<<(16*g+4*h+j);}return v;});
 if(!states.has(k)){states.set(k,[H,V]);continue;}
 const [J,W]=states.get(k), s0=H.findIndex(x=>x&1), t0=V[s0]^W[s0], b0=((H[s0]^J[s0])>>1)&1;
 for(let s=0;s<16;s++)if(s!==s0){const t=H[s]&1;eq(V[s]^W[s]^(t?t0:0),((H[s]^J[s])>>1)^(t?b0:0));}
}
let sol=0;
if(!conflict)for(let j=0;j<32;j++)if(basis[j]){let t=basis[j]&sol,b=rhs[j];for(;t;t&=t-1)b^=1;if(b)sol|=1<<j;}
const lifts=GS.map((G,i)=>G.map((x,j)=>x+2*((sol>>>(16*i+j))&1)));
const group=new Map([[key(Id,4),Id]]);
if(!conflict)for(const L of group.values())for(const G of lifts){const H=M(L,G,4),k=key(H,4);if(!group.has(k))group.set(k,H);}
const ker=[...group.values()].filter(m=>key(m,2)===key(Id,2));
if(states.size!==20160||rank!==15||conflict||group.size!==40320||
  ker.map(m=>key(m,4)).sort().join()!==[Id,Id.map(x=>3*x)].map(m=>key(m,4)).sort().join())
  throw Error("closure or affine rank");
```

The 2^17 affine lift solutions come in fours by independently changing the two generator signs, and each group is counted exactly four times because each generator has exactly two representatives in its fiber. This gives 2^15 groups. Conjugation by I+2A has orbit size 2^15 as well: if it normalizes a double cover, it compares the conjugated lift with the original by a sign depending only on the reduction. That sign is a character of Q, hence trivial since every elementary transvection is a commutator. Thus A commutes with the two generators mod 2, equivalently with all elementary matrices, so A is scalar. This proves the asserted single orbit.

Finally the kernel of any cover is a conjugation-stable F₂-subspace of M₄(F₂). If it has a nonscalar element, the [elementary two-transvection extraction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1226ba005227c4a8a042d6c71ef1a2bb480dff/research/heraclitus-witt-dyadic-level-one-forced-traceless-kernel.md) applies in rank four and generates every traceless element. The resulting kernel either is traceless (then determinant factors through the perfect quotient Q and is trivial), or is all matrices. Orders give SL₄ or G respectively. If the kernel is scalar, nonsplitting leaves precisely {±I}.

## Typed comparison with the actual Lean dependency

On the unchanged reading revision [DualCoefficients.lean:99–109](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b94ced414a1893f51b2353db4d3609de3b637ff7/RationalAbc/LocalEstimate/DualCoefficients.lean#L99-L109), `map_annihilator` requires two-sided inverse endomorphisms u,u′ of the truncated space and an ambient linear map g agreeing with u on that space. This is exactly [original Project 11 P.M30009:85–95, w475245](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M30009.lean#L85-L95). The forward direction pulls back a functional by u; the reverse composes by u′. [P.M93783](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L95-L101) supplies u,u′ by z and −z translations. After reduction mod 2 the scalar −I is literally identity, so the rank-four sign is invisible to a construction that factors through reduction. That does not erase it on the integral lattice. A projective comparison needs an extra sign choice to become honest matrix transport; the released lemma neither assumes nor constructs that choice. This is a local test, not absolute-shtuka descent. Lean declarations were read, not rerun.
