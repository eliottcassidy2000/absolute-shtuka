# An exact first three-sector intersection for the original Witt local tests

The [local valuation reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md) computes vanishing in one adapted coordinate chart. Here we impose all three original charts simultaneously, in the first weighted strip where the second Witt coordinate can occur. The [depth-three normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) addresses a different, higher-depth one-sector problem.

## Exact dimension

Use depth two (source m=1), characteristic p odd, fixed 2≤e<p, and the same threshold g=1 in all three tests w530030. Give first coordinates weight 1 and second coordinates weight p (multiply the source weights by p). Put \(r=\lceil p/e\rceil\). For integral weight \(0\le n<2p\), the homogeneous simultaneous dimension is exactly
\[
 \boxed{(n-3r+1)_+ + \bigl(2(n-p)-3r+2\bigr)_+.}
\]
Here \(u_+=\max(u,0)\). At p=5,e=2 the intersection is zero through weight 8 and has dimension two at weight 9. For e=1 the intersection is zero throughout \(0\le n<2p\). This is one simultaneous slice of the Lean-side local conditions, not the full auxiliary-polynomial space w516496.

The chart matrices are [M34780:14–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37); after the inverse change, the vanishing first slot is \(X,Y,X+_W Y\), respectively. The exact orders in an adapted chart are e on the first adapted coordinate U_0, (e−1)p on U_1, and zero on both complementary coordinates; \(g=1\) means raw order at least p by [M01690:15–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37) and the valuation reconstruction. There is no leading-residue cancellation in depth two in an adapted chart.

## The simultaneous equations, including the Witt addition term

Write \(x=X_0,y=Y_0,J=X_1,K=Y_1\). Since n<2p a homogeneous polynomial is
\[
 F(x,y)+A(x,y)J+B(x,y)K
\]
where F has degree n and A,B have degree \(d=n-p\) (zero if \(d<0\)). For e≥2, an adapted monomial containing U_1 already passes the threshold. In the X and Y charts the remaining conditions read
\[
 x^ry^r\mid F,\quad y^r\mid A,\quad x^r\mid B.
\]
For \(u=x+y\) the second coordinate of \(X+_W Y\) is \(J+K-C_p(x,y)\), with \(C_p=((x+y)^p-x^p-y^p)/p\) computed integrally before reduction. Thus one needs
\[
 u^r\mid B-A,\qquad u^r\mid F+A C_p.
\]
In particular treating the Witt shear as ordinary addition would omit a real congruence. But it costs **no additional dimension** past its scalar jet: for each retained A,B the last congruence is soluble with \(F=x^ry^r G\). If \(d<r\), then A=B=0 and there is nothing to lift. Otherwise \(n\ge p+r\ge3r-1\), because \(r\le(p+1)/2\). In coordinates (u,y), \(x^ry^r\) is a unit after dehomogenizing y=1 and reducing mod u^r. Every jet in that ring has a homogeneous representative G of degree \(n-2r\ge r-1\). Hence projection onto the allowed A,B is surjective, with kernel the scalar multiples of \(x^ry^ru^r\) in degree n, of dimension \((n-3r+1)_+\).

For e=1 the adapted U_1 also has raw order zero, so even the coefficients of J,K in the first chart must be divisible by x^p; their degrees are <p and they vanish. The first two scalar tests already force F to be divisible by \(x^py^p\), so F is zero in this strip.

## Counting the compatible coefficient pair

The A,B conditions give exactly the homogeneous syzygies of \((y^r,x^r,u^r)\) at total degree d: write \(A=y^r a,B=x^r b,B-A=u^r c\), with one uniquely determined c per pair. In \(K[x,y]/(x^r,y^r)\), multiplication by \(u^r\) from degree \(d-r\) to degree d has the maximum possible rank. Here is a short check avoiding any large-characteristic Lefschetz assumption beyond the one already implied by e≥2.

