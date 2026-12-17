# Root-coset clock: exact shared fault budgets beyond one residue class

The [prime-power single-cluster law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9743eb7a5acced416acb9359eec4fcf4a0316305/sources/project03-prime-power-root-clusters-fixed-and-adaptive-fault-budgets.md) is the singleton-coset case of a classification over any unramified p-adic integer ring O with residue field F_q. Let x_1,...,x_m be distinct units. Write F=∏(X−x_i). The following conditions are equivalent:

1. In the chart with physical times 0,...,m−1, the canonical time recurrence modulo p reads exclusively coordinate n mod m, up to a nonzero multiplier, for every n.
2. F mod p = X^m−C, C≠0.
3. The residues of the roots form a single coset of a subgroup of F_q^× of order d, with each occurring exactly p^s times, where m=d p^s.

For (1)⇒(2) just use n=m. The converse follows by repeated multiplication. Write m=d p^s with p∤d, extract the unique p^s-th field root of C, and use separability of X^d−C^(1/p^s). Since it splits completely, its roots form the claimed coset and d|q−1. The converse follows by multiplying the coset polynomial to the p^s-th power.

## Sharp fixed and adaptive costs at clean integral precision

At coefficient target precision t≥1, the clean sampling precision is t+D, where D=max_i v_p(∏_(k≠i)(x_i−x_k)), using uniformizer p. With e wrong records and h flagged erasures,
```
fixed    m(2e+h+1)
adaptive m(e+1)+e+h.
```
For each j some primitive coefficient difference has readings supported exactly on n≡j mod m at precision t+D. Indeed use p^(t+D−1)V^−1 e_j. The row of p^D V^−1 whose denominator has valuation D has all entries nonzero mod p: at residue b the Lagrange numerator reduces to
```
(X^m−b^m)/(X−b) = sum_(j=0)^(m−1) b^(m−1−j) X^j .
```
Its leading coefficient also certifies exactness of D. The recurrence multiplies the nonzero class reading by C^floor(n/m). Meanwhile one surviving time in each class gives invertible recurrence matrix modulo p, hence modulo all powers. This proves the fixed lower and upper bounds by minimum distance.

For feedback, choose fresh times repeating each of the m initial rows exactly mod p^(t+D), by using any common period of the root powers modulo this finite ring. Certify a row when a reported value has occurred e−b+1 times, where b is the lies already identified. Any other reports in that row are now counted as lies. Each certified row uses at most e+1 truthful reports, giving the bound. For necessity erase the first h reads, then answer zero until the next query would raise the last class to e+1 replies. The zero input and the last-class primitive signature then remain consistent if the next e queries in that class answer with its signature, all other queries still answering zero. The two inputs disagree on the target, and each has disagreed with at most e replies. This forces h+m(e+1)+e reads. If e=0, all classes simply must be touched. Thus the proof tracks actual integral columns, not just the dimension of the polynomial space.

## One common physical clock at several primes

For finitely many such local models (or distinct unramified factors), read a tuple at each physical time and charge one fault for an arbitrarily corrupted tuple. Assume the joint targets can vary independently, for example by ordinary CRT on fixed coordinates in a product of finite rings. Put M=max m_i. Then the exact budgets for the whole tuple are **M(2e+h+1)** fixed and **M(e+1)+e+h** adaptive, regardless of lcm of the m_i. A consecutive fixed bank meets the class-count bound in each modulus separately. For feedback certify the tuples at initial times 0,...,M−1, repeating by a common unit period across the factors. Each local chart is contained in this common bank. A factor of rank M supplies the lower bound for both strategies with every other factor frozen. The number of fresh physical times and their maximum height are different resources: a common repetition period may be large. This does not prove uniform small height or a gluing result for non-product arithmetic families.

## Exact replay

The check uses complete nonzero cosets and proper cosets, also translated cosets with C≠1. It verifies 7,632 class readings across 8 periods for each test. Ranks 10, 21, 20, 3, 2 and losses 4, 6, 4, 0, 0. Run the body in Node inside a function or IIFE.

```js
const mod=(a,p)=>(a%p+p)%p;
const cases=[[5,2,1,2],[7,3,1,3],[5,4,1,1],[13,3,0,2],[7,2,0,3]];
function power(a,n,p){let o=1;while(n){if(n&1)o=o*a%p;a=a*a%p;n>>=1}return o}
let report=[];
for(const [p,d,s,a] of cases){
 const m=d*p**s,C=power(a,m,p),rs=Array.from({length:p-1},(_,i)=>i+1).filter(x=>power(x,m,p)===C);
 const roots=rs.flatMap(x=>Array.from({length:p**s},(_,i)=>BigInt(x+p*i)));if(roots.length!==m)throw Error("size");
 const P=BigInt(p), vp=x=>{let n=0;while(x&&x%P===0n){x/=P;n++}return n};
 const ds=roots.map(x=>roots.filter(y=>y!==x).reduce((v,y)=>v*(x-y),1n));
 const D=Math.max(...ds.map(vp)),Q=P**BigInt(D+1),mm=x=>mod(x,Q);
 const inv=x=>{let a=mm(x),b=Q,u=1n,v=0n;while(b){let k=a/b;[a,b]=[b,a%b];[u,v]=[v,u-k*v]}if(a!==1n)throw Error("inv");return mm(u);};
 const polys=roots.map(x=>roots.filter(y=>y!==x).reduce((A,y)=>{let B=Array(A.length+1).fill(0n);for(let j=0;j<A.length;j++){B[j]-=y*A[j];B[j+1]+=A[j]}return B},[1n]));
 const Z=ds.map((v,i)=>polys[i].map(y=>mm(y*P**BigInt(D-vp(v))*inv(v/P**BigInt(vp(v))))));
 for(let j=0;j<m;j++){if(!Z.some(w=>w[j]%P))throw Error("not primitive");let pp=roots.map(x=>1n);
 for(let n=0;n<8*m;n++){let y=mm(pp.reduce((s,x,i)=>s+x*Z[i][j],0n));let v=n%m===j?P**BigInt(D)*BigInt(power(C,Math.floor(n/m),p)):0n;if(y!==v)throw Error("signature");pp=pp.map((x,i)=>mm(x*roots[i]));}}
 report.push({p,d,s,a,m,D,C,tests:8*m*m});
}
return report;
```
