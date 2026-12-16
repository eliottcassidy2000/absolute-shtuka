# A putative degree-30 binary four-trace obstruction must be a small Frobenius dual

The [binary bracket 30–38](https://github.com/eliottcassidy2000/absolute-shtuka/blob/86e1f60ec50bf3e5eedbb46f559623e34ce61b19/sources/project04-binary-four-trace-degree-thirty-eight-witness.md) remains open. This note gives a structural reduction of its first unresolved rung. It adapts the [ternary Frobenius tangent argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md), but the binary rank-four detector uses **two** Frobenius images. Rational places give extra valuation that is necessary exactly at degree 30.

Let \(V=(P_0,\ldots,P_3)\) be a primitive binary polynomial vector of degree at most 30 realizing all 15 directions at finite closed places. Choose one distinct irreducible per direction and let \(S\) be their product; let \(a\) be the number of chosen linear factors (\(0,1\), or \(2\)). Then:
1. \(\det(V,V^{[2]},V^{[4]},V')=0\).
2. The primitive part of \(U=*(V\wedge V^{[2]}\wedge V^{[4]})\) is \(W^{[2]}\) for a primitive polynomial vector \(W\) of degree at most **15** (star denotes ordinary complementary minors).
3. The primitive part of \(*(W\wedge W^{[2]}\wedge W^{[4]})\) is \(V^{[2]}\). In particular it is a **square in the same coordinates**, not just Frobenius-dependent as an unmarked vector.

Brackets in exponents indicate entrywise powers. The reduction does not assert that no such degree-15 dual exists.

## The marked orders

At a root of \(S\), use a constant binary target basis change and a nonvanishing coordinate to write \(V\), up to a local unit, as \((1,u)\), with \(u\) a triple vanishing at the local parameter \(z=0\). Scaling by the unit does not change the divisor orders of any determinant or wedge used here: the extra differentiated term is proportional to the first row.

The ordinary determinant is now a unit times
\[
\det(u^{[2]}+u,\ u^{[4]}+u^{[2]},\ u').
\]
Replace the first row by \(u^{[2]}+u+zu'\). In characteristic two all three rows are power series in \(z^2\). The first two are divisible by \(z^2\), so the order is at least four. At an \(\mathbf F_2\)-rational parameter the leading derivative vector is \(b\in\mathbf F_2^3\), and the \(z^2\) coefficient of the second row is \(b^{[2]}=b\). Thus the order-four coefficient vanishes there. The even series has order at least six. For the wedge \(U\), the corresponding two transverse rows are \(u^{[2]}+u\) and \(u^{[4]}+u^{[2]}\); it has order at least three everywhere marked, and at least four at rational marks because \(b\wedge b^{[2]}=0\).

The cheapest 15 distinct irreducibles over \(\mathbf F_2\) have total degree 58, including both linear factors. If only \(a\) linears are used, \(\deg S\ge58+5(2-a)\): each omitted linear must be replaced by another factor of degree at least six. The determinant's required divisor therefore has degree at least \(4\deg S+2a\ge236\). Since all 15 directions occur, the coefficient polynomials are independent over \(\mathbf F_2\). Row-reduce their span by leading degree so the individual degrees are bounded in decreasing order by \(30,29,28,27\); this is a constant invertible binary change. Assign the largest exponents to the largest degrees in each determinant monomial, giving degree at most \(4\cdot30+2\cdot29+28+27-1=232\). So the determinant vanishes identically.

## The dual reduction

The binary Moore criterion makes \(V,V^{[2]},V^{[4]}\) independent over the function field. Hence \(V'\) lies in their span. Differentiating \(U\) only differentiates its \(V\) row, so \(U'\) is proportional to \(U\); its component ratios lie in \(\mathbf F_2(T^2)\). Dividing by the gcd gives the square of a primitive binary vector \(W\).

The minors in \(U\) have degree at most \(4\cdot30+2\cdot29+28=206\). Their gcd has degree at least \(3\deg S+a\ge176\), from the local wedge orders. Thus \(2\deg W\le30\). The relations \(W^{[2]}\cdot V= W^{[2]}\cdot V^{[2]}=W^{[2]}\cdot V^{[4]}=0\) yield \(W\cdot V= W\cdot V^{[2]}=0\) as well. If the coordinates of \(W\) spanned a constant binary space of dimension at most two, its Frobenius span would identify a nonzero constant constraint on \(V\) (take a binary basis for that span and the Moore rank); this would exclude some binary target directions. Therefore \(W,W^{[2]},W^{[4]}\) have full rank three. All three annihilate \(V^{[2]}\), giving the asserted reverse duality.

The remaining test is on four-dimensional binary polynomial spans of degree at most 15 whose primitive Moore dual is an entrywise square and whose square root has degree at most 30. It is much smaller than an unrestricted degree-30 vector, but no completed enumeration is claimed.

## Second binary descent: it suffices to search degree seven

Use the existing [exclusion below degree 30](https://github.com/eliottcassidy2000/absolute-shtuka/blob/499b7387acfc4191d0c0b06b4811928f1126282d/sources/project04-binary-four-trace-numerator-degree-30-42.md), so a putative \(V\) here has degree exactly 30. Decompose the degree-at-most-15 dual uniquely as \(W=A^{[2]}+T B^{[2]}\), with \(A,B\) coordinate rows of degree at most seven. From \(V^{[2]}\cdot W=0\), independence of \(1,T\) over \(\mathbf F_2(T^2)\) gives \(V\cdot A=V\cdot B=0\). We also know \(V\cdot W=V\cdot W^{[2]}=0\).

Suppose \(A,B\) are function-field independent, with span \(E\). If \(W\notin E\), then \(V\) is proportional to the complementary minors of \(A,B,W\), giving primitive degree at most \(7+7+15=29\), impossible. If \(W\in E\), then \(W,W^{[2]}\) are independent vectors of \(E^{[2]}\): the first belongs there by \(W=A^{[2]}+T B^{[2]}\), the second by \(W\in E\), and dependence would make \(W\) projectively constant over \(\mathbf F_2\). Hence \(V\) also annihilates \(E^{[2]}\). If \(E=E^{[2]}\) its projective Plücker ratios are fixed by squaring and lie in \(\mathbf F_2\), so \(E\) is a constant binary plane, again impossible since \(V\) realizes every direction. Otherwise add one of \(A^{[2]},B^{[2]}\) outside \(E\); the corresponding three-row complementary minors bound the degree of \(V\) by \(7+7+14=28\). This proves \(A,B\) are dependent.

Their dependence makes \(W\) projectively a square, because it is a scalar multiple of the square of either nonzero row. Its primitive representative is therefore \(W=Z^{[2]}\) with \(Z\) primitive of degree at most seven. Taking square roots of the already proved reverse duality gives
\[
V=\operatorname{primitive}\bigl(*(Z\wedge Z^{[2]}\wedge Z^{[4]})\bigr).
\]
The constant binary span of the four entries of \(Z\) has dimension four by the Moore rank criterion. Thus the search is down to four-dimensional subspaces of the eight-dimensional polynomial space \(\mathbf F_2[T]_{\le7}\). Changing basis for \(Z\) applies the same constant invertible transform to the three wedge rows, and then its inverse-transpose to the complementary minors; both degree and the "all 15" condition are invariant. Honor the marked coefficient slot order when checking named individual directions, but one basis per subspace suffices for the all-direction census.

## Degree 31: a next determinant filter

If the corresponding determinant is **nonzero** at degree at most 31, its degree is at most 240 and its mandatory finite divisor has degree at least \(4\deg S+2a\). Thus both ground-linear places must be among the selected marks, and \(\deg S\) is 58 or 59. The determinant is globally a square by differentiating it (only the first row can contribute, and its derivative already occurs as the last row). Hence after dividing by \(S^4T^2(T+1)^2\), the remaining factor is a square of degree at most four; when \(\deg S=59\) it is constant. If the determinant instead vanishes, the first dual reduction still gives degree at most 18. These alternatives are a reproducible filter, not an exclusion of degree 31.

## Independent exact exclusion at degree 30

The double-dual replay checks **200,787** four-dimensional subspaces of `F₂[T]≤7`. Of these, 164,146 give a primitive dual of degree at most 30, and none attains more than **14** of the 15 directions. This is an independent exclusion of degree 30, with no enumeration of irreducible assignments. The prior degree-37 numerator still gives the upper bound, so the **31–37** bracket from the [CRT method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcaead298ecde3d87a7be3d9ec096b0b245fd5b7/sources/project04-binary-four-trace-numerator-excludes-degree-30.md) is unchanged.

A direction whose (j)-th bit is 1 occurs at a finite closed point exactly when the gcd of the three polynomials `V_i + x_i V_j` for (i
e j) has positive degree. At a root of that gcd, primitivity excludes simultaneous zero coordinates. The enumeration uses the unique reduced row-echelon basis of each subspace, the binary Moore complementary minors, and exactly this gcd test.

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
 for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++)for(let d=c+1;d<8;d++){
 const p=[a,b,c,d],F=[];
 for(let i=0;i<4;i++){A[i]=1<<p[i];for(let j=p[i]+1;j<8;j++)if(!p.includes(j))F.push([i,1<<j]);}
 function go(l){
 if(l<F.length){go(l+1);const [i,b]=F[l];A[i]^=b;go(l+1);A[i]^=b;return;}
 n++;
 let P=du(A),g=P.reduce(gcd);
 if(!g)throw Error("rank");if(g!==1n)P=P.map(x=>div(x,g));let m=Math.max(...P.map(dg));
 if(m>D)return;lt++;
 const [h,miss]=targets(P);S[m]=(S[m]??0)+1;
 if(h>max){max=h;W[h]=[Array.from(A),P.map(String),miss];}
 }
 go(0);
 }
 return {D,n,lt,max,S,W};
}

const ans=solve(30);
if(ans.n!==200787||ans.lt!==164146||ans.max!==14)throw Error("dual census");
console.log(ans);
```
