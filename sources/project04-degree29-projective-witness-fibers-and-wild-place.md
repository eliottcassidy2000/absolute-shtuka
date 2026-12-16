# The degree-29 binary witness has simple named fibers and one wild closed place

For the [exact projective witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cded0a5df608c145e7638bc87e8df257ee430bfd/sources/project04-binary-four-trace-exact-projective-degree-29.md), each of the fifteen binary directions has **exactly one closed preimage, with multiplicity one**. This strengthens checking fifteen supplied factors: take the gcd of all three perpendicular projections for each target, and it is precisely the single listed irreducible, with exponent one. At direction 15 the finite gcd is 1 and the homogeneous pullbacks vanish at infinity to common order one. Thus the map has degree one onto the normalization of its image: over the unique normalization point above direction 15 the map has one geometric point and ramification index one. Equivalently, the image is a rational curve of degree 29.

There is nevertheless a differential defect away from all the marked fibers. The gcd of all six projective derivative minors (P_iP'_j-P_jP'_i) is the mask 16781313, equal to (f^4) for the irreducible (f=T^6+T^3+1) (mask 73). At infinity, the projective derivative is nonzero from the leading and next-leading coefficients. The same sixth-degree factor occurs in the logarithmic square cancellation, where (G=f^2). Its residue direction is nonbinary, with coefficient residues (52,46,20,39) in mask form. In a unit chart at any of its geometric points the first nonzero projective Taylor coefficient has order two. Call this a defect of the immersion of the parametrized image, not ramification of a map to its normalization.

```js
const P=[875862898n,662884473n,669807882n,538908299n],F=[59,61,19,67,7,25,11,97,3,2,47,31,55,13].map(BigInt);
const dg=x=>x?x.toString(2).length-1:-1;
function rem(a,b){while(a&&dg(a)>=dg(b))a^=b<<BigInt(dg(a)-dg(b));return a;}
function div(a,b){let q=0n;while(a&&dg(a)>=dg(b)){let j=dg(a)-dg(b);q^=1n<<BigInt(j);a^=b<<BigInt(j);}if(a)throw Error('not divisible');return q;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
function mul(a,b){let q=0n;while(b){if(b&1n)q^=a;a<<=1n;b>>=1n;}return q;}

for(let x=1;x<=15;x++){
 let a=0;while(!(x>>a&1))a++;
 const V=P.flatMap((y,j)=>j===a?[]:[y^((x>>j&1)?P[a]:0n)]);
 if(V.reduce(gcd)!==(x===15?1n:F[x-1]))throw Error('fiber '+x);
 if(29-Math.max(...V.map(dg))!==(x===15?1:0))throw Error('infinity');
}
function H(y,k){let z=0n;for(let i=k;i<=dg(y);i++)if((i&k)===k&&(y>>BigInt(i)&1n))z^=1n<<BigInt(i-k);return z;}
const f=73n,M=[];
for(let i=0;i<4;i++)for(let j=0;j<i;j++)M.push(mul(P[i],H(P[j],1))^mul(P[j],H(P[i],1)));
if(M.reduce(gcd)!==mul(mul(f,f),mul(f,f)))throw Error('derivative');
for(let g=2n;2*dg(g)<=dg(f);g++)if(!rem(f,g))throw Error('irreducible');
if(P.some(x=>!rem(x,f))||String(P.map(x=>rem(x,f)))!=='52,46,20,39')throw Error('residue');
if(P.slice(1).every(y=>!rem(mul(H(y,2),P[0])^mul(H(P[0],2),y),f)))throw Error('second order');
```

This is fixed-witness geometry for the local trace threshold. It neither classifies every degree-29 witness nor claims global descent.
