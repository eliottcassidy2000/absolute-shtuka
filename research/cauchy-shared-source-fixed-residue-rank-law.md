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