If \(r\le d\le2r-2\), the matrix is \(\binom r{i-j}\) with j between 0 and \(d-r\) and i between \(d-r+1\) and \(r-1\). Take the leading square submatrix of the smaller dimension l. Multiply its row i by \(i!(r-i+l-1)!/r!\); the entries become values at i of
\[
  P_j(T)=(T)_{\underline{j}}\,(r-T+l-1)_{\underline{l-1-j}} .
\]
These polynomials form a basis in degrees <l: evaluation at 0,...,l−1 is triangular with nonzero diagonal. All relevant factorial entries are <p because \(r+l-1\le2r-2<p\). Evaluating at the chosen distinct i then preserves rank. If \(d\ge2r-1\) the target modulo \((x^r,y^r)\) is zero, and if \(d<r\) the source is zero. This proves maximal rank in all cases.

Equivalently the three families of multiples in degree d span dimension \(\min(d+1,3(d-r+1))\) for \(d\ge r\), leaving syzygy dimension \((2d-3r+2)_+\). Adding the scalar kernel proves the formula. The rank proof uses exactly how many scalar residues are shared across charts; it is not the sum of three separately counted losses.

## Replay and limitations

The replay forms the simultaneous linear equations directly (including \(C_p\)) and computes ranks for 2,712 degree/prime/exponent triples. A next independent target is degree 2p, when \(J^2,JK,K^2\) enter and the Witt shear makes the scalar jet depend on quadratic data. The present proof does not cover that transition, unequal thresholds, simultaneous exponent sectors, deeper slots, or cross-prime descent. It uses the original test but does not run Lean.

~~~js
function dims(p,e,n){
 const r=Math.ceil(p/e), d=n-p;
 const mod=x=>(x%p+p)%p;
 const C=(n,k)=>{if(k<0||k>n)return 0n;let u=1n;for(let i=1;i<=k;i++)u=u*BigInt(n+1-i)/BigInt(i);return u;};
 const b=(i,j)=>Number(C(i,j)%BigInt(p))*(i-j&1?-1:1);
 const cs=Array.from({length:p+1},(_,i)=>i===0||i===p?0:Number((C(p,i)/BigInt(p))%BigInt(p)));
 const cols=n+1+2*Math.max(0,d+1), rows=[];
 for(let s=0;s<r;s++){
  if(s<=n)for(const xy of [s,n-s]){const x=Array(cols).fill(0);x[xy]=1;rows.push(x);}
  const W=Array(cols).fill(0);
  for(let i=0;i<=n;i++)W[i]=mod(b(i,s));
  for(let i=0;i<=d;i++)W[n+1+i]=mod(cs.reduce((a,c,j)=>a+c*b(i+j,s),0));
  rows.push(W);
  if(d<0)continue;
  if(s<=d){
   let A=Array(cols).fill(0),B=A.slice();
   A[n+1+d-s]=1;B[n+1+d+1+s]=1;rows.push(A,B);
  }
  const V=Array(cols).fill(0);
  for(let i=0;i<=d;i++){V[n+1+i]=mod(-b(i,s));V[n+1+d+1+i]=mod(b(i,s));}
  rows.push(V);
 }
 let rank=0;
 for(let j=0;j<cols;j++){
  const t=rows.findIndex((x,i)=>i>=rank&&x[j]);if(t<0)continue;
  [rows[t],rows[rank]]=[rows[rank],rows[t]];
  let q=1;while(mod(q*rows[rank][j])!==1)q++;
  for(let i=rank+1;i<rows.length;i++)if(rows[i][j]){
   const a=mod(q*rows[i][j]);for(let k=j;k<cols;k++)rows[i][k]=mod(rows[i][k]-a*rows[rank][k]);
  }
  rank++;
 }
 const predicted=Math.max(0,n-3*r+1)+Math.max(0,2*d-3*r+2);
 if(predicted!==cols-rank)throw Error([p,e,n,predicted,cols-rank]);
 return predicted;
}
let checked=0;for(const p of [3,5,7,11,13,17,19,23])for(let e=2;e<p;e++)for(let n=0;n<2*p;n++){dims(p,e,n);checked++;}
console.log(checked,Array.from({length:10},(_,n)=>dims(5,2,n)));~~~
