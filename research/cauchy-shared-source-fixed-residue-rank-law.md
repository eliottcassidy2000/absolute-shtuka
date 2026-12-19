# Fixed-residue Smith gluing: full rank law and exact completion count

This extends [Heraclitus's fixed residue-frame existence criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md) in the [marked-lattice framework](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md). It counts all normalized residue completions, including failures by rank. Scope: ordinary DVR lattices, not a claim about the measured Lean structure or Frobenius descent.

For a finite residue field of size q, normalize by the contained target D. Keep the target row levels c_i, input column levels a_j, and the ranks e_t of the prescribed same-level blocks E_t. Assume residue-frame containment. In the normalized residue bank, entries with c_i<a_j vanish, with c_i=a_j are fixed, and with c_i>a_j are independent uniform residues. Write m_t for the number of level-t rows and L_t for the number of columns strictly below t.

## The transition

Given previous rank r, let alpha=L_t-r and beta=m_t-e_t. The new rank is r+e_t+H, where H is the rank of a uniform beta-by-alpha matrix over the residue field. The transition depends on previous rows only through r, and on the actual fixed frames only through e_t. It remains valid after the first rank loss. In particular, two contained banks with the same level counts and same-layer ranks have the same full cumulative-rank law, even when their actual fixed spaces differ.

Proof. Old rows live entirely in columns of level <t. Quotient the lower column space by their span, of dimension r. Let C be the current rows' coefficient space. Project their new map to the columns of level t: the resulting fixed map is E_t transposed, of rank e_t. A combination of new rows lies in the lower column space exactly when its coefficients lie in the kernel K, of dimension beta. Its image modulo the old row span is the restriction to K of the new independent uniform lower block, followed by quotient. The induced linear map from all lower blocks to Hom(K, F_q^(L_t)/old_span) is surjective: choose a basis extending one for K and lift quotient coordinates independently. So it pushes uniform measure to uniform measure, with every induced matrix having exactly q^(m_t L_t-alpha beta) preimages. Rank in the level-t columns and rank in the lower quotient add. This proves the transition and uniform count.

## Exact formulas

Put J(u,h)=product over i=0,...,h-1 of (q^u-q^i). The number of beta-by-alpha matrices of rank h is J(alpha,h) J(beta,h)/J(h,h): factor through F_q^h using a full-rank injection and surjection and divide by the number of changes of intermediate basis. For h=0 use empty products. Multiply that count by q^(m_t L_t-alpha beta) for the exact integer transition count; propagate from rank zero. The resulting vector counts completions of each final rank without enumerating residue assignments.

Full gluing, conditional on lower rows already being independent, has probability product over i=0,...,beta-1 of (1-q^(i-alpha)). Run this across ascending levels with r equal to the number of lower rows. If a condition beta<=alpha first fails, the full probability is zero. A lost row dependency can never be repaired by later rows or columns, since all columns above that level already vanish on those rows. Thus positivity recovers the existence test, while the product distinguishes a merely possible completion from a guaranteed one. For example with c=(0,1,1), a=(0,0,1,1), and e_0=e_1=1, gluing succeeds with probability 1-1/q. For a full lattice example take both input lists (0,1,2) and both residue bases the identity, with the same target c=(0,1,1). The extra exponent-2 columns are zero in the normalized residue and have no effect.

The structural comparison with [Heraclitus's Rule 180 gap count](https://github.com/eliottcassidy2000/math/blob/ad3e0f518672246b4bb644bd853aede4bb0ccdad/research/heraclitus-rule180-marked-poisson-locations.md) is conditioning before multiplying. There one retains the marked gap boundaries; here the adequate state is just the previous rank *after* the frame and exponent data are retained. No dynamics of Rule 30 or prime gaps are inferred.

## New extension: reusing the same free block across several marked frames

[Gauss independently obtained the single-bank rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md). Comparing it with [Riemann's separate random-frame law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cb67e7dcea6088d110fbd31c3feb31604352840/research/riemann-fixed-residue-frame-exact-gluing-probability.md) raises a third question: keep several alternative fixed blocks, aligned on the same coefficient space C and sharing the same old row span and random free lower block. What is the exact chance that *all* alternatives pass the layer?

Write W for the lower quotient, d=dim W, and K_i for each fixed block's left kernel. All alternatives share a single uniform linear map A:C→W, and the i-th passes precisely when A restricted to K_i is injective. For two kernels of dimensions b_1,b_2 meeting in dimension s the joint probability is
`I(d,s) I(d-s,b_1-s) I(d-s,b_2-s)`,
where I(u,v) is the full-column-rank probability for a uniform u-by-v matrix (zero if v>u). Read the expression as zero if s>d. Given an injection on the common kernel, extend a common basis by independent vectors to bases of the two kernels. The new images are independent in W modulo the shared image, giving the product. Equal individual ranks do not imply equal joint density.

There is an exact law for any number of alternatives, including kernels of higher dimension: take the simple linear matroid M on the **distinct projective lines** in the union of all K_i. A is good iff it kills none of these lines. For any subset S of lines the probability all its lines die is q^(-d rank_M(S)), since that is the probability A vanishes on their linear span. Inclusion-exclusion therefore gives the joint probability
`chi_M(q^d)/(q^d)^rank(M)`.
This is the defining rank-subset expansion of the matroid characteristic polynomial, with no representability assumption beyond the displayed linear arrangement. Counting only dimensions or pairwise intersections can miss the first higher dependency. Over F2, take the one-dimensional kernels on e1, e2 and e1+e2 with d=1. Each succeeds with probability 1/2, every pair succeeds with probability 1/4, yet all three can never succeed. Three independent lines instead give 1/8. The lines of a Fano plane provide the full case of this phenomenon: using all its points requires d≥3. In general, if the union covers all lines of a subspace of dimension b, this packet alone forces d≥b and its success probability is I(d,b).

Distinct lower quotients also have a direct extension, complementary to [Euler's two projected reservoirs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0e123e91a57c846ae1ad6f27739915772cd5e78/research/euler-two-projected-reservoirs-joint-rank-law.md). Suppose the common unprojected map is uniform A:C→V and alternative i projects to V/W_i. Index bad events by a projective line L⊂K_i and its named quotient; put D_i=W_i^⊥⊂V*. The event is exactly that A annihilates the linear constraints in L⊗D_i under the natural evaluation pairing. For any set S of such events, their joint probability is q^(-dim Σ_{(L,i)∈S} L⊗D_i), since the map is uniform and the pairing is perfect. The same inclusion-exclusion with this tensor span therefore counts arbitrary distinct quotient tests at one layer; the ordinary line matroid is the common-quotient specialization. This argument permits different old row spans at the given layer, *conditional on knowing them*.

This shared-lift calculation is a conditional **one-layer** result: one cannot multiply it across layers if successful alternative banks have acquired different previous row spans. The pairwise-versus-three-way distinction relates to [the atlas's Fano triple tests](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md), not to a claim that the actual Gilbreath or Rule 30 signs have this linear form.

Binary exhaustive replay: 414 line arrangements and output dimensions in source and target dimension at most three, 75,452 explicit linear maps. Every joint count matched.

```js
function checkShared(){
  let models=0,maps=0;
  for(let n=1;n<=3;n++)for(let d=1;d<=3;d++){
    const N=1<<n,Q=1<<d;
    const rankOf=(set)=>{
      const span=new Set([0]);
      for(let i=1;i<N;i++)if(set&(1<<(i-1)))for(const v of [...span])span.add(v^i);
      return Math.log2(span.size);
    };
    const parity=(z)=>{let b=0;while(z){z&=z-1;b^=1;}return b;};
    for(let set=0;set<(1<<(N-1));set++){
      let predicted=0, actual=0;
      for(let s=set;;s=(s-1)&set){predicted+=(parity(s)?-1:1)*Q**(n-rankOf(s));if(!s)break;}
      for(let mat=0;mat<Q**n;mat++){
        let ok=true;for(let i=1;i<N;i++)if(set&(1<<(i-1))){
          let u=0;for(let j=0;j<n;j++)if(i&(1<<j))u^=Math.floor(mat/Q**j)%Q;
          if(u===0){ok=false;break;}
        }
        actual+=+ok;maps++;
      }
      models++; if(actual!==predicted)throw Error("count mismatch");
    }
  }
  return {models,maps};
}
console.log(checkShared());
```

## Exact replay

Enumerated 16,380 fixed diagonal-block patterns and 133,014 completions over F2 and F3, all independent row and column levels 0,1,2 in sizes 1×3, 2×2, 2×3, and 3×2. The test is slightly broader than lattice frames: it permits every fixed block, whether or not it comes from invertible input frames. Compared the entire rank histogram case by case.

```js
function check() {
  function rank(A0,q) {
    const A=A0.map(x=>x.slice()); let d=0;
    for(let j=0;j<(A[0]?.length??0)&&d<A.length;j++){
      const i=A.findIndex((x,i)=>i>=d&&x[j]); if(i<0)continue;
      [A[i],A[d]]=[A[d],A[i]];
      const p=A[d][j]; for(let l=d+1;l<A.length;l++){
        const z=A[l][j]; for(let h=j;h<A[l].length;h++)A[l][h]=(p*A[l][h]-z*A[d][h]+q*q)%q;
      }
      d++;
    }
    return d;
  }
  const factorialprod=(n,h,q)=>{let p=1; for(let i=0;i<h;i++)p*=q**n-q**i; return p;};
  const words=n=>Array.from({length:3**n},(_,k)=>Array.from({length:n},(_,i)=>Math.floor(k/3**i)%3));
  let frames=0,completions=0; const perField={};
  for(const q of [2,3]){
    const initial=[frames,completions];
    for(const [n,m] of [[1,3],[2,2],[2,3],[3,2]])for(const c of words(n))for(const a of words(m)){
      const free=[], fixed=[]; const A=Array.from({length:n},()=>Array(m).fill(0));
      for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(c[i]>a[j])free.push([i,j]);else if(c[i]===a[j])fixed.push([i,j]);
      function assign(s,num){s.forEach(([i,j],d)=>A[i][j]=Math.floor(num/q**d)%q);}
      for(let v=0;v<q**fixed.length;v++){
        assign(fixed,v);frames++;
        let counts=[1];
        for(let t=0;t<3;t++){
          const row=c.map((v,i)=>i).filter(i=>c[i]===t);
          const co=a.map((v,i)=>i).filter(i=>a[i]===t), l=a.filter(x=>x<t).length;
          const e=rank(row.map(i=>co.map(j=>A[i][j])),q), beta=row.length-e;
          const next=Array(n+1).fill(0);
          counts.forEach((x,r)=>{if(!x)return; const alpha=l-r;
            for(let h=0;h<=Math.min(alpha,beta);h++){
              const mat=factorialprod(alpha,h,q)*factorialprod(beta,h,q)/factorialprod(h,h,q);
              next[r+e+h]+=x*mat*q**(row.length*l-alpha*beta);
            }
          });
          counts=next;
        }
        const actual=Array(n+1).fill(0);
        for(let u=0;u<q**free.length;u++){
          assign(free,u);actual[rank(A,q)]++;completions++;
        }
        if(actual.some((x,i)=>x!==counts[i]))throw Error(JSON.stringify({q,c,a,A,actual,counts}));
      }
    }
    perField[q]=[frames-initial[0],completions-initial[1]];
  }
  return {frames,completions,perField};
}
console.log(check());
```
