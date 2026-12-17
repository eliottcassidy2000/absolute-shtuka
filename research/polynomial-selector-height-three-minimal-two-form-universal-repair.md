# Two tiny affine forms repair the height-three selector at every prime

For the [height-three unimodular array](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7bd576b7566812c405d42027bad92cc61fdec061/research/polynomial-selector-four-coordinate-small-prime-and-height-strata.md), keep **the entire original bank** and add
     
    L=x₁+x₂−x₃,
    M=2x₁−x₂−x₃−x₄.
     
A form supplies its gradient only when its value is nonzero. This repairs the selector over **every finite field**. Two extra forms are necessary: at x=(0,0,1,0) modulo 2 the original gradients have rank two. Coefficient height **2** (including a permitted constant coefficient) is also necessary among repairs by two affine forms. The height-one exhaustive obstruction is on that same bank, not on all possible changes to the definition.

### Repair on one marked x

The [exact characteristic rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ecfafe8fab2f561f27a1d827a6f013d3e6f8907a/research/polynomial-selector-height-three-exact-characteristic-rank-law.md) leaves two generic support patterns and six exceptional primes. The second generic point needs a coordinate correction in the prose of that note: the displayed support pair (I,J)=(10,12) means solve x₂−2x₄=−1 and −x₂+3x₄=−1, so the two marked points are
     
    X₁=(0,0,1,−2),   X₂=(0,−5,0,−2).
     
Their auxiliary values are respectively (0,0,4,−3) and (7,−12,0,0); the other listed vector (0,1,0,2) has no such vanishing pattern.

At X₁ the old span has normal (1,−3,0,0). The products of value and missing-gradient component for (L,M) are 2 and 5. At X₂ the corresponding normal is (3,0,2,0) and products are −5 and 28. In each pair the gcd is one. Therefore one added gradient is present and transverse at every nonexceptional prime on that same point, with no change of lift.

At characteristics 2,3,5,7,11,13, there are respectively 6,14,13,15,3,4 bad prime-field points. Evaluate the two added forms on those named points and take ranks. The repair then holds in **every extension field**: if a point over an extension is bad, impose the zero equations of every unavailable affine form in the entire bank. This linear system has a point over the prime field, where the available gradient span can only shrink. Hence a bad extension point would force a bad prime-field point.

### Exact replay and minimality

The test `good` checks the two generic point products and the finite exceptional bank. At the two mod-2 corank-two points each added form must be nonzero and individually add rank. This leaves only 16 possible height-one forms up to negation, even allowing constants. None of their pairs works. At height two the same filter leaves 216 candidates; three unordered pairs up to individual negation work. No two-form claim is made for altering or deleting original observations.

```js

const A=[[-2,-2,3,2],[2,3,-3,-1],[3,1,-1,-2],[-3,-1,2,3]];
const E=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
const P=[2,3,5,7,11,13];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function rank(M,p){
const m=x=>(x%p+p)%p; const B=M.map(r=>r.map(m));let k=0;
for(let j=0;j<4&&k<B.length;j++){
 let i=B.findIndex((r,i)=>i>=k&&r[j]);if(i<0)continue;[B[k],B[i]]=[B[i],B[k]];
 for(let i=k+1;i<B.length;i++){const a=B[k][j],b=B[i][j];if(b)for(let u=j;u<4;u++)B[i][u]=m(a*B[i][u]-b*B[k][u]);}k++;
}return k;}
function rows(x,p){return [...E.filter((_,i)=>x[i]%p),...A.filter(r=>(1+dot(r,x))%p)];}
const C=[];for(let p of P)for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){let x=[a,b,c,d],W=rows(x,p),r=rank(W,p);if(r<4)C.push({x,p,W,r});}
const X=[[0,0,1,-2],[0,-5,0,-2]],N=[[1,-3,0,0],[3,0,2,0]]; // compute actual normals separately
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function good(F,G){
 for(let j=0;j<X.length;j++){let D=(F[0]+dot(F.slice(1),X[j]))*dot(F.slice(1),N[j]),E=(G[0]+dot(G.slice(1),X[j]))*dot(G.slice(1),N[j]);let z=gcd(D,E);if(!z)return false;for(let p of P)while(z%p===0)z/=p;if(z!==1)return false;}
 for(const u of C){let {x,p,W,r}=u, f=F.slice(1),g=G.slice(1),yf=(F[0]+dot(f,x))%p,yg=(G[0]+dot(g,x))%p;
 if(r===3){if(!(yf&&rank([...W,f],p)===4||yg&&rank([...W,g],p)===4))return false;}
 else if(!(yf&&yg&&rank([...W,f,g],p)===4))return false;}
 return true;
}

function scan(H){
 const P3=C.filter(u=>u.r===3), P2=C.filter(u=>u.r===2);
 const m1=2**31-1,m2=2**(P3.length-31)-1,S=[];
 for(let c=-H;c<=H;c++)for(let a=-H;a<=H;a++)for(let b=-H;b<=H;b++)
 for(let d=-H;d<=H;d++)for(let e=-H;e<=H;e++){
   const F=[c,a,b,d,e],v=F.slice(1);
   if(v.every(x=>!x)||F.find(x=>x)<0)continue;
   if(P2.some(({x,p,W})=>!( (c+dot(v,x))%p)||rank([...W,v],p)!==3))continue;
   let L=0,R=0;
   for(let i=0;i<P3.length;i++){const {x,p,W}=P3[i];
     if((c+dot(v,x))%p&&rank([...W,v],p)===4){
       if(i<31)L|=1<<i;else R|=1<<(i-31);
     }
   }
   S.push([F,L,R]);
 }
 let count=0;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
   const [F,a,b]=S[i],[G,c,d]=S[j];
   if((a|c)===m1&&(b|d)===m2&&good(F,G))count++;
 }
 return [S.length,count];
}
if(C.map(x=>x.p).length!==55||C.filter(x=>x.r===2).length!==2)throw Error("original defects");
if(String(scan(1))!=="16,0"||String(scan(2))!=="216,3")throw Error("height census");
if(!good([0,1,1,-1,0],[0,2,-1,-1,-1]))throw Error("repair");
```

This is an integral finite-place repair with exactly two additional marked forms. It does not provide the global height estimate or a geometric shtuka comparison.

### The three optimum pairs

In coefficient order (constant, x₁, x₂, x₃, x₄), the height-two pairs, up to exchange and independent sign reversal, are exactly
     
    [[0,1,1,-1,0],[0,2,-1,-1,-1]]
    [[0,1,1,-1,2],[0,2,1,-1,1]]
    [[1,1,2,-2,0],[1,2,2,-2,-1]]

All use seven nonzero gradient coefficients: one form is three-sparse and the other is four-sparse. The first two have zero constants. The last independently matches [the affine construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b88f0af0580ab1bafe1f67301cccae6585b62308/research/polynomial-selector-height-three-sharp-all-prime-affine-repairs.md). The replay can return the list by collecting [F,G] whenever the count is incremented.
