# The bad binary half-cube has an all-prime signed lift

The [automatic-lift obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/29114c31f5b5dd55a0ac9a88c2c26760466c6095/abstract-concepts/robust-integral-lattice-all-rank-griesmer-via-simplex-gap.md#a-much-earlier-automatic-lift-cutoff-from-binary-slack) uses the 16-column rank-five bank of odd-weight binary vectors. Its ordinary zero-one lift fails over F₃ with margin six rather than eight. But **changing signs alone repairs the exact same binary support**. No extra columns, changes of support, or CRT-scale coefficients are necessary: the bank below has margin eight over every prime, attaining the binary optimum of 16.

This distinguishes lifting an unchanged integer representative from lifting the same mod-two geometry. It does not claim every binary bank admits a signed lift.

## Exhaustive all-prime certificate

The rows listed here are the sixteen column vectors, printed transposed for ease of copying. Over F₂ they are exactly the odd-weight half-cube, whose homogeneous hyperplanes retain at least eight vectors outside. There are 2,688 nonsingular five-column minors mod 2. Their integer determinant magnitudes lie in {1,3,5,7,9,11}, so every such minor stays nonsingular outside the four possible exceptional odd primes. For those four primes directly test a normalized representative of every hyperplane functional. This suffices for **all** primes, not merely the primes tested numerically.
```js
const A=[[1,0,0,0,0],[0,1,0,0,0],[0,0,-1,0,0],[-1,1,-1,0,0],[0,0,0,1,0],[1,1,0,1,0],[1,0,-1,-1,0],[0,-1,1,-1,0],[0,0,0,0,1],[-1,-1,0,0,-1],[-1,0,-1,0,1],[0,1,1,0,1],[-1,0,0,1,-1],[0,-1,0,-1,-1],[0,0,1,1,1],[1,1,-1,-1,1]];
function det(a){const n=a.length,t=a.map(x=>x.map(BigInt));let d=1n,s=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!t[j][i])j++;if(j===n)return 0n;if(j!==i){[t[j],t[i]]=[t[i],t[j]];s=-s;}const p=t[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)t[r][c]=(t[r][c]*p-t[r][i]*t[i][c])/d;
for(let r=i+1;r<n;r++)t[r][i]=0n;d=p;}return s*t[n-1][n-1];}
const U=[];function go(k,a){if(a.length===5){let x=det(a.map(i=>A[i]));if(x%2n!==0n)U.push(x<0n?-x:x);return;}for(let i=k;i<=16-(5-a.length);i++)go(i+1,[...a,i]);}go(0,[]);
const S=[...new Set(U)].map(Number).sort((a,b)=>a-b);
if(U.length!==2688||S.join()!=='1,3,5,7,9,11')throw Error('minor census');
for(const p of [3,5,7,11])for(let j=0;j<5;j++)for(let k=0;k<p**(4-j);k++){
 const a=Array(5).fill(0);a[j]=1;let q=k;
 for(let i=j+1;i<5;i++){a[i]=q%p;q=(q-a[i])/p;}
 let escape=0;
 for(const x of A)if(x.reduce((s,v,i)=>s+v*a[i],0)%p)escape++;
 if(escape<8)throw Error('bad prime hyperplane');
}
```

The binary margin also follows directly: each form independent of the defining parity form splits its affine half-space into two equal sets; the parallel form is one everywhere there. After deleting seven lines every binary bank of that size retains a binary basis, so the nonexceptional-prime argument transfers every required deletion at once. The Griesmer lower bound for binary dimension five and distance eight is 8+4+2+1+1=16, showing exactness.

The signed lift gives a common marked lattice bank. It does not show that unsigned binary multiplicity vectors automatically lift at this margin, and it does not give a height estimate for arithmetic sections.
