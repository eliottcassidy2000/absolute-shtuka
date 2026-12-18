# The five-layer dyadic common-origin loss is exactly 563/3200

The previous [two-row lattice repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59e62877bf29c9590e9aa3a4da61196c6656bbdb/sources/project-zeros-paired-lattice-rounding-exact-gain.md) solved the equal-mass ladder of inverse widths (1,1,2,4). Extending the ladder to (1,1,2,4,8) creates a genuine live three-row block. Its exact treatment gives worst squared loss **563/3200**, a gain of **27/51200** over preserving the previous optimal pair and greedily rounding the last row.

## Isolate and scale the block

Use the weighted variance identity and triangular matrix of the [many-grid audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e798bfc665e493981185b43a68d4a7ed8bcab7a0/sources/heraclitus-project-zeros-many-grid-sharp-rectangularity-test.md). With unit masses the squared row weights are (1/2,1/6,3/64,1/80). Integer column operations reduce the lattice to a direct sum of the first scalar coordinate and the block with columns (1,1/3,−1/2), (0,1,−1/2), (0,0,1). In particular the first row contributes exactly 1/8 independently. Multiplying the three block axes by six (and rescaling the norm) gives columns (6,2,−3), (0,6,−3), (0,0,6). The norm in these coordinates is Q(x)/34560, where Q(x)=160x₁²+45x₂²+12x₃².

## Certificate for the covering radius

Greedy triangular rounding gives radius squared R²≤(1/6+3/64+1/80)/4. A lattice vector v whose bisector contains any point x of the zero Voronoi cell has |v|≤2|x| by Cauchy–Schwarz in the scaled norm. Thus every Voronoi facet is among vectors with Q(v)≤7812. The Voronoi cell is a compact polytope: boundedness follows from the greedy estimate, and a finite description follows by first bounding with the six bisectors of the signed basis vectors and then rejecting all bisectors too distant to meet that bounded box. Intersecting just the facet half-spaces recovers the cell, so the shorter cutoff suffices.

There are 44 nonzero vectors inside this cutoff. Intersect all triples of independent bounding planes 2⟨x,v⟩_Q=Q(v) and retain just the intersections satisfying every half-space. A bounded full-dimensional polytope has a triple of independent active planes at each vertex. The convex quadratic reaches its maximum at a vertex. The replay retains 40 feasible intersections, counted with repetition, and finds exactly two squared norms there: 627/12800 and 163/3200. The latter is achieved, for example, at scaled block coordinates (−57/20,−16/5,0). Therefore the complete radius squared is 1/8+163/3200=563/3200. The old pair plus greedy at the added row gives 355/2048+1/320, which is larger.

```js
const w=[160,45,12], dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], V=[];
for(let a=-2;a<=2;a++)for(let b=-4;b<=4;b++)for(let c=-10;c<=10;c++){
 const z=[6*a,2*a+6*b,-3*a-3*b+6*c],u=z.map((x,i)=>x*w[i]),v=dot(z,u);
 if(v>0&&v<=7812)V.push([u,v,[a,b,c]]);
}
let B=null, vertices=0,A=new Set();
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){
 const [u,a]=V[i],[v,b]=V[j],[w0,c]=V[k];
 const e=cross(v,w0),f=cross(w0,u),g=cross(u,v);let den=2*dot(u,e);if(!den)continue;
 let num=e.map((x,t)=>a*x+b*f[t]+c*g[t]);if(den<0){den=-den;num=num.map(x=>-x);}
 if(V.some(([h,z])=>2*dot(h,num)>den*z))continue;
 vertices++;let N=num.map(BigInt),D=BigInt(den),r=N.reduce((s,x,i)=>s+BigInt(w[i])*x*x,0n),d=D*D*34560n;
 const gcd=(a,b)=>b?gcd(b,a%b):a, z=gcd(r,d);r/=z;d/=z;A.add(r+"/"+d);
 if(!B||r*B.d>B.r*d)B={r,d,num,den,sites:[V[i][2],V[j][2],V[k][2]]};
}
if(V.length!==44||vertices!==40||A.size!==2||!A.has('627/12800')||B.r!==163n||B.d!==3200n)throw Error('radius');
```

The small coefficient box used in the replay is exhaustive: Q≤7812 implies |6a|≤7, |2a+6b|≤14, and |−3a−3b+6c|≤26, all comfortably inside the loop bounds when applied in that order. Integer plane tests use exact JS numbers (all intermediates there are below 2^53); the radius comparison uses BigInt. The external source comparison remains the same: the pinned [original Lean rounding declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105) give a squared-displacement tool, but do not identify this shared three-row lattice across actual prime comparisons. This is a sharp finite-model result, not that identification.
