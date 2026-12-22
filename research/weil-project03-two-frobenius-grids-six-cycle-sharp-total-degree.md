# Two Frobenius levels: first geometric product failure is a six-cycle, not a pencil

**PROVED (finite sampling model; not a construction of the characteristic-zero source).** Extend [Heraclitus's pinned Project03 geometric primality analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d8256a172a63f99669875f641fcfd20730c7a83b/research/heraclitus-project03-geometric-primality-frobenius-pencil-sharp-degree.md). The original M98976.w403806 is used in M64859.w573201 to establish no zero divisors over the algebraic closure. The source pins and this dependency are unchanged. For a finite union of two full projective Frobenius grids, the first vanishing polynomial and first total-degree geometric product failure have a *dimension-sensitive* threshold. The line threshold generally overestimates the threshold once three coordinates are available.

Let q be a prime power, 1<=a<b, Q=q^a, R=q^b, g=gcd(a,b), s=b mod a, and N the number of projective coordinates (N>=2). Work over an algebraic closure of F_q, using both P^(N-1)(F_Q) and P^(N-1)(F_R). Let D be the smallest degree of a nonzero homogeneous form vanishing on both grids. Then:

- N=2: D=R+Q-q^g+1 (the line union).
- If a divides b: D=R+1 in every N, and the first space is spanned by the choose(N,2) usual R-Frobenius pencil forms.
- If a does not divide b and N>=3: **D=R+q^s+1**, and the first vanishing space is spanned by one determinant per coordinate triple,

      det [ X_i, X_i^(q^s), X_i^R ]  (i running over that triple).

  These choose(N,3) forms are independent. Only for q=2,a=2,b odd is the two-coordinate threshold equal as well, contributing choose(N,2) extra independent two-coordinate line-union forms.

All statements hold over the algebraic closure. For example Q=8,R=16 gives line degree 23 but plane degree 19, with the unique determinant in three coordinates of exponents (1,2,16). Q=9,R=27 gives line degree 34 and plane degree 31, exponents (1,3,27). Q=16,R=32 gives line degree 47 and plane degree 35. The field sizes need not be nested for a three-coordinate form to exploit both Frobenius levels.

## 1. The exact monomial collision graph
For one field size M, projectively reduce a positive-degree monomial: keep its last nonzero coordinate l; for every i<l with exponent e_i>0 replace e_i by 1+((e_i-1) mod (M-1)) and transfer the removed mass to e_l. This preserves support and total degree. It preserves evaluations on canonical projective representatives. Distinct reduced monomials of the same degree are independent as functions: successively restrict to the projective cell with last nonzero coordinate l, set it to 1, and use the unique polynomial interpolation basis of degrees <=M-1 in the preceding coordinates. Earlier cells have already forced their own coefficients to zero; later cells' monomials vanish here. This is the standard projective reduction (see [Beelen–Datta–Ghorpade, projective vanishing ideals](https://arxiv.org/abs/1801.09139)), derived here directly.

Each degree-D monomial now gives an edge from its Q-reduced address on the left to its R-reduced address on the right. Parallel edges are retained. A coefficient vector vanishes on both grids iff the sums at all vertices vanish. After reversing signs on one shore this is the oriented incidence kernel. Its dimension is E-V+components over EVERY field, with a basis given by the alternating circuits of a spanning forest. This is a literal cycle-space metagraph of two Frobenius reductions. It also separates supports: no reduction changes the support, so the collision graph splits by the actual named coordinate subset.

## 2. The sharp lower bound for all support sizes
Fix k>=2 named coordinates in the support. Write x_i=e_i-1>=0, sum x_i=D-k. Two monomials have the same M address exactly when their x-vectors agree coordinatewise mod M-1 (including the last coordinate, by homogeneity). For a proper nonnested pair put r=q^s-1, so 0<r<(Q-1)/2 and R-1≡r mod Q-1.

We analyze D<=D_*=R+r+2. A nontrivial R-address fiber exists only when D-k>=R-1. In this range D-k<2(R-1), hence every such fiber consists of exactly k lifts

    y+(R-1)e_i, i=1,...,k,

where y has nonnegative entries summing h=D-k-(R-1), each less than R-1; e_i here is a unit vector. All other R-address fibers have one edge and can be peeled. Two lifts in different surviving R-fibers can share a Q-address only if

    y'-y ≡ r(e_i-e_j) mod Q-1.

If h<r and i!=j, this is impossible because the magnitude of each difference is <=h and both r and its complementary residue Q-1-r exceed h. If i=j, the small bound gives y=y'; no distinct surviving lifts coincide. Thus no alternating cycle remains when h<r. This excludes all supports k>=3 in degrees D<D_*; also excludes k>=4 at equality. One-coordinate monomials never vanish. Two-coordinate supports have independent line-union threshold D_1=R+Q-q^g+1. Since g<=s<a and q^g+q^s<=Q, D_1>=D_*. Equality requires q=2,g=s=a-1, whence a=2. Otherwise D_1>D_*.

## 3. The exact six-cycle and first-degree basis
At D=D_* and k=3, h=r. Now a Q collision between distinct surviving R-fibers requires i!=j and the actual equality y'-y=r(e_i-e_j): the alternative residue is larger than r. Since y,y' both have total r, this forces y=r e_j,y'=r e_i. Thus the only active fibers are the three pure y addresses. A Q-node pairs the two lifts with their big and small marks in exchanged positions. After useless leaf edges are peeled, the three R-nodes have their three pairs connected by three degree-two Q-nodes. This is exactly a subdivided triangle, i.e. one 6-cycle. Its alternating edge coefficients are the determinant expansion for exponents (1,r+1,R). That determinant vanishes on the R-grid since the first and third columns coincide, and on the Q-grid because the second and third powers agree there. Consequently there is exactly one independent first-degree form per triple. Independence across supports is literal. At the exceptional equality, each two-coordinate support supplies one other circuit, the line-union generator. All proofs count labeled coordinates; no tournament isomorphism quotient is silently made.

For nested fields the smaller grid is a subset of the larger. In the collision graph at degree R+1 only two-coordinate supports can collide, and for each pair the two lifts are parallel edges because R-1 is divisible by Q-1. This gives the pencil basis and excludes lower degrees. For N=2, projective linear point equations for each member of the union multiply to its unique generator of degree D_1, by intersection of the two finite fields F_(q^g).

## 4. What this says about the product axiom
The least total degree of a product of forms which vanishes on the sample union though neither factor does is exactly D above. At the first degree a triple determinant is divisible by each of its three coordinates; split off one coordinate, leaving a nonzero form of lower degree. Neither factor can vanish on the whole sample by minimality. This establishes the sharp TOTAL-degree product threshold, not an exact balanced factor degree for the determinant. The latter depends on further factorization (and combinations of first forms), and remains a separate question in nonnested dimensions >=2. In the nested and line cases all first pencil factors are linear and the balanced threshold is ceil(D/2).

The infinite union of grids of unbounded cardinality is Zariski dense: any fixed nonzero homogeneous form has a nonzero evaluation on every sufficiently large full grid by the single-field degree bound. Finite geometric sampling remains insufficient to infer M98976.w403806; this is a sharper finite obstruction, not a replacement for that axiom or verification of a global absolute shtuka.

## 5. Three fresh archive mechanisms
- [Project11 many-mark Witt determinant budget](https://github.com/eliottcassidy2000/math/blob/2c8619875bbcb03d8f9b5ca9d19ac9bfb5b4e18b/research/project11-witt-many-mark-determinant-budget.md): distinguishes a polynomial restriction from a point read and supplies the marked Moore determinant construction; here the exponent set is (0,s,b), selected by two incompatible Frobenius identities.
- [August terminal monomial cone THM-3383](https://github.com/eliottcassidy2000/math/blob/2c8619875bbcb03d8f9b5ca9d19ac9bfb5b4e18b/01-canon/theorems/THM-3383-terminal-monomial-cone-polynomiality-fork.md): preserves the actual nonnegative exponent cone behind a residue test. Here support and fixed total degree prevent apparent low-degree residue coincidences.
- [Diameter-four Moore carry kernel](https://github.com/eliottcassidy2000/math/blob/2c8619875bbcb03d8f9b5ca9d19ac9bfb5b4e18b/research/ramanujan-moore57-bipartite-diameter-four-carry-kernel.md): retains both shores and actual edge constraints rather than a one-shore degree count. Here the oriented incidence kernel is exactly the six-cycle space of the two marked reduction maps, with no Moore-57 assumption.

## 6. Standalone finite replay
Exact union-find incidence-rank calculation, 120 boundary-degree cases (N=2,3,4; q=2,3,4,5, 1<=a<b<=5, R<=81); 963,060 monomial edge insertions, all predicted nullities matched.
```js
function cycleRank(N,Q,R,D){
 let A=new Map(),B=new Map(),par=[],sz=[],cycles=0,E=0;
 function find(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i}
 function id(map,k){if(map.has(k))return map.get(k);let x=par.length;map.set(k,x);par.push(x);sz.push(1);return x}
 function red(a,q){let b=a.slice(),k=b.findLastIndex(x=>x>0);for(let i=0;i<k;i++)if(b[i]){let e=1+(b[i]-1)%(q-1);b[k]+=b[i]-e;b[i]=e}return b.join(",")}
 function edge(a){E++;let s=find(id(A,red(a,Q))),t=find(id(B,red(a,R)));if(s===t){cycles++;return}if(sz[s]<sz[t])[s,t]=[t,s];par[t]=s;sz[s]+=sz[t]}
 function rec(a,left){if(a.length===N-1){edge([...a,left]);return}for(let i=0;i<=left;i++)rec([...a,i],left-i)}
 rec([],D);return{cycles,E}
}
let C=(n,k)=>k===0?1:k>n?0:C(n-1,k-1)+C(n-1,k),gcd=(a,b)=>b?gcd(b,a%b):a;
let tests=0,edges=0;
for(let q of[2,3,4,5])for(let a=1;a<=4;a++)for(let b=a+1;b<=5;b++){
 let Q=q**a,R=q**b;if(R>81)continue;let r=b%a,g=gcd(a,b),D1=R+Q-q**g+1,D3=r?R+q**r+1:R+1;
 for(let N=2;N<=4;N++){
  let D=N===2?D1:D3,expected=!r?C(N,2):N===2?1:C(N,3)+(D1===D3?C(N,2):0);
  for(let d of[D-1,D]){let z=cycleRank(N,Q,R,d);tests++;edges+=z.E;if(z.cycles!==(d===D?expected:0))throw Error(JSON.stringify({q,a,b,N,d,z,expected}));}
 }
}
console.log({tests,edges});
```
