# Partial Frobenius descent without saturation, and a rank-three erasure split

Keep the fixed input and named coefficient slots of [Project 11's coefficient-functional descent](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120). This extends the [saturated phase formula](https://github.com/eliottcassidy2000/math/blob/70933099acb1ad4cb7ac203e65cc8cb405fe84ac/research/project11_saturated_frobenius_phases_exact_descent_and_read_budget.md) and answers the rank-three variant of the [rank-two erasure calculation](https://github.com/eliottcassidy2000/math/commit/66b1bba29e78633ba0dbf66b25b2e4d08cd017ac). These are finite tests of a supplied witness and read protocol, not new source output or a cross-prime lift.

## Exact core, arbitrary phase ranks

Let U be the L-span of any supplied Frobenius reads, where L=F_(p^e), d=dim_L U, and σ is coefficientwise p-Frobenius. Put I_k=intersection of U,σU,…,σ^(k−1)U. The largest subspace of U stable under σ is I_min(e,d+1). Indeed I_(k+1)=I_k intersect σI_k; a single equality implies stability by equal dimensions, whereas every strict step loses at least one dimension. The canonical reduced row-echelon basis of the stable core lies over F_p, since the stable space has the same RREF after applying σ. The F_p-combinations of those rows are exactly U∩F_p^s, the partial prime-field descent space. The argument uses neither disjoint phases nor equal phase ranks. The d+1 horizon is sharp when d+1 consecutive conjugates of the witness are independent and U contains the first d: I_k then consists of the span of copies k−1 through d−1, until the intersection is zero.

Taking annihilators turns the intersections into row sums. Double a block using I_(2k)=I_k intersect σ^k I_k and combine the binary blocks of min(e,d+1); this uses O(log(2+d)) subspace intersections and known-row Frobenius operations. The doubling uses no new witness reads from the source. Retain the actual coefficient space: rank and return period alone do not determine the core of arbitrary samples. In the saturated case this agrees with the phase-zero intersection after the direct-sum split. The [semilinear trace continuation ledger](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/semilinear-trace-continuation-state.md) similarly distinguishes a retained state from a count, but concerns integral precision and ramification; that theorem is not used here.

## Same rank and period; two-erasure capacity five versus six

Use binary coefficients in F_256 = F_2[A]/(A⁸+A⁴+A³+A+1) and the coefficient packets h_good=(1,A,A²) and h_bad=(1,A,B), with B=0xbc in the polynomial basis (A⁷+A⁵+A⁴+A³+A²), a root of B²+B+1. The named slots can be any three distinct monomials of one degree. A has degree eight, so both packets have Frobenius period eight, and the three entries of each are independent over F_2. The latter uses B∈F_4−F_2 and A∉F_4.

In h_good, any three distinct copies form a Vandermonde matrix on the three distinct conjugates of A; hence **every** five-read bank survives any two erasures, and four is dimensionally too short. In h_bad, pick any five distinct copies; at least three have the same exponent parity. In just that parity B is constant, so those three copies have rank at most two. Erasing the other two defeats a five-read bank. The optimal larger bank follows from the parity counts below.

A triple containing both phases is independent: subtract the two rows from its repeated phase, leaving a nonzero A-coordinate and no other coordinate; the two distinct B-coordinates then certify the other pivots. A triple in one phase is dependent. Thus a bank of m distinct copies tolerates t erasures iff m−t≥3 and **both phase counts exceed t** (provided one interprets success here as retaining full rank three). In particular at t=2 the minimum is six, three in each parity, versus five for h_good. This is a different failure mechanism from rank two: it is not captured by the common order-eight clock. [Marked pivot normalization](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/field-descent-normalization-of-a-marked-pivot.md) and [Hermite puncturing](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/heraclitus_split_budget_to_hermite_puncture_20261215.md) also keep the names of lost rows, but here the binary phase determines the loss of a linear dependence.

**Verification of the all-budget test.** using m−t≥3, a failure occurs when t erasures can eliminate an entire phase, not merely when some dependent triple exists. For five reads at t=2 the two descriptions coincide. For six reads with three per phase, no two erasures can eliminate a phase, and the four survivors contain a mixed triple. For the full eight the budget is t≤3, despite its dependent triples. The examples are model packets and not claimed outputs of the source construction.

Below: 61,425 independent checks of the arbitrary-read stable-core identity over F_16 against all base-field vectors, including unsaturated phases.

```js
const mul=(a,b)=>{let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&16)a^=19;}return s;};
const power=(x,n)=>{let a=1;while(n-- >0)a=mul(a,x);return a;};
function rref(rows,s){
 let A=rows.map(x=>x.slice()),p=[];
 for(let i=0;i<s;i++){
  let j=p.length,k=A.findIndex((x,a)=>a>=j&&x[i]);if(k<0)continue;
  [A[j],A[k]]=[A[k],A[j]];
  const q=power(A[j][i],14);A[j]=A[j].map(x=>mul(x,q));
  for(let k=0;k<A.length;k++) if(k!==j&&A[k][i]) {
   const f=A[k][i];A[k]=A[k].map((x,a)=>x^mul(f,A[j][a]));
  }
  p.push(i);
 }
 return [A.slice(0,p.length),p];
}
const nulls=(A,s)=>{
 const [M,P]=rref(A,s),out=[];
 for(let i=0;i<s;i++)if(!P.includes(i)){
  const v=new Array(s).fill(0);v[i]=1;P.forEach((j,k)=>v[j]=M[k][i]);out.push(v);
 }
 return out;
};
const frob=(A,k)=>A.map(row=>row.map(x=>power(x,2**(k%4))));
function withBound(U,s,d){
 let K=nulls(U,s),x=d,blocks=0,R=[],offset=0,step=1;
 for(;x;x>>=1,step*=2){
  if(x&1){R=rref([...R,...frob(K,offset)],s)[0];offset+=step;blocks++;}
  if(x>>1){K=rref([...K,...frob(K,step)],s)[0];blocks++;}
 }
 return [nulls(R,s),blocks];
}
let cases=0;
for(let k=1;k<4096;k++){
 let h=[k&15,(k>>4)&15,(k>>8)&15],s=3;
 for(let m=1;m<16;m++){
  const U=rref(Array.from({length:4},(_,i)=>i).filter(i=>m>>i&1).map(i=>frob([h],i)[0]),s)[0];
  let d=U.length, [C]=withBound(U,s,d+1), n=0;
  for(let a=0;a<8;a++){
   let v=[a&1,a>>1&1,a>>2&1];
   n+=rref([...U,v],s)[0].length===d;
  }
  if(2**C.length!==n||C.some(row=>row.some(x=>x>1)))throw Error('wrong descent');
  cases++;
 }
}
console.log(cases);

```
