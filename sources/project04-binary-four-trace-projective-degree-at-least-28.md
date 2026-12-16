# Binary four-trace projective threshold: degree at least 28

Allow infinity to be a preimage of one of the 15 binary directions. A primitive binary polynomial quadruple whose extension to \(\mathbf P^1\) realizes all 15 directions still needs degree **at least 28**. This is the projective direction-surjectivity problem; the sharper [affine four-trace bracket 31–37](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b8611b6a65d35796e1e7ad1b645ccb96fc71592/sources/project04-binary-degree-thirty-four-trace-frobenius-dual-reduction.md) concerns the finite-parameter signed ideal and is unchanged.

## Infinity buys one cheap marked place, but not a degree through 27

The three rational places of \(\mathbf P^1_{\mathbf F_2}\) are now available. The cheapest 15 places consist of three degree-one places, one quadratic, two cubics, three quartics and six quintics. Their total degree is 53. Choose one distinct marked place per binary target direction; their homogeneous product \(S\) has degree at least 53. Each marked direction makes seven of the fifteen nonzero binary projections vanish. Those projections are all nonzero polynomials, since the target directions span four dimensions. Thus \(15D\ge 7\deg S\ge371\), forcing the parametrization degree \(D\ge25\).

For \(J=\det(V,V^{[2]},V^{[4]},V')\), the [rank-four tangent proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b8611b6a65d35796e1e7ad1b645ccb96fc71592/sources/project04-binary-degree-thirty-four-trace-frobenius-dual-reduction.md) gives order at least four at each marked point, with two extra at the rational parameters. The homogeneous determinant has degree \(8D-2\): under inversion, scaling \(V\) by \(T^D\) contributes a total exponent \(8D\) and the differential contributes \(-2\); any derivative of the scalar adds a repeated row. At \(D\le27\), \(8D-2\le214\), whereas the weighted marked divisor costs at least \(4\cdot53+6=218\). If a rational place is omitted, its replacement costs at least five more degrees in \(S\), which only increases this lower bound. Therefore \(J=0\) for a putative degree through 27.

The homogeneous Moore cofactor has total degree \(7D\) and a common divisor of degree at least \(3\cdot53+3=162\), again with larger cost if a rational place is omitted. Its primitive square-root dual \(W\) satisfies
\[
\deg W\le\left\lfloor(7D-162)/2\right\rfloor.
\]
For \(D=25,26,27\) the bounds are \(6,10,13\), respectively.

## Exact small dual census

Write \(W=A^{[2]}+T B^{[2]}\). The same even/odd double-descent proof used for affine degree 30 applies: \(V\) annihilates \(A,B,W,W^{[2]}\). If \(A,B\) are independent and \(W\notin\operatorname{span}(A,B)\), complementary minors give degree at most \(2\deg W\), strictly below \(D\) in each of the three allowed rungs. If \(W\) is in their span, \(W,W^{[2]}\) span its Frobenius square. Adding one of \(A^{[2]},B^{[2]}\) gives the same contradiction on degree, unless the two-plane is constant, which is impossible with all directions. Hence \(W\) is itself a primitive square and
\[
V=\operatorname{primitive}\bigl(*(Z\wedge Z^{[2]}\wedge Z^{[4]})\bigr),\qquad \deg Z\le6.
\]
There are exactly **11,811** four-dimensional subspaces of the seven-dimensional binary coefficient space through degree six. Of these, 11,635 give a primitive dual of degree at most 27. The largest number of directions, counting infinity as well as all finite factors, is **14**. To count infinity add the binary direction of the coefficient vector in the maximal degree, if not already present.

The following reproduces the exclusion without guessing where any target direction lands:

```js

const dg=x=>x===0n?-1:(x>=4294967296n?63-Math.clz32(Number(x>>32n)):31-Math.clz32(Number(x)));
function rem(a,b){const d=dg(b);for(let j;(j=dg(a)-d)>=0;)a^=b<<BigInt(j);return a;}
function div(a,b){const d=dg(b);let q=0n;for(let j;(j=dg(a)-d)>=0;){a^=b<<BigInt(j);q|=1n<<BigInt(j);}if(a)throw Error("not divisor");return q;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
function mul(a,b){let c=0n;for(let j=0;b;b>>=1n,j++)if(b&1n)c^=a<<BigInt(j);return c;}
const f2=Array.from({length:256},(_,a)=>{let b=0n;for(let j=0;j<8;j++)if(a>>j&1)b|=1n<<BigInt(j*2);return b;});
const f4=Array.from({length:256},(_,a)=>{let b=0n;for(let j=0;j<8;j++)if(a>>j&1)b|=1n<<BigInt(j*4);return b;});
const tab=Array.from({length:256},(_,a)=>Array.from({length:256},(_,b)=>mul(f2[a],BigInt(b))));
const C=[[1,2,3],[0,2,3],[0,1,3],[0,1,2]];
function du(A){return C.map(([i,j,k])=>
 mul(tab[A[j]][A[i]]^tab[A[i]][A[j]],f4[A[k]])^
 mul(tab[A[k]][A[i]]^tab[A[i]][A[k]],f4[A[j]])^
 mul(tab[A[k]][A[j]]^tab[A[j]][A[k]],f4[A[i]]));}
const dirs=Array.from({length:15},(_,i)=>i+1);
const rows=dirs.map(h=>{let j=0;while(!(h>>j&1))j++;return [j, ...Array.from({length:4},(_,i)=>i).filter(i=>i!==j).map(i=>[i,!!(h>>i&1)])];});
function targets(P){
 let hits=0, miss=[];
 for(let k=0;k<15;k++){
  const [j,...X]=rows[k];let g=0n;
  for(const [i,t] of X){g=gcd(g,P[i]^(t?P[j]:0n));if(g===1n)break;}
  if(dg(g)>0)hits++;else miss.push(k+1);
 }
 return [hits,miss];
}
function solve(D=30){
 const A=new Uint8Array(4), S={},W={};let max=0,n=0,lt=0;
 for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++)for(let d=c+1;d<7;d++){
 const p=[a,b,c,d],F=[];
 for(let i=0;i<4;i++){A[i]=1<<p[i];for(let j=p[i]+1;j<7;j++)if(!p.includes(j))F.push([i,1<<j]);}
 function go(l){
 if(l<F.length){go(l+1);const [i,b]=F[l];A[i]^=b;go(l+1);A[i]^=b;return;}
 n++;
 let P=du(A),g=P.reduce(gcd);
 if(!g)throw Error("rank");if(g!==1n)P=P.map(x=>div(x,g));let m=Math.max(...P.map(dg));
 if(m>D)return;lt++;
 let [h,miss]=targets(P); const inf=P.reduce((s,x,i)=>s+((dg(x)===m?1:0)<<i),0);if(miss.includes(inf)){miss=miss.filter(x=>x!==inf);h++;}S[m]=(S[m]??0)+1;
 if(h>max){max=h;W[h]=[Array.from(A),P.map(String),miss];}
 }
 go(0);
 }
 return {D,n,lt,max,S,W};
}

const r=solve(27);
if(r.n!==11811||r.lt!==11635||r.max!==14)throw Error("projective census");
console.log(r);

```

## A projective degree-36 witness

The projective bracket is at most **28–36**, separately from the affine bracket. Prescribe the fourteen cheapest *finite* factors, with the last normal left for infinity; solve the binary linear equations and retain a primitive solution whose top coefficient vector is the last direction. The following masks do so:
```
coordinate polynomials: 65069005531, 99012858750, 89814740332, 38192059584
finite factors:          2,3,7,11,13,19,25,31,37,41,47,55,59,61
finite normal masks:     1,7,9,11,12,2,3,10,15,8,5,13,14,4
infinity normal mask:    6
```
The degrees are \(35,36,36,35\) and the affine gcd is 1. At any named finite factor, the four residues consist of one common nonzero value exactly in the active positions of the displayed normal, and zero in the remaining positions. All fifteen targets are distinct, including the one at infinity. This last direction is missing on the finite chart of this particular witness; thus it is not an affine degree-36 witness.
