# Three saturated skipped clocks can leave genuine residue-prime torsion

[Riemann's two-clock theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a55fcd36fdbf1d3a7391cf5df2af4a6f1d1bd40/research/riemann-project03-two-skipped-clocks-graphic-matroid-full-smith.md) identifies the residual packet with a grounded two-shore incidence matrix, whose full Smith profile is graphic. For three clocks one must distinguish a nonunimodular integer minor from a minor divisible by the actual residue prime. The following constructs the latter, and gives its entire weighted residual list.

## Coset realization

Take an odd prime p and three pairwise coprime numbers L_A,L_B,L_C with 2L_AL_BL_C dividing p−1. Use the pivot polygon {1,−1} and its shifts 0,1. For j=A,B,C set w_j=(p−1)/(2L_j) and use extra shifts 2w_j t, t=1,…,k. The shifted residual evaluation is z^(2w_j t)−1 after the two polygon pivots. On the Teichmüller units z=ζ^u, a coset has label u mod L_j and blind label 0. The same factorization and unit Vandermonde as for one clock replace the k columns by indicator columns for k visible occupied cosets. (For distinct occupied residues, differences are units.) This is an integral column change, not just an equality of ranks.

Use an addition chain c₁=1, …, c_k=p^e, where each c_i is c_a+c_b for earlier indices a,b. Assume k<min L_j. Choose visible labels 1,…,k in each shore. Any triple of labels, allowing blind zeros, has a unique CRT address mod L_AL_BL_C. Choose its least nonnegative exponent. It is never a pivot unless all labels vanish. Distinct triples give distinct exponents, hence distinct physical roots. Thus the following exact sparse triple presentation is realizable by actual marks:
- At each i put roots on (i,0,i) and (0,i,i).
- For each addition c_i=c_a+c_b put one root on (a,b,i).
- Put one final root on (k,0,0).

Every visible coset occurs. There are 3k marked nonpivot roots and 3k indicator columns. In the transpose presentation the generators are A_i,B_i,C_i, and the first two kinds of copy relations give B_i=A_i and C_i=−A_i. Each arithmetic relation is then A_a+A_b−A_i=0; the final relation is A_k=0. Integral elimination leaves precisely one cyclic generator A₁ with relation p^e A₁=0. Hence the indicator matrix (and its transpose) has integral Smith diagonal

    1  (3k−1 copies),  p^e.

This does not assert that every three-clock matrix behaves this way. It furnishes explicit counterexamples to a direct maximum-weight-rank deletion rule: rank over characteristic zero is full, yet the packet leaves a positive p-primary factor.

## Residual depths, including unequal depth inputs

For equal pre-packet residual depth d≥e, quotienting by the saturated packet leaves exactly one depth e (zero if d=0). For any positive equal depth the survivor is min(e,d). More generally, to calculate the original nontransposed observation quotient one needs the coordinates of the row generators after column relations. The addition-chain coefficients just described are coordinates in the *transpose* presentation and do not by themselves price arbitrary caps on rows. Here they can be read from the dual back substitution as follows.

Assign a coefficient to each relation (copy rows, addition rows, and terminal row). In the original cokernel these are the images of the three kinds of root generators as multiples of the final-root generator. Start by giving the final-root coefficient 1. For each addition row at i>1, give it the coefficient equal to the total later usage of A_i plus its occurrence in the final relation. Compute backwards; if a=b count both occurrences. For every i, give the (0,i,i) copy row minus the total later usage of B_i; give the (i,0,i) copy row the negative of the sum of the other copy coefficient and the addition row at i (if that row exists). The equations at B_i, C_i and, for i>1, A_i are now exactly zero by construction. The only remaining A_1 equation evaluates to p^e. Thus these coefficients b_r give an explicit surjection onto Z/(p^e) (the final-root coefficient is 1); the known Smith form proves it is an isomorphism. Pre-existing row caps p^(a_r) therefore change the single residual depth to

    min(e, min_r (a_r + v_p(b_r))),

where v_p(0)=∞. This keeps the actual relation names; one cannot substitute the forward addition-chain values for the dual coefficients.

## Two literal fixtures

| residue prime | coset label sizes | w | chain length k | Smith defect |
|---:|:---|:---|---:|:---|
|24841|(20,23,27)|(621,540,460)|19|24841|
|9117077|(127,131,137)|(35894,34798,33274)|105|9117077³|

Binary doubling and optional addition of 1 supplies each chain. The replay trial-divides both p, finds primitive roots, verifies actual finite-field evaluation rank 56 and 314 respectively, compares the CRT incidence to the expected indicator matrix, and computes the exact integral determinants 24841 and −757821405423323535533. Use finite-field representatives in the code to verify support and mod-p rank; the unit Vandermonde and true Teichmüller labels are what identify the integral p-adic lattice.

```js
function fixture(p,L,e,detCheck){
 const P=BigInt(p),N=p-1,kbits=(P**BigInt(e)).toString(2).slice(1);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 if(L.some((l,i)=>N%(2*l)||L.slice(i+1).some(m=>gcd(l,m)!==1)))throw Error('moduli');
 for(let d=2;d*d<=p;d++)if(p%d===0)throw Error('nonprime');
 const w=L.map(l=>N/(2*l)), box=L.reduce((a,b)=>a*b),X=[1n],O=[];
 for(let b of kbits){let i=X.length-1;O.push([i,i]);X.push(X[i]*2n);if(b==='1'){i=X.length-1;O.push([i,0]);X.push(X[i]+1n);}}
 const k=X.length;if(k>=Math.min(...L))throw Error('not enough cosets');
 const R=[];for(let i=1;i<=k;i++)R.push([i,0,i],[0,i,i]);
 for(let i=0;i<O.length;i++)R.push([O[i][0]+1,O[i][1]+1,i+2]);
 R.push([k,0,0]);
 const mod=(a,m)=>((a%m)+m)%m;
 const inverse=(a,m)=>{for(let j=1;j<m;j++)if(a*j%m===1)return j;throw Error('inverse')};
 const address=r=>mod(r.reduce((s,j,i)=>{const m=box/L[i];return s+j*m*inverse(m%L[i],L[i]);},0),box);
 const E=R.map(address);if(E.some(j=>j===0||j===N/2)||new Set(E).size!==3*k)throw Error('pivot collision');
 const power=(a,b)=>{let u=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)u=u*a%p;return u;};
 let ps=[],x=N;for(let j=2;j*j<=x;j++)if(x%j===0){ps.push(j);while(x%j===0)x/=j;}if(x>1)ps.push(x);
 let g=2;while(ps.some(q=>power(g,N/q)===1))g++;
 const W=R.map((r,i)=>L.flatMap((l,j)=>Array.from({length:k},(_,c)=>+(power(g,(E[i]-c-1+N)*2*w[j])===1))));
 const V=R.map((_,i)=>L.flatMap((l,j)=>Array.from({length:k},(_,t)=>mod(power(power(g,E[i]),2*w[j]*(t+1))-1,p))));
 const M=R.map(r=>r.flatMap(v=>Array.from({length:k},(_,j)=>+(v===j+1))));
 if(JSON.stringify(W)!==JSON.stringify(M))throw Error('incidence');
 function rank(B){let A=B.map(a=>a.slice()),r=0;for(let c=0;c<A[0].length;c++){let i=r;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;
   [A[i],A[r]]=[A[r],A[i]];const inv=power(A[r][c],p-2);for(let i=r+1;i<A.length;i++)if(A[i][c]){let f=A[i][c]*inv%p;for(let j=c;j<A[i].length;j++)A[i][j]=mod(A[i][j]-f*A[r][j],p);}r++;}return r;}
 if(rank(V)!==3*k-1||rank(M)!==3*k-1)throw Error('rank');
 let det=null;if(detCheck){const A=M.map(a=>a.map(BigInt)),n=A.length;let s=1n,d=1n;
 for(let i=0;i+1<n;i++){let j=i;while(j<n&&A[j][i]===0n)j++;if(j===n)throw Error('singular');
 if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s;}
 for(let r=i+1;r<n;r++){for(let c=i+1;c<n;c++)A[r][c]=(A[r][c]*A[i][i]-A[r][i]*A[i][c])/d;A[r][i]=0n;}
 d=A[i][i];}
 det=s*A[n-1][n-1];if(det!==P**BigInt(e)&&-det!==P**BigInt(e))throw Error('det');}
 return {p,L,e,k,g,w,det:det?.toString()??null,rank:3*k-1};
}
console.log([fixture(24841,[20,23,27],1,true),fixture(9117077,[127,131,137],3,true)]);
```

## Three archive transfers
- [July order-six modular fork](https://github.com/eliottcassidy2000/math/blob/51745718b768251ba66e469ce18752c4057da789/07-reflections/modular-two-three-v4-order-six-fork-codex-20260727.md): small carriers with the same scalar shadow can have different integral relations; the third clock enables an additive relation a two-shore forest cannot express.
- [Koizumi signed-domino height composition](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/koizumi-signed-domino-composable-height-transfer.md): preserve signed arithmetic through the chart change rather than identify the simpler carrier only over the residue field. The copy relations implement exactly that elimination rule.
- [October S101 valuation lattice vs square classes](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/05-knowledge/results/session101_denominator_connections_20261029/lattices/VALUATION_LATTICE_AND_SQUARE_CLASSES.md): a chart's rational rank and its integral index are genuinely different observables. Here the index can be a power of the *actual* local prime.

Local packet result; no global shtuka or hardness claim.
