/* Independent residue exclusion, p=23 and return degrees 5–8.
 * 5: incidence at repeated roots; 6–8: CRT on covers of three quadratic factors.
 */
function quinticPole(p=23){
 const M=x=>(x%p+p)%p,I=Array(p).fill(0);for(let i=1;i<p;i++){let j=1;while(i*j%p!==1)j++;I[i]=j;}
 const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
 function div(a,b){const c=a.slice(),q=Array(Math.max(0,c.length-b.length+1)).fill(0),u=I[b.at(-1)];for(let i=c.length-1;i>=b.length-1;i--){const x=M(c[i]*u),k=i-b.length+1;q[k]=x;if(x)for(let j=0;j<b.length;j++)c[j+k]=M(c[j+k]-x*b[j]);}return [trim(q),trim(c)];}
 function mul(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c.map(M));}
 function gcd(a,b){while(b.length){const c=div(a,b)[1];a=b;b=c;}return a.map(x=>M(x*I[a.at(-1)]));}
 function powx(k,f){let a=[1],b=[0,1];while(k){if(k&1)a=div(mul(a,b),f)[1];k>>=1;if(k)b=div(mul(b,b),f)[1];}return a;}
 const F=Array(p+6).fill(0);F[5]=F[p+5]=1;
 const sq=new Set(Array.from({length:p},(_,i)=>i*i%p)),gates=[[],[],[]];
 for(let a=1;a<p;a++){const l=[M(-a),1],l2=mul(l,l);gates[0].push(mul(l2,l));for(let b=a+1;b<p;b++){const r=[M(-b),1];gates[1].push(mul(l2,mul(r,r)));}}
 for(let b=0;b<p;b++)for(let c=0;c<p;c++)if(!sq.has(M(b*b-4*c))){const q=[c,b,1];gates[2].push(mul(q,q));}
 let generates=[0,0,0],checked=0;const seen=new Set(),hits=[];
 for(let k=0;k<3;k++)for(const G of gates[k]){const r=div(F,G)[1];for(let u=0;u<p**(6-G.length);u++){
  generates[k]++;let v=u;const t=[];for(let i=0;i<6-G.length;i++){t.push(v%p);v=Math.floor(v/p);}
  const R=mul(G,t);while(R.length<5)R.push(0);for(let j=0;j<r.length;j++)R[j]=M(R[j]-r[j]);if(!R[0])continue;
  const key=R.reduce((a,b)=>a*p+b,0);if(seen.has(key))continue;seen.add(key);
  const f=F.slice();for(let i=0;i<5;i++)f[i]=R[i];
  const sf=div(f,gcd(f,trim(R.map((x,i)=>M((i-5)*x)))))[0];if(sf.length-1>26)continue;
  const a=powx(p*p,sf);while(a.length<2)a.push(0);a[1]=M(a[1]-1);checked++;if(!trim(a).length)hits.push(R);
 }}
 return {generates,checked,hits};
}

