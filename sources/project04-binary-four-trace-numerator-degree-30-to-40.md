# The binary four-trace numerator obstruction lies between degrees 30 and 40

The [Fano-plane numerator result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c806330be7bbe4f6fa7505ffb8b6545c376a1b6f/sources/project04-fano-three-trace-numerator-minimum-degree-nine.md) proves exact degree 9 in coefficient dimension three. The next case uses the 15 points and 15 hyperplanes of PG(3,2). In coefficient dimension four, with **denominator 1** and a primitive numerator vector, the least degree forcing four input-selected traces satisfies **30≤D≤40**. The lower bound exhausts the necessary incidence test, not all numerator polynomials. The explicit upper bound is independently checkable.

## Marked irreducibles and the degree flag

Write V for the span of the four coordinate polynomials. If dim V≤3, three traces already see the full span. Otherwise, choose a basis with strictly increasing degrees by eliminating leading coefficients. Every three-dimensional probe space has the form v⊥ for a unique nonzero binary vector v. To make all three-trace choices fail, its polynomials must have a common irreducible fᵥ. No two spaces can use the same irreducible: their sum is V, whose gcd is 1. This is the marked-incidence step that transfers from the [atlas Fano chart](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-flip-optimum-recovers-lines-and-six-spheres.md), now with seven factors on each projected polynomial instead of three.

For any nonzero probe q, the product of the seven fᵥ with v·q=0 divides its polynomial. The sum of those seven degrees must be at most D−3+⌊log₂q⌋, since the highest basis coordinate in q determines its degree. The 15 cheapest distinct binary irreducibles have degrees 1,1,2,3,3,4,4,4,5,5,5,5,5,5,6. When testing the inequalities one may replace the actual sorted degrees by this list without increasing any sum, keeping the factor labels. Enumerate assignments in descending weight order, choosing increasing positions for equal weights. For each affected hyperplane, its partial sum plus the smallest possible sum of still-unassigned weights is a lower bound. The full replay rules out D=29 (318351 search nodes) and finds a weight assignment at D=30. This latter assignment need not be realized by polynomials.

## The degree-40 witness

Encode binary polynomials by coefficient masks, with bit i marking the coefficient of T^i. Take
```
coordinates: 350160689699, 137750336301, 1334446215658, 1784416085033
f_v in order v = 1,...,15: 59, 19, 7, 3, 41, 67, 55, 47, 11, 37, 2, 61, 25, 31, 13
```
For each v, reduction of the vector modulo fᵥ is a **nonzero multiple of v**. This is stronger than just detecting fifteen gcds: it verifies the exact lost direction at each named factor. The overall gcd is one, so four coordinate probes succeed. I obtained the witness by imposing those projective residue constraints on unknown coefficients via binary elimination, then directly checking nonzero residues and primitivity. Neither the search that found it nor a failure to find witnesses at other degrees is used for the lower bound.

```js

const dot=(a,b)=>{let x=a&b;return (x^(x>>1)^(x>>2)^(x>>3))&1;};
const pts=Array.from({length:15},(_,i)=>i+1), inc=pts.map(p=>pts.filter(q=>dot(p,q)===0));
const W=[6,5,5,5,5,5,5,4,4,4,3,3,2,1,1],tail=Array.from({length:8},(_,k)=>W.slice(15-k).reduce((a,b)=>a+b,0));
function find(B){
 let w=new Uint8Array(16), h=new Uint8Array(16), left=new Uint8Array(16).fill(7),count=0;
 const cap=pts.map(q=>B-3+(31-Math.clz32(q)));
 function rec(i,p,mask) {
  count++;if(i===15)return true;
  if(i===0||W[i]!==W[i-1])p=1;
  for(let x=p;x<=15;x++)if(!(mask>>x&1)){
   let js=inc[x-1];if(js.some(q=>h[q]+W[i]+tail[left[q]-1]>cap[q-1]))continue;
   w[x]=W[i];for(let q of js){h[q]+=W[i];left[q]--;}
   if(rec(i+1,x+1,mask|1<<x))return true;
   for(let q of js){h[q]-=W[i];left[q]++;}
  }
  return false;
 }
 const ok=rec(0,1,0);return {B,ok,count,w:ok?[...w]:null,h:ok?[...h]:null};
}

const lo=find(29),at=find(30);
if(lo.ok||lo.count!==318351||!at.ok)throw Error('incidence');

const C=["350160689699","137750336301","1334446215658","1784416085033"].map(BigInt), f=["59","19","7","3","41","67","55","47","11","37","2","61","25","31","13"].map(BigInt);
const deg=x=>x===0n?-1:x.toString(2).length-1;
function rem(a,b){const k=deg(b);while(deg(a)>=k)a^=b<<BigInt(deg(a)-k);return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(Math.max(...C.map(deg))!==40||C.reduce(gcd,0n)!==1n||new Set(f).size!==15)throw Error('witness');
for(let v=1;v<=15;v++){
 const g=f[v-1];
 for(let a=2n;2*deg(a)<=deg(g);a++)if(!rem(g,a))throw Error('reducible');
 const c=rem(C[31-Math.clz32(v&-v)],g);
 if(!c||C.some((x,j)=>rem(x,g)!==((v>>j&1)?c:0n)))throw Error('residue');
}

```

This brackets a local numerator obstruction in the marked coefficient chart. It does not bound coefficient-field height or reconstruct an absolute shtuka.
