# Degree nine: two full-period packets already rule out every five-read bank

For binary rank three in degree nine, the [Sidon-or-coset bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/102f198af478b6524bf0a43ce4d8184245d6ea9f/notes/project11-frobenius-lines-sidon-or-subfield-exact-banks.md) gives six reads sufficient against two erasures for full projective period. [Littlewood's independent result](https://github.com/eliottcassidy2000/math/blob/459215bc08532f752b7dc83069bdd8b444c5535d/research/project11_binary_degree9_full_period_exact_frobenius_bank.md) proves six necessary by covering all seven nonprogression translation classes. **Two packets suffice for the lower bound**, and the finite census gives each individual mask type. There is no assumption that these model coefficient spaces are selected by the released proof.

## The two-packet obstruction and exact census

Use the field F_2[T]/(T^9+T^4+1); T has all 511 nonzero polynomial representatives as successive powers. An integer below 512 encodes polynomial coefficients with the constant as its lowest bit. Two normalized coefficient bases (1,12,180) and (1,8,480) have full projective period and dependent triples {0,1,3} and {0,1,4}, respectively. All translates inherit the corresponding dependence. Every five-subset of Z/9 contains a translate of one of these two triples. The short replay checks all 126 five-sets, not a probabilistic sample. Both families are necessary in this two-packet certificate; either family by itself misses some five-sets. In fact no single full-period packet rules out all the five-sets, by the census below.

A rank-three space can be normalized to contain 1. There are 10,795 such spaces, of which just one is the cubic subfield (and is excluded for full projective period). The full normalized census:
- 9,282 have all triples independent.
- 1,386 have just the subgroup-coset family {0,3,6} dependent.
- For each of six other translation families, 21 have exactly that family dependent. Representatives are {0,1,3}, {0,2,3}, {0,1,4}, {0,3,4}, {0,2,5}, {0,3,5}.

No normalized space in the full-period class has two bad families. Each scalar orbit in that class has size 511 (a proper scalar stabilizer of size seven would make the space a line over F_8) and contributes exactly seven normalized representatives. Thus the three census rows give 1,326 generic scalar orbits, 198 subgroup-coset orbits, and three orbits for each of the other six families.

## Analytic confirmation for one family

For the family {0,1,3}, a rank-three space's subspace polynomial is T^8+aT²+bT. If a=0 it is a cubic-subfield line; otherwise choose the unique scalar normalizing a to 1, since exponent 6 is invertible modulo 511. Reduce T^512 using T^8=T²+bT. Writing C=b^16+b^4 and D=1+b^18, the reduced coefficients of T⁴,T²,T are C⁴+b⁴, D⁴+b²C⁴, bD⁴. Equality to T on all eight roots forces C=b, D⁴=b⁶, and b⁷=1. These are exactly the three nonzero b in F_8 with b^4+b²+b=0: they satisfy b³+b+1=0, from which D⁴=b⁶ follows. Conversely each gives a separable polynomial dividing T^512−T and hence a full-period space. This proves, without the census, the count of three scalar orbits for this family. The other rows of the table are exact finite checks, not inferred by multiplication of exponent labels.

## Replay

```js
const mod=0x211; // T^9+T^4+1
const mul=(a,b)=>{let s=0;for(;b;b>>=1){if(b&1)s^=a;a<<=1;if(a&512)a^=mod;}return s;};
const F=Array.from({length:512},(_,a)=>{const s=[a];for(let i=1;i<=9;i++)s.push(mul(s.at(-1),s.at(-1)));return s;});
if(F.some((s,i)=>s[9]!==i))throw Error("field");
const pc=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
const ids=m=>Array.from({length:9},(_,i)=>i).filter(i=>(m>>i)&1);
const rot=(m,s)=>((m<<s)|(m>>(9-s)))&511;
const O=[];for(let m=0;m<512;m++)if(pc(m)===3&&!O.some(A=>A.includes(m)))O.push([...new Set(F[0].slice(0,9).map((_,j)=>rot(m,j)))]);
const seen=new Set(),spec=[],patterns={};let U=0;
for(let a=2;a<512;a++)for(let b=2;b<512;b++){
 if(a===b||(a^1)===b)continue;
 const v=[0,1,a,a^1,b,b^1,a^b,a^b^1].sort((x,y)=>x-y).join();
 if(seen.has(v))continue;seen.add(v);
 if(F[a][3]===a&&F[b][3]===b)continue;
 let m=0;for(let i=0;i<O.length;i++){
  const [x,j,k]=ids(O[i][0]);
  if(mul(F[a][j]^F[a][x],F[b][k]^F[b][x])===mul(F[a][k]^F[a][x],F[b][j]^F[b][x])){m|=1<<i;spec[i]??=[a,b];}
 }
 U|=m;patterns[m]=(patterns[m]||0)+1;
}
let good=[];for(let m=0;m<512;m++)if(pc(m)===5&&O.every((S,i)=>!(U>>i&1)||S.every(t=>(t&m)!==t)))good.push(ids(m));
console.log({size:seen.size,patterns,detail:O.map((S,i)=>[ids(S[0]),spec[i]]),good});
let xc=1,period=0;
do{xc=mul(xc,2);period++;if(period>511)throw Error("field");}while(xc!==1);
if(period!==511||good.length!==0)throw Error("period or universal five-set");
for(let m=0;m<512;m++)if(pc(m)===5&&![...O[1],...O[3]].some(a=>(a&m)===a))
 throw Error("two-witness coverage");
```

Archive parallels: [Sidon packing as a marked additive restriction](https://github.com/eliottcassidy2000/math/blob/22558469feb6736753c3ada9c92961c21c06acfd/01-canon/theorems/THM-446-sidon-additive-relation-ladder-and-the-dyadic-hard-core-of-erdos-64.md), [Cartesian products whose graph invariants obey different aggregation laws](https://github.com/eliottcassidy2000/math/blob/dc0c562bbbd16bc259a5152cf464329dc08d4754/05-knowledge/results/cartesian_product_trichotomy_monad_s2.out), and [an Apéry half-period congruence that does not identify a full orbit](https://github.com/eliottcassidy2000/math/blob/afd2430733dede632aac3ba65c984caf1030e59d/01-canon/theorems/THM-4669-cooper-s7-and-apery-numbers-agree-at-the-half-period-modulo-p-squared.md). This note concerns only the fixed-prime observation problem.