function quadratic6(p=23){
const d=6,M=x=>((x%p)+p)%p,IV=Array(p).fill(0);for(let n=1;n<p;n++){let v=1;while(n*v%p!==1)v++;IV[n]=v;}
const sq=new Set(Array.from({length:p},(_,i)=>i*i%p));
const qs=[];
for(let b=0;b<p;b++)for(let c=0;c<p;c++)if(!sq.has(M(b*b-4*c))){
 let W=[[1,0]];for(let i=1;i<=p+d;i++){const [u,v]=W.at(-1);W.push([M(-v*c),M(u-v*b)]);}qs.push({b,c,W,T:[M(-W[p+d][0]-W[d][0]),M(-W[p+d][1]-W[d][1])]});
}
function ev(r,q){let a=0,b=0;for(let j=0;j<r.length;j++){a+=r[j]*q.W[j][0];b+=r[j]*q.W[j][1];}return [M(a),M(b)];}
function times(a,b,q){return [M(a[0]*b[0]-q.c*a[1]*b[1]),M(a[0]*b[1]+a[1]*b[0]-q.b*a[1]*b[1])];}
function inv(a,q){const [u,v]=a,t=IV[M(u*u-q.b*u*v+q.c*v*v)];if(!t)throw Error("CRT");return [M((u-q.b*v)*t),M(-v*t)];}
function crt(A,F,q){const a=ev(A,q),z=times(inv(ev(F,q),q),[M(q.T[0]-a[0]),M(q.T[1]-a[1])],q);
 const t=Array(F.length+1).fill(0);for(let j=0;j<t.length;j++)t[j]=M((A[j]??0)+(F[j]??0)*z[0]+(F[j-1]??0)*z[1]);return t;}
function prod(a,b){const t=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)t[i+j]=M(t[i+j]+a[i]*b[j]);return t;}
const tests=qs.map(q=>[q.W.slice(0,6).map(w=>w[0]),q.W.slice(0,6).map(w=>w[1]),q.T[0],q.T[1]]);
const aPow=Array.from({length:p},(_,a)=>{let z=[1];for(let i=1;i<=p+d;i++)z.push(z[i-1]*a%p);return z;});
const seen=new Set(),hits=[],stat={qs:qs.length,triples:0,nonzero:0,unique:0,maxOrbit:0,maxPlaces:0,nAt24:0};
for(let c=0;c<4;c++){
 const B=qs.filter((_,i)=>i%4===c);
 for(let a=0;a<B.length;a++)for(let b=a+1;b<B.length;b++){
  const f=[B[a].c,B[a].b,1],w=[B[b].c,B[b].b,1], AB=crt(B[a].T,f,B[b]), Q=prod(f,w);
  for(let j=b+1;j<B.length;j++){stat.triples++;const R=crt(AB,Q,B[j]);if(!R[0])continue;
   stat.nonzero++;const key=R.reduce((x,y)=>x*p+y,0);if(seen.has(key))continue;seen.add(key);stat.unique++;
   const [u,v,w,x,y,z]=R;let NQ=0;
   for(const [E,F,G,H] of tests)if((u*E[0]+v*E[1]+w*E[2]+x*E[3]+y*E[4]+z*E[5])%p===G&&(u*F[0]+v*F[1]+w*F[2]+x*F[3]+y*F[4]+z*F[5])%p===H)NQ++;
   stat.maxOrbit=Math.max(stat.maxOrbit,NQ);if(2*NQ+d+1<p+1)continue;let nr=0;
   for(let a=1;a<p;a++){const E=aPow[a];if((E[p+d]+E[d]+u+v*E[1]+w*E[2]+x*E[3]+y*E[4]+z*E[5])%p===0)nr++;}
   const places=2*NQ+nr;stat.maxPlaces=Math.max(stat.maxPlaces,places);if(places>=p+1){stat.nAt24++;hits.push({R,NQ,nr});}
 }
 }
}
return {stat,hits};
}
function qmore(p,d){
const M=x=>((x%p)+p)%p,I=Array(p).fill(0);for(let n=1;n<p;n++){let v=1;while(n*v%p!==1)v++;I[n]=v;}
const sq=new Set(Array.from({length:p},(_,i)=>i*i%p)),qs=[];
for(let b=0;b<p;b++)for(let c=0;c<p;c++)if(!sq.has(M(b*b-4*c))){
 let W=[[1,0]];for(let i=1;i<=p+d;i++){const [u,v]=W.at(-1);W.push([M(-v*c),M(u-v*b)]);}
 qs.push({b,c,W,T:[M(-W[p+d][0]-W[d][0]),M(-W[p+d][1]-W[d][1])]});
}
function ev(r,q){let a=0,b=0;for(let j=0;j<r.length;j++){a+=r[j]*q.W[j][0];b+=r[j]*q.W[j][1];}return [M(a),M(b)];}
function times(a,b,q){return [M(a[0]*b[0]-q.c*a[1]*b[1]),M(a[0]*b[1]+a[1]*b[0]-q.b*a[1]*b[1])];}
function inv(a,q){const [u,v]=a,t=I[M(u*u-q.b*u*v+q.c*v*v)];if(!t)throw Error("CRT");return [M((u-q.b*v)*t),M(-v*t)];}
function crt(A,F,q){const a=ev(A,q),z=times(inv(ev(F,q),q),[M(q.T[0]-a[0]),M(q.T[1]-a[1])],q);
 const t=Array(F.length+1).fill(0);for(let j=0;j<t.length;j++)t[j]=M((A[j]??0)+(F[j]??0)*z[0]+(F[j-1]??0)*z[1]);return t;}
function prod(a,b){const t=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)t[i+j]=M(t[i+j]+a[i]*b[j]);return t;}
const tests=qs.map(q=>[q.W.slice(0,7).map(w=>w[0]),q.W.slice(0,7).map(w=>w[1]),q.T[0],q.T[1],q.b,q.c]);
const aPow=Array.from({length:p},(_,a)=>{let z=[1];for(let i=1;i<=p+d;i++)z.push(z[i-1]*a%p);return z;});
const bound=Math.ceil((p-d)/2),nbin=Math.floor((bound-1)/2);
const hits=new Map(),stat={d,bound,nbin,triples:0,maxOrbit:0,tests:0,maxPlaces:0},C=new Uint16Array(p*p),touched=new Set();
for(let c=0;c<nbin;c++){
 const B=qs.map((_,i)=>i).filter(i=>i%nbin===c);
 for(let a=0;a<B.length;a++)for(let b=a+1;b<B.length;b++){
  const qa=qs[B[a]],qb=qs[B[b]],f=[qa.c,qa.b,1],w=[qb.c,qb.b,1],AB=crt(qa.T,f,qb),Q=prod(f,w);
  for(let j=b+1;j<B.length;j++){
   const qc=qs[B[j]],R0=crt(AB,Q,qc),[q0,q1,q2,q3,q4,q5,q6]=prod(Q,[qc.c,qc.b,1]),[r0,r1,r2,r3,r4,r5]=R0;
   ++stat.triples;touched.clear();
   for(let k=0;k<tests.length;k++){
    if(k===B[a]||k===B[b]||k===B[j])continue;
    const [E,F,G,H,bq,cq]=tests[k],u=M(q0*E[0]+q1*E[1]+q2*E[2]+q3*E[3]+q4*E[4]+q5*E[5]+q6*E[6]),v=M(q0*F[0]+q1*F[1]+q2*F[2]+q3*F[3]+q4*F[4]+q5*F[5]+q6*F[6]);
    const D=I[M(u*u-bq*u*v+cq*v*v)],x=M(G-r0*E[0]-r1*E[1]-r2*E[2]-r3*E[3]-r4*E[4]-r5*E[5]),y=M(H-r0*F[0]-r1*F[1]-r2*F[2]-r3*F[3]-r4*F[4]-r5*F[5]);
    if(!D)throw Error("vanishing extra CRT norm");
    const vS=M(D*(y*u-x*v));if(d===7&&vS)continue;
    const uS=M(D*((u-bq*v)*x+cq*v*y)),h=uS+p*vS;
    if(!C[h])touched.add(h);C[h]++;
   }
   for(const h of touched){
    let nq=C[h]+3;C[h]=0;stat.maxOrbit=Math.max(stat.maxOrbit,nq);if(nq<bound)continue;
    const u=h%p,v=Math.floor(h/p),Q=[q0,q1,q2,q3,q4,q5,q6];
    const R=Array.from({length:d},(_,i)=>M((R0[i]??0)+(Q[i]??0)*u+(Q[i-1]??0)*v));if(!R[0])continue;
    let nr=0;for(let a=1;a<p;a++){const E=aPow[a];let s=E[p+d]+E[d];for(let i=0;i<d;i++)s+=E[i]*R[i];if(s%p===0)nr++}
    ++stat.tests;const sites=2*nq+nr;stat.maxPlaces=Math.max(stat.maxPlaces,sites);if(sites>=p+1)hits.set(R.join(),{R,nq,nr});
   }
  }
 }
}
return {stat,hits:[...hits.values()]};
}
const a=quinticPole(),b=quadratic6(),c=qmore(23,7),d=qmore(23,8);
if(a.hits.length||b.hits.length||c.hits.length||d.hits.length)throw Error('quadratic candidate');
if(a.checked!==21209||b.stat.unique!==141014||c.stat.maxPlaces!==21||d.stat.maxPlaces!==23)throw Error('census mismatch');
for(const x of [a,b,c,d])console.log(JSON.stringify(x));
