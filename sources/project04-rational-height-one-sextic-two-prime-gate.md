# A two-prime gate for rational sextics through the height-one trace normals

The [minimal sextic system through the 25 height-one normals](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5204b9faed5fb39f95422834a9ed6b47fa0799dd/sources/gauss-project04-short-normal-minimal-plane-curve-degrees.md) has coefficient basis (A,B,C,D) as in the replay. It is not known from that calculation whether it contains a rational integral sextic. **If it does, its primitive coefficient vector has one of just 46 of the 156 projective classes modulo 5, and one of just 28 of the 400 classes modulo 7.** These necessary tests leave 1,288 of 62,400 residue-class pairs. They do not prove existence or nonexistence of a rational sextic.

## Specializing a rational sextic

A rational parametrization over Q gives a map from the generic P¹ over Z_p to the plane. Its integral homogeneous coordinates, after removing common divisorial factors, have a base ideal supported on finitely many regular closed points: the generic map is everywhere defined, and no common factor remains at the generic special-fiber point. [Point blowups principalize this ideal](https://stacks.math.columbia.edu/tag/0AHH). The resulting proper regular surface maps to the relative plane. Its reduced geometric special fiber consists of rational components (the original P¹ and successive exceptional P¹s; strict transforms remain rational). The closed image contains the entire flat closure of the generic sextic, whose equation is the primitive coefficient form. Hence every geometric component of the special plane sextic is dominated by a rational curve, and has rational normalization by Lüroth, including inseparable maps.

A smooth F_p-point of the special plane form is on a unique geometric component, defined over F_p and of multiplicity one. It yields a rational point on the normalization of that component. A smooth projective genus-zero curve with a rational point is P¹, so each component can contribute at most p+1 such points. This does not require irreducible reduction or smooth reduction of the whole sextic.

## Which points must be smooth

The 25 points remain distinct modulo 5 and 7. Each belongs to at least one rational line containing six distinct named points (already one of the six signed equality lines suffices). If a marked point is outside all rational line components of the sextic, restrict to such a line through it. The degree-six restriction is nonzero and has six distinct roots, hence the marked point is simple on that line and smooth on the sextic. If there are r distinct rational line components and s marks outside them, at most floor((6-r)/2) other components can contain those smooth marks. Consequently
  s <= (p+1) floor((6-r)/2).
Multiplicity and nonrational components can only reduce the capacity.

## The residue counts

At p=5 the reductions of A,C,D are the three independent alternating Frobenius minors (up to signs). If B's coefficient is zero, the 31 nonzero projective combinations are six-line pencils: the determinant with a fixed F_5 center vanishes on each line through that center. If B's coefficient is nonzero, normalize it to one. The 25 marks are precisely the F_5 zeros of B, so any rational line component is one of the ten lines with six marks. Checking the line with one additional F_25 point distinguishes identically zero restrictions from nonzero binary sextics with those same six rational roots. The count by number r of line components, for these 125 forms, is:
  r=1: 60; r=2: 30; r=3: 20; r=4: 10; r=6: 5.
The smooth-point capacity leaves the last 15, hence 46 when the 31 pencils are included.

At p=7, eight rational samples on a line detect divisibility by that line (degree six). The capacity leaves 72 two-line forms, 15 four-line forms and 13 six-line forms. In each two-line form more than eight marks lie outside the lines. The remaining quartic must therefore split into two degree-two forms over F_7, each containing smooth marks. Exact division rules this out for all 72. To check the quartic without a black-box factorizer, enumerate the projective F_7 quadratic forms, discard any which hit fewer than s-8 or more than eight outside marks, then test actual homogeneous polynomial divisibility. The final necessary set has 28 forms. All statements refer to the projective primitive coefficients, and none asserts that a residue class lifts to a rational sextic.

```js
const five=()=>{
const p=5, mod=x=>(x%p+p)%p, inv=x=>[0,1,3,2,4][mod(x)];
const proj=n=>{const d=n.find(x=>mod(x));return d===undefined?null:n.map(x=>mod(x*inv(d)))};
const key=x=>x.join(',');
const P=[];for(let i=0;i<3;i++)for(let t=0;t<p**(2-i);t++){let v=[0,0,0];v[i]=1;for(let j=i+1,k=t;j<3;j++){v[j]=k%p;k=Math.floor(k/p)}P.push(v);}
const dot=(x,y)=>mod(x.reduce((s,u,i)=>s+u*y[i],0));
const sq=x=>mod(x*x);
const S=P.filter(([x,y,z])=>mod((sq(x)-sq(y))*(sq(x)-sq(z))*(sq(y)-sq(z)))===0);
const line=P.map(L=>P.filter(v=>dot(L,v)===0));const rich=line.map(m=>m.every(v=>S.some(s=>key(s)===key(v))));
const add=([a,b],[c,d])=>[mod(a+c),mod(b+d)],neg=a=>a.map(x=>mod(-x)),sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>[mod(a*c+2*b*d),mod(a*d+b*c)],M=(...X)=>X.reduce(mul,[1,0]),K=(a,b)=>a.map(x=>mod(x*b));
function forms([x,y,z]){
 const X=M(x,x),Y=M(y,y),Z=M(z,z);
 return [M(y,z,sub(Y,Z),neg(add(Y,Z))),M(sub(X,Y),sub(X,Z),sub(Y,Z)),M(x,z,sub(X,Z),add(X,Z)),M(x,y,sub(X,Y),add(X,Y))];
}
const evalL=line.map(v=>forms(v[0].map((x,i)=>[x,v[1][i]])));
const hist={},full=[],maybe=[],cnt=[];
for(let a=0;a<5;a++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
 const coef=[a,1,c,d], L=evalL.flatMap((v,i)=>rich[i]&&v.map((x,k)=>K(x,coef[k])).reduce(add,[0,0]).every(x=>x===0)?[i]:[]);
 const s=S.filter(z=>!L.some(i=>dot(P[i],z)===0)).length;
 hist[L.length]=(hist[L.length]??0)+1;
 if(L.length>=4)full.push({coef,ls:L.map(i=>P[i]),s});
 if(s<=6*Math.floor((6-L.length)/2))maybe.push({coef,r:L.length,s});
}
return {S,SCount:S.length,rich:rich.filter(Boolean).length,hist,full,maybe};
};
const general=(p)=>{
const mod=x=>(x%p+p)%p, P=[];
for(let i=0;i<3;i++)for(let t=0;t<p**(2-i);t++){let v=[0,0,0];v[i]=1;for(let j=i+1,k=t;j<3;j++){v[j]=k%p;k=Math.floor(k/p)}P.push(v);}
const K=x=>x.join(',');
const inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;};
const norm=v=>{const h=v.find(z=>mod(z));return v.map(z=>mod(z*inv(h)));};
let S=new Map;
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
 const s=[x,y,z].map(Math.abs).sort((a,b)=>a-b).join(',');
 if(["0,0,1","0,1,1","1,1,1","1,1,2"].includes(s)){const v=norm([x,y,z]);S.set(K(v),v);}
}
S=[...S.values()];
const dot=(x,y)=>mod(x.reduce((s,u,i)=>s+u*y[i],0));
const F=P.map(([x,y,z])=>{const X=x*x,Y=y*y,Z=z*z;return [y*z*(Y-Z)*(5*X-Y-Z),(X-Y)*(X-Z)*(Y-Z),x*z*(X-Z)*(X-5*Y+Z),x*y*(X-Y)*(X+Y-5*Z)].map(mod);});
const lines=P.map(row=>P.flatMap((v,i)=>dot(row,v)?[]:[i]));
const rich=P.filter(L=>S.filter(v=>!dot(L,v)).length>=6);
if(S.length!==25||S.some(v=>!rich.some(L=>!dot(L,v))))throw Error("marks");
const hist={}, kept=[],los=[];
for(let i=0;i<4;i++)for(let t=0;t<p**(3-i);t++){
 let c=[0,0,0,0];c[i]=1;for(let j=i+1,k=t;j<4;j++){c[j]=k%p;k=Math.floor(k/p);}
 let div=P.filter((L,j)=>lines[j].every(a=>!dot4(c,F[a])));
 const outside=S.filter(z=>!div.some(L=>!dot(L,z))).length, r=div.length;
 const old=(hist[r]??=[0,0]); old[0]++;
 if(outside<=(p+1)*Math.floor((6-r)/2)){old[1]++;kept.push(c)}
 else los.push({c,r,outside});
}
function dot4(u,v){return mod(u.reduce((s,x,i)=>s+x*v[i],0))}
return {p,S:S.length,rich:rich.length,hist,kept};
};
const quartics=(base)=>{
const p=7,mod=x=>(x%p+p)%p, i7=[0,1,4,5,2,3,6], ind=(i,j)=>7*i+j, Z=()=>new Int8Array(49);
const poly=(...terms)=>{let r=Z();for(let [i,j,c] of terms)r[ind(i,j)]=mod(c);return r};
const scale=(a,c)=>a.map(z=>mod(z*c));
const add=(a,b)=>a.map((z,i)=>mod(z+b[i]));
function mul(a,b){let c=Z();for(let i=0;i<49;i++)if(a[i])for(let j=0;j<49-i;j++)if(b[j]){if(i%7+j%7>=7)throw Error("degree");c[i+j]=mod(c[i+j]+a[i]*b[j])}return c;}
function divide(F,d,G,e){let f=F.slice(),q=Z(),l=48;while(l>=0&&!G[l])l--;if(l<0)throw Error("zero");
 const X=l/7|0,Y=l%7,Zz=e-X-Y;
 for(let i=48;i>=0;i--)if(f[i]){let x=i/7|0,y=i%7,z=d-x-y;if(x<X||y<Y||z<Zz)return null;
 const j=i-l,c=mod(f[i]*i7[G[l]]);q[j]=c;
 for(let k=0;k<=l;k++)if(G[k])f[k+j]=mod(f[k+j]-c*G[k]);}
 return q;
}
const E=[poly([2,0,1]),poly([0,2,1]),poly([0,0,1])],xy=poly([1,1,1]),xz=poly([1,0,1]),yz=poly([0,1,1]);
const [X,Y,T]=E, sub=(x,y)=>add(x,scale(y,-1));
const F=[mul(mul(yz,sub(Y,T)),sub(sub(scale(X,5),Y),T)),mul(mul(sub(X,Y),sub(X,T)),sub(Y,T)),mul(mul(xz,sub(X,T)),add(sub(X,scale(Y,5)),T)),mul(mul(xy,sub(X,Y)),sub(add(X,Y),scale(T,5)))];
const V=[];for(let i=0;i<3;i++)for(let t=0;t<p**(2-i);t++){let v=[0,0,0];v[i]=1;for(let j=i+1,k=t;j<3;j++){v[j]=k%p;k=Math.floor(k/p)}V.push(v);}
const S=V.filter(v=>{const u=v.map(x=>Math.min(x,p-x)).sort((a,b)=>a-b);let [a,b,c]=u; // actual projective marks generated below
 return false;});
let Smap=new Map;
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
 if(!["0,0,1","0,1,1","1,1,1","1,1,2"].includes([x,y,z].map(Math.abs).sort((a,b)=>a-b).join(',')))continue;
 const a=i7[mod([x,y,z].find(Boolean))],v=[x,y,z].map(t=>mod(a*t));Smap.set(v.join(','),v);}
S.push(...Smap.values());if(S.length!==25)throw Error("S");
const positions=[ind(2,0),ind(1,1),ind(1,0),ind(0,2),ind(0,1),ind(0,0)];
const C=[];
for(let i=0;i<6;i++)for(let t=0;t<p**(5-i);t++){let v=[0,0,0,0,0,0];v[i]=1;for(let j=i+1,k=t;j<6;j++){v[j]=k%p;k=Math.floor(k/p)}
 let mask=0;
 for(let j=0;j<25;j++){let [x,y,z]=S[j];if(!mod(v[0]*x*x+v[1]*x*y+v[2]*x*z+v[3]*y*y+v[4]*y*z+v[5]*z*z))mask|=1<<j}
 if(mask)C.push({p:poly(...positions.map((r,j)=>[r/7|0,r%7,v[j]])),mask});
}
const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
let out=[],nst=0,invalid=0;
for(const c of base){
 let f=F.reduce((x,y,i)=>add(x,scale(y,c[i])),Z());
 let L=[], ob=0;
 for(let j=0;j<V.length;j++){let [a,b,c]=V[j],g=poly([1,0,a],[0,1,b],[0,0,c]);
 if(divide(f,6,g,1)){L.push(g);for(let k=0;k<25;k++){let [x,y,z]=S[k];if(!mod(a*x+b*y+c*z))ob|=1<<k}}}
 if(L.length!==2){out.push({c,r:L.length});continue;}
 let mask=(1<<25)-1-ob,t=pc(mask),q=divide(divide(f,6,L[0],1),5,L[1],1);
 if(t<=8)throw Error("missing");
 if(!C.some(g=>{if(pc(g.mask&mask)<t-8||pc(g.mask&mask)>8)return false;nst++;return !!divide(q,4,g.p,2)})){invalid++;continue;}
 out.push({c,r:2});
}
let hist={};for(let u of out)hist[u.r]=(hist[u.r]??0)+1;return {hist,invalid,nst,out};
};
const a=five(),b=general(7),c=quartics(b.kept);
if(a.SCount!==25||a.rich!==10||a.maybe.length!==15||
   String(Object.values(a.hist))!=="60,30,20,10,5")throw Error("mod 5");
if(b.S!==25||b.rich!==10||b.kept.length!==100||
   JSON.stringify(b.hist)!=='{"0":[48,0],"1":[212,0],"2":[72,72],"3":[40,0],"4":[15,15],"6":[13,13]}')throw Error("mod 7");
if(c.invalid!==72||c.nst!==14748||c.out.length!==28||
   JSON.stringify(c.hist)!=='{"4":15,"6":13}')throw Error("quartics");
console.log({mod5:a.maybe,mod7:c.out});
```

This screens the first rational single-curve case, not the asymptotic sharp exponent or the arithmetic gluing problem.
