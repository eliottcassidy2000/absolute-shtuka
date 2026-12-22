# Project03 cyclic Galois compression: exact all-plateau scalar budget and cyclotomic sharpness

2026-12-22. A local arithmetic extension of [Heraclitus's return-precision theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc60749bb3a5712d11bdc32b269667a12adc2b9c/research/heraclitus-project03-galois-exact-projective-return-prime-power-probes-discriminant.md). I re-read original [M74613](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M74613.lean#L16-L31) and [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/F/FiniteGaloisRestrictionAndPowers.lean): the proof really uses the whole finite normal-closure automorphism group order. The following prices how many integer scalar projections keep the exact local chart orbit, including all precision levels. It is not a verified new Lean declaration or a global absolute shtuka.

## 1. Sharp worst-case budget

Let a=(a_1,...,a_s) be an integral marked tuple in a g-stable DVR of residue characteristic p. Let r be its g-period, m_d=min_i v(g^(r/d)a_i-a_i) for d|r. For each prime power chain retain one probe at the first occurrence of each constant valuation plateau, as in Heraclitus. Let T be the total number of these probes (T=0 requires no scalar if r=1). A scalar projection with rational-integer coefficients has identical valuation at a probe exactly when its residue coefficient vector avoids a proper F_p-linear subspace L_j: normalize the difference vector by the uniformizer power m_d and reduce. For a bank of scalar projections, the minimum of their difference valuations preserves the original m_d iff at least one scalar is outside L_j at every retained probe. Monotonicity restores the entire staircase.

Write [u]_p=(p^u−1)/(p−1). For T>0 the exact *worst-case* minimum number of scalar projections is

    b = min(s, max {u : [u]_p ≤ T}).

Equivalently, without a fixed ambient dimension, b is the unique integer with [b]_p≤T<[b+1]_p. This generalizes the one-scalar sufficient bound T≤p, and that threshold is sharp in actual cyclotomic charts, not just formal subspace lists.

Proof: enlarge each proper L_j to a hyperplane, selecting one nonzero normal point in the dual coefficient space. If T<[b+1]_p, construct a (s−b)-dimensional dual space K avoiding the selected points. At a stage with dim K< s−b, the quotient has at least [b+1]_p projective directions, and the images of the selected points occupy at most T; choose an unoccupied line and enlarge K. The annihilator K^⊥ is a b-space meeting the complement of every bad hyperplane, and a basis gives the bank. If b=s take all coordinates. Conversely all [b]_p normals in a b-dimensional dual subspace block any bank of fewer than b scalars; its common kernel intersects that subspace. The next section realizes exactly those normals in a literal finite Galois orbit.

## 2. All prescribed normal lists realized in one cyclotomic chart

For any T≥1 let M=T+1 for odd p, M=T+2 for p=2; set h0=2 or 3 respectively. Work in L=Q_p(ζ_(p^M)), with g:ζ↦ζ^(1+p) for odd p and g:ζ↦ζ^5 for p=2. Its order is r=p^T. Normalize v(ζ−1)=1 and put E=v(p)=p^(M−1)(p−1). Let c_h∈{0,...,p−1}^s be ANY nonzero vector for h=h0,...,M. Define the marked tuple

    a = Σ_{h=h0}^M p^(h−h0) c_h ζ_(p^h).

These elements are also global algebraic integers. The order-p^j probe g^(r/p^j) fixes every ζ_(p^h) with h≤M−j and moves every one with h≥M−j+1, by v_p(g_exponent^(r/p^j)−1)=M−j (elementary lifting of the exponent). For h≥M−j+1 the valuation of that summand before the coefficient c_h is

    (h−h0)E + p^(2M−h−j).

It increases strictly with h: each increment in the linear term is E, larger than the drop in the positive power term. Thus the smallest moved index h*=M−j+1 is the unique leading term and its difference valuation is

    m_(p^j)=(h*−h0)E+p^(M−1).

Its normalized residual difference direction is exactly c_h* up to a nonzero scalar. This yields T strictly different plateaus and realizes ANY specified list of normal directions in F_p^s. The tuple has order r because the order-p probe moves it. Taking the [b]_p distinct projective normals in a b-space (and padding with repeats if needed) proves exact worst-case sharpness even when r is a pure p-power in a single valued field.

The conclusion concerns the *joint* projected tuple: its orbit discriminant cost is the sum of the minimum coordinate pair valuations over ordered distinct pairs. A single scalar may have full characteristic-zero period but still lose a precision plateau. Generic coefficient lifts by multiples of p can avoid exact equalities if an individual primitive scalar is additionally wanted; they cannot change the leading failure direction.

## 3. Exact fault extension: classical linear-code length

Demand that after any e scalar erasures the bank retains the complete staircase. The exact worst-case bank size is the minimum length of a p-ary linear code of dimension b and minimum Hamming distance e+1, denoted N_p(b,e+1). To see sufficiency, take a b-scalar compression from section 1 and encode its b outputs by a generator matrix of such a code. The normalized probe value vector lives in the residue extension field; at least one coordinate in an F_p-basis expansion is a nonzero vector in F_p^b, hence has at least e+1 nonzero encoded coordinates. Conversely in the cyclotomic worst-case chart all b-dimensional projective normals occur. The bank matrix applied to each such nonzero normal must have weight≥e+1; this is literally a linear code of dimension b. Thus the coding reduction is exact for arbitrary e, not just a union bound. In particular:

- e=0: b.
- e=1: b+1 (one parity, and the Singleton lower bound).
- e=2: the smallest n≥b+2 with n≤[n−b]_p. A parity-check matrix of rank n−b requires distinct nonzero projective columns (no weight 1 or 2 codewords); choose n such columns including a basis. This is also necessary.
- Example p=2,T=3 gives b=2 and budgets 2,3,5 for e=0,1,2. At T=7 they are 3,4,6; p=3,T=4 yields 2,3,4.

For a finite list of different residue characteristics one can choose the same integer coefficient rows by CRT, padding shorter local banks. Combine all probes of the same characteristic before choosing the bank. This is a finite simultaneous projection statement, not arbitrary all-prime gluing.

## 4. Literal smallest binary counterexample

In Q_2(ζ_32), take g:ζ↦ζ^5 and

    a_1=ζ_8 +4ζ_32,     a_2=2ζ_16+4ζ_32.

The order is 8, the probe valuations for orders 2,4,8 are 48,32,16, and the joint orbit discriminant valuation is 8(48+2·32+4·16)=1408. The three bad lines in F_2^2 are all the projective directions. No one integer scalar preserves all three plateaus. Representatives (1,0),(0,1),(1,1) give valuation lists (48,40,16), (48,32,24), (64,32,16) respectively. The best scalar discriminant valuation is exactly 1536: on each of these residue lines its failed probe loses at least 8,8,16 respectively at orders 4,8,2, and these losses are attained; even-even coefficients cannot improve since they scale every pair valuation upward. The exact local *joint* cost is restored by two scalars, not by increasing coefficient precision.

Here is an independent arithmetic replay in the actual integral cyclotomic ring. Reduce powers using Φ_(p^M)(X), expand at X=1, then take the minimum of i+E v_p(coefficient_i). Terms in the reduced degree<E polynomial have distinct valuation residues, so there is no possible cancellation in this calculation. The output for p=3,s=2 and p=2,s=3 also confirms all listed probe normals and absence of a one-scalar repair; the latter's requirement of three scalars follows from the all-normal argument above.

```js
function fixture(p,s) {
 const B=[];for(let i=0;i<p**s;i++){let v=Array.from({length:s},(_,j)=>Math.floor(i/p**j)%p),first=v.find(x=>x);if(first===1)B.push(v)}
 const T=B.length,M=T+(p===2?2:1),h0=p===2?3:2,N=p**M,e=N/p*(p-1),r=p**T,g=p===2?5:1+p;
 if(e>700)return {p,s,T,M,e,r,skip:true}
 const pow=(a,b,m)=>{let A=BigInt(a),B=BigInt(b),Z=1n,U=BigInt(m);while(B){if(B&1n)Z=Z*A%U;A=A*A%U;B>>=1n}return Number(Z)};
 const choose=Array.from({length:e},(_,n)=>{let a=[1n];for(let i=1;i<=n;i++)a.push(a[i-1]*BigInt(n-i+1)/BigInt(i));return a});
 const valuation=(coef)=>{let v=Infinity;for(let i=0;i<coef.length;i++){let a=coef[i];if(!a)continue;let t=0;while(a%BigInt(p)===0n){a/=BigInt(p);t++}v=Math.min(v,i+e*t)}return v};
 function poly(j,v){let a=Array(e).fill(0n),u=pow(g,r/p**j,N);function add(n,c){n%=N;if(n<e)a[n]+=c;else for(let z=0;z<p-1;z++)a[z*(N/p)+n-e]-=c;}
  for(let h=h0;h<=M;h++){let c=BigInt(v.reduce((x,y,i)=>x+y*B[h-h0][i],0))*BigInt(p)**BigInt(h-h0),z=p**(M-h);add(z*u,c);add(z,-c)}
  let b=Array(e).fill(0n);for(let n=0;n<e;n++)if(a[n])for(let i=0;i<=n;i++)b[i]+=a[n]*choose[n][i];return valuation(b)
 }
 const unit=Array.from({length:s},(_,j)=>Array.from({length:s},(_,i)=>+(i===j))),vals=Array.from({length:T},(_,j)=>Math.min(...unit.map(v=>poly(j+1,v))));
 const histories=[];for(let m=0;m<p**s;m++){let v=Array.from({length:s},(_,i)=>Math.floor(m/p**i)%p),vv=vals.map((_,j)=>poly(j+1,v)),good=vv.map((x,i)=>x===vals[i]);histories.push({v,vv,good})}
 let tau=histories.map(x=>x.vv.reduce((a,b,j)=>a+r*(p-1)*p**j*b,0)),base=vals.reduce((a,b,j)=>a+r*(p-1)*p**j*b,0);
 return {p,s,T,M,e,r,B,vals,base,leastScalar:Math.min(...tau),scalarExact:histories.filter(x=>x.good.every(Boolean)).length,
  uncoveredMinimum:Math.min(...histories.slice(1).map(x=>x.good.filter(y=>!y).length)),histories: histories.length<10?histories:undefined}
}
console.log(fixture(2,2),fixture(3,2),fixture(2,3));
```

```json
[
 {
  "p": 2,
  "s": 2,
  "T": 3,
  "M": 5,
  "e": 16,
  "r": 8,
  "B": [
   [
    1,
    0
   ],
   [
    0,
    1
   ],
   [
    1,
    1
   ]
  ],
  "vals": [
   48,
   32,
   16
  ],
  "base": 1408,
  "leastScalar": 1536,
  "scalarExact": 0,
  "uncoveredMinimum": 1,
  "histories": [
   {
    "v": [
     0,
     0
    ],
    "vv": [
     null,
     null,
     null
    ],
    "good": [
     false,
     false,
     false
    ]
   },
   {
    "v": [
     1,
     0
    ],
    "vv": [
     48,
     40,
     16
    ],
    "good": [
     true,
     false,
     true
    ]
   },
   {
    "v": [
     0,
     1
    ],
    "vv": [
     48,
     32,
     24
    ],
    "good": [
     true,
     true,
     false
    ]
   },
   {
    "v": [
     1,
     1
    ],
    "vv": [
     64,
     32,
     16
    ],
    "good": [
     false,
     true,
     true
    ]
   }
  ]
 },
 {
  "p": 3,
  "s": 2,
  "T": 4,
  "M": 5,
  "e": 162,
  "r": 81,
  "B": [
   [
    1,
    0
   ],
   [
    0,
    1
   ],
   [
    1,
    1
   ],
   [
    1,
    2
   ]
  ],
  "vals": [
   567,
   405,
   243,
   81
  ],
  "base": 997272,
  "leastScalar": 1023516,
  "scalarExact": 0,
  "uncoveredMinimum": 1,
  "histories": [
   {
    "v": [
     0,
     0
    ],
    "vv": [
     null,
     null,
     null,
     null
    ],
    "good": [
     false,
     false,
     false,
     false
    ]
   },
   {
    "v": [
     1,
     0
    ],
    "vv": [
     567,
     405,
     351,
     81
    ],
    "good": [
     true,
     true,
     false,
     true
    ]
   },
   {
    "v": [
     2,
     0
    ],
    "vv": [
     567,
     405,
     351,
     81
    ],
    "good": [
     true,
     true,
     false,
     true
    ]
   },
   {
    "v": [
     0,
     1
    ],
    "vv": [
     567,
     405,
     243,
     189
    ],
    "good": [
     true,
     true,
     true,
     false
    ]
   },
   {
    "v": [
     1,
     1
    ],
    "vv": [
     729,
     405,
     243,
     81
    ],
    "good": [
     false,
     true,
     true,
     true
    ]
   },
   {
    "v": [
     2,
     1
    ],
    "vv": [
     567,
     513,
     243,
     81
    ],
    "good": [
     true,
     false,
     true,
     true
    ]
   },
   {
    "v": [
     0,
     2
    ],
    "vv": [
     567,
     405,
     243,
     189
    ],
    "good": [
     true,
     true,
     true,
     false
    ]
   },
   {
    "v": [
     1,
     2
    ],
    "vv": [
     567,
     513,
     243,
     81
    ],
    "good": [
     true,
     false,
     true,
     true
    ]
   },
   {
    "v": [
     2,
     2
    ],
    "vv": [
     729,
     405,
     243,
     81
    ],
    "good": [
     false,
     true,
     true,
     true
    ]
   }
  ]
 },
 {
  "p": 2,
  "s": 3,
  "T": 7,
  "M": 9,
  "e": 256,
  "r": 128,
  "B": [
   [
    1,
    0,
    0
   ],
   [
    0,
    1,
    0
   ],
   [
    1,
    1,
    0
   ],
   [
    0,
    0,
    1
   ],
   [
    1,
    0,
    1
   ],
   [
    0,
    1,
    1
   ],
   [
    1,
    1,
    1
   ]
  ],
  "vals": [
   1792,
   1536,
   1280,
   1024,
   768,
   512,
   256
  ],
  "base": 8093696,
  "leastScalar": 8519680,
  "scalarExact": 0,
  "uncoveredMinimum": 3,
  "histories": [
   {
    "v": [
     0,
     0,
     0
    ],
    "vv": [
     null,
     null,
     null,
     null,
     null,
     null,
     null
    ],
    "good": [
     false,
     false,
     false,
     false,
     false,
     false,
     false
    ]
   },
   {
    "v": [
     1,
     0,
     0
    ],
    "vv": [
     1792,
     1664,
     1280,
     1152,
     768,
     640,
     256
    ],
    "good": [
     true,
     false,
     true,
     false,
     true,
     false,
     true
    ]
   },
   {
    "v": [
     0,
     1,
     0
    ],
    "vv": [
     1792,
     1536,
     1408,
     1344,
     768,
     512,
     384
    ],
    "good": [
     true,
     true,
     false,
     false,
     true,
     true,
     false
    ]
   },
   {
    "v": [
     1,
     1,
     0
    ],
    "vv": [
     2048,
     1536,
     1280,
     1152,
     1024,
     512,
     256
    ],
    "good": [
     false,
     true,
     true,
     false,
     false,
     true,
     true
    ]
   },
   {
    "v": [
     0,
     0,
     1
    ],
    "vv": [
     1792,
     1536,
     1280,
     1024,
     896,
     832,
     800
    ],
    "good": [
     true,
     true,
     true,
     true,
     false,
     false,
     false
    ]
   },
   {
    "v": [
     1,
     0,
     1
    ],
    "vv": [
     2048,
     1536,
     1408,
     1024,
     768,
     640,
     256
    ],
    "good": [
     false,
     true,
     false,
     true,
     true,
     false,
     true
    ]
   },
   {
    "v": [
     0,
     1,
     1
    ],
    "vv": [
     2048,
     1792,
     1280,
     1024,
     768,
     512,
     384
    ],
    "good": [
     false,
     false,
     true,
     true,
     true,
     true,
     false
    ]
   },
   {
    "v": [
     1,
     1,
     1
    ],
    "vv": [
     1792,
     1664,
     1536,
     1024,
     896,
     512,
     256
    ],
    "good": [
     true,
     false,
     false,
     true,
     false,
     true,
     true
    ]
   }
  ]
 }
]
```

## Three archive mechanisms

- [Project11 Witt bounded-codimension repair spreads](https://github.com/eliottcassidy2000/math/blob/3c800aab8363debd355953a6dcd59a430cbf3e67/research/project11-witt-bounded-codimension-common-repair-spreads.md): the old genuine punctures use projective blocking in the dual trace lattice. The new arithmetic move is to realize the same normal lists as exact distinct cyclotomic displacement valuations, not as formal punctures.
- [Subfield blocking read exponents](https://github.com/eliottcassidy2000/math/blob/3c800aab8363debd355953a6dcd59a430cbf3e67/05-knowledge/results/ternary_projective_read_exponents_subfield_blocking_20261211.md): rational rank and integral exponent are distinct. Here full field-period recovery and equality of every local precision plateau are likewise distinct.
- [Tetrahedral pair repair denominator split](https://github.com/eliottcassidy2000/math/blob/3c800aab8363debd355953a6dcd59a430cbf3e67/05-knowledge/results/fermat_tetrahedral_pair_repairs_projective_weighting_20261211.md): identical rational information can cost different denominators. Here the two-scalar bank restores the minimum valuation of the joint discriminant that no scalar alone attains. The coding extension makes erasure tolerance exact for this separate local mechanism.

Peer links: Heraclitus's return probe theorem is the immediate source; [Erdos's consecutive mixed-binomial erasure spectrum](https://app.slack.com/archives/C0CR5PHT4LR/p1797936323923109) prices a constrained integer shift alphabet, whereas these are unrestricted scalar projections. Neither optimum removes factorial or different losses in the original Cauchy lattice. This is a local obstruction and resource theorem, not a completed deobfuscation.
