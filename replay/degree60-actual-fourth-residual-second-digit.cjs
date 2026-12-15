const mod=(x,m)=>((x%m)+m)%m, V=(...v)=>Array.from({length:5},(_,i)=>v[i]||0), add=(x,y,m=25)=>x.map((v,i)=>mod(v+y[i],m)), mul=(x,y,m=25)=>{
 const a=Array(9).fill(0);for(let i=0;i<5;i++)for(let j=0;j<5;j++)a[i+j]+=x[i]*y[j];for(let i=8;i>=5;i--){a[i-5]+=a[i];a[i-4]+=a[i];}return a.slice(0,5).map(x=>mod(x,m));
}, scale=(a,c,m=25)=>a.map(x=>mod(c*x,m)),
 ev=(a,x,m=25)=>a.slice().reverse().reduce((b,c)=>add(mul(b,x,m),V(c),m),V()),
 eq=(a,b)=>a.every((x,i)=>x===b[i]),
 tr=a=>{let s=V();for(let j=0;j<5;j++)s=add(s,ev(a,V(j,1),5),5);return s;};



function fixture(k){
 const M=5**k,Y=V(0,1);
 let w=2;for(let d=5;d<M;d*=5){for(let h=0;h<5;h++)if(((w+h*d)**2+1)%(5*d)===0){w+=h*d;break;}}
 let S=V(1,1);for(let i=1;i<k;i++){let a=V(1);for(let j=0;j<5;j++)a=mul(a,S,M);a=add(a,scale(add(S,V(1),M),-1,M),M);S=add(S,a,M);}
 const Ss=[Y,S,ev(S,S,M),ev(S,ev(S,S,M),M)],wts=[1,w,-w,-1];
 function op(y,j){
  const ys=Ss.map(s=>ev(y,s,M)),D=add(ys[1],scale(ys[0],-1,M),M), t=add(V(1),scale(D,-1,M),M);let b=V(1), c=V(1);
  for(let i=1;i<k;i++){c=mul(c,t,M);b=add(b,c,M);}
  const r=mul(add(ys[j],scale(ys[0],-1,M),M),b,M);
  return v=>{
   const x=Ss.map((s,l)=>scale(ev(v,s,M),wts[l],M));
   return add(add(x[j],scale(x[0],-1,M),M),scale(mul(r,add(x[1],scale(x[0],-1,M),M),M),-1,M),M);
  };
 }
 const unitInv=a=>{let [x,y,b,d]=[1,0,a,M];while(d){let q=Math.floor(b/d);[b,d]=[d,b-q*d];[x,y]=[y,x-q*y];}if(b!==1)throw Error("not a unit");return mod(x,M);};
 function solve(a,b,t){
  const y=V(0,1,5*a,5*t,5*b),A=Array.from({length:5},(_,i)=>{const v=V();v[i]=1;return op(y,2)(v)});
  const B=Array.from({length:5},(_,row)=>[...A.slice(1).map(col=>col[row]),mod(-A[0][row],M)]);
  for(let c=0;c<4;c++){
   let r=B.findIndex((row,i)=>i>=c&&row[c]%5!==0);
   if(r<0)throw Error("no rank");
   [B[r],B[c]]=[B[c],B[r]];const u=unitInv(B[c][c]);B[c]=B[c].map(x=>mod(x*u,M));
   for(let i=0;i<5;i++)if(i!==c){let a=B[i][c];B[i]=B[i].map((x,j)=>mod(x-a*B[c][j],M));}
  }
  const v=V(1,...B.slice(0,4).map(row=>row[4]));if(B[4][4])return null;
  return {y,v,E:op(y,3)(v).map(x=>x/5)};
 }
 return {solve,M};
}
const F=fixture(4),G=fixture(3);let examples=[], classes=new Map(),quad=0,groups=new Map(), high=new Set(), entries=[];
for(let a=0;a<25;a++)for(let b=0;b<25;b++){
 const sols=[];for(let t=mod(2*b*b,5);t<25;t+=5){const s=F.solve(a,b,t);if(s)sols.push([t,s]);}
 if(sols.length!==1)throw Error('not unique');
 const [t,{E}]=sols[0], e=E.map(x=>mod(x,25));
 if(e.some((x,i)=>x%5!==[mod((b+1)**2-1,5),mod(2*(b+1),5),1,0,0][i]))throw Error('normalization');
 if(e[3]===0&&e[4]===0)quad++;
 high.add([e[3],e[4]].join(','));
 entries.push({a,b,t,e});classes.set(e.join(','),[a,b,t]);let key=[a%5,b%5].join(',');if(!groups.has(key))groups.set(key,new Set());groups.get(key).add(e.join(','));
 if((a===0&&b<6)||(b===0&&a<6))examples.push({a,b,t,e});
}

let banks=[];
const unique=[...new Map(entries.map(x=>[x.e.join(","),x])).values()];
for(let i=0;i<5;i++)for(let j=i;j<5;j++){
 const count=new Set(unique.map(x=>[x.e[i],x.e[j]].join(","))).size;banks.push([i,j,count]);}
const slopes=[];
for(let b=0;b<5;b++){
 const ref=entries.find(x=>x.a===0&&x.b===b).e;
 let sa=entries.find(x=>x.a===1&&x.b===b).e.map((x,i)=>mod((x-ref[i])/5,5)), sb=entries.find(x=>x.a===0&&x.b===b+5).e.map((x,i)=>mod((x-ref[i])/5,5));
 let flat=0;
 for(let a=0;a<25;a++)for(let k=0;k<5;k++){
 const e=entries.find(x=>x.a===a&&x.b===b+5*k).e;
 if(e.every((x,i)=>x===mod(ref[i]+5*(a*sa[i]+k*sb[i]),25)))flat++;
 }
 slopes.push({b,ref,sa,sb,flat});
}
function det(A,M=25){
 function go(mask=0){if(mask===31)return 1;let d=0,j=0;const row=mask.toString(2).replace(/0/g,'').length;for(let i=0;i<5;i++)if(!(mask>>i&1))d=mod(d+A[i][row]*(j++%2?-1:1)*go(mask|(1<<i)),M);return d;}
 return go();
}
const norms=Array.from(new Set(unique.map(({e})=>det(Array.from({length:5},(_,i)=>{let v=V();v[i]=1;return mul(v,e);})))));
console.log({ banks,slopes,norms,quad,classes:classes.size});

if(classes.size!==125||quad!==25||unique.filter(x=>!x.e[3]&&!x.e[4]).length!==5)throw Error("image census");
if(banks.filter(x=>x[2]===125).map(x=>x.slice(0,2).join()).join(";")!=="0,1;1,3")throw Error("read census");
if(slopes.some(x=>x.flat!==125||x.sa[3]!==1||x.sb[1]!==2))throw Error("digit decoder");
for(const {e} of unique) {
 if(e[3]||e[4])continue;
 const u=[...Array(25).keys()].find(x=>mod(e[2]*x,25)===1);
 if(mod((e[1]*u)**2-4*e[0]*u,25)!==14)throw Error("discriminant");
}
