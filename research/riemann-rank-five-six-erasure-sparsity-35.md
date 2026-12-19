# A sparsity-optimal universal fifteen-row bank for six erasures in rank five

The [punctured affine cube](https://github.com/eliottcassidy2000/math/blob/04acd93a83fb6143f02b95dfc0a0918daea91e20/research/gauss-rank-five-six-erasure-universal-affine-cube.md) gives the optimal row count, fifteen, when the prime set includes 2. There is also an exact **sparsity optimum**: any such integer generator needs at least 35 nonzero entries, and a bank with exactly 35 works integrally after any six erasures. In the ordinary coordinate basis, no column can use fewer than seven entries: otherwise after deleting its support, the surviving rows would annihilate that coordinate vector even modulo 2.

Use the five successive shifts of the coefficient word

    c = (1,1,1,0,1,1,0,0,1,0,1)

as five columns, padded with zeroes to length fifteen. Explicitly the rows are
```
10000
11000
11100
01110
10111
11011
01101
00110
10011
01001
10100
01010
00101
00010
00001
```
Every column has exactly seven ones, so this meets the sparsity lower bound. Every nine-row subset has 5-minor gcd 1, which proves spanning over Z, hence at all primes. The proof is an exact finite check with only 5,005 survivors, as follows. The count by absolute determinant over all 3,003 maximal minors is 751,1717,380,127,24,4 for values 0 through 5.

```js
const c=[1,1,1,0,1,1,0,0,1,0,1];
const M=Array.from({length:15},(_,i)=>Array.from({length:5},(_,j)=>c[i-j]||0));
function det(A){
 if(A.length===1)return A[0][0];
 return A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
}
function* subsets(n,k,start=0){
 if(k===0){yield [];return;}
 for(let j=start;j<=n-k;j++)for(const I of subsets(n,k-1,j+1))yield [j,...I];
}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let checked=0;
for(const I of subsets(15,9)){
 let d=0;
 for(const J of subsets(9,5)){d=gcd(d,det(J.map(j=>M[I[j]])));if(d===1)break;}
 if(d!==1)throw Error([I,d]);checked++;
}
if(checked!==5005||M.flat().reduce((x,y)=>x+y)!==35)throw Error(checked);
```

The row-count lower bound is the [binary residual argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6abfb32613159585bd96bfc4074311125151ed35/research/riemann-rank-four-four-erasure-universal-eleven-rows.md): distance seven costs at least 7+4+2+1+1=15. Thus this bank simultaneously minimizes row count and number of physical nonzero coefficients, unlike the affine cube which provides a short geometric proof but more nonzero entries. For distinct local row lattices the [CRT synthesis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cda4edad0330ad01da9fcfd8623ed4a18443b01c/research/riemann-primewise-row-combinations-two-erasure-cutoff.md) can use this as a local pattern, though sparsity in the original redundant generators need not be preserved.
