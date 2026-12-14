import readline from 'node:readline';
const N=[''], decl=new Map(), targets=process.argv.slice(2), keys=new Map();
const B=1<<20, M=B-1, chunks=[];
let ec=0;
function def(d, rhs=[]){
 if(d)decl.set(d.name,[d.type,...(Number.isInteger(d.value)?[d.value]:[]),...rhs]);
}
for await(const line of readline.createInterface({input:process.stdin,crlfDelay:Infinity})){
 const x=JSON.parse(line);
 if(x.ie!==undefined){
  const j=x.ie, b=j>>>20, k=(j&M)*3;
  if(!chunks[b])chunks[b]=new Int32Array(B*3);
  const A=chunks[b];
  if(x.const)A[k]=-x.const.name;
  else if(x.app){A[k]=x.app.fn+1;A[k+1]=x.app.arg+1;}
  else if(x.lam||x.forallE){const y=x.lam||x.forallE;A[k]=y.type+1;A[k+1]=y.body+1;}
  else if(x.letE){const y=x.letE;A[k]=y.type+1;A[k+1]=y.value+1;A[k+2]=y.body+1;}
  else if(x.proj){A[k]=-x.proj.typeName;A[k+1]=x.proj.struct+1;}
  else if(!['bvar','sort','natVal','strVal'].some(y=>Object.hasOwn(x,y)))throw Error('Unknown expression '+line);
  ec=Math.max(ec,j+1);continue;
 }
 if(x.in!==undefined){const q=x.str||x.num, p=N[q.pre]; if(p===undefined)throw Error('Missing prefix');
  N[x.in]=(p?p+'.':'')+(q.str??q.i);continue;}
 if(x.inductive){
  for(const y of x.inductive.types)def(y);
  for(const y of x.inductive.ctors)def(y);
  for(const y of x.inductive.recs)def(y,y.rules.map(z=>z.rhs));
 }else if(x.thm||x.def||x.opaque||x.axiom||x.quot)def(x.thm||x.def||x.opaque||x.axiom||x.quot);
 else if(x.il===undefined&&!x.meta)throw Error('Unknown record '+line);
}
for(let i=1;i<N.length;i++)if(targets.includes(N[i]))keys.set(N[i],i);
function refs(seeds){
 const V=new Set(), W=new Set(), S=seeds.slice();
 while(S.length){const e=S.pop();if(V.has(e))continue;V.add(e);
  const A=chunks[e>>>20], k=(e&M)*3;
  for(let i=0;i<3;i++){const a=A[k+i];if(a>0)S.push(a-1);else if(a<0)W.add(-a);}
 }return [...W];
}
function closure(id){
 const E=new Uint8Array(ec), D=new Uint8Array(N.length);
 const S=[];let count=0,vars=0;const missing=[];
 const add=j=>{if(D[j])return;D[j]=1;count++;const d=decl.get(j);if(d)S.push(...d);else missing.push(N[j]);};
 add(id);
 while(S.length){const e=S.pop();if(E[e])continue;E[e]=1;vars++;
  const A=chunks[e>>>20], k=(e&M)*3;
  for(let i=0;i<3;i++){const a=A[k+i];if(a>0)S.push(a-1);else if(a<0)add(-a);}
 }
 return {count,vars,missing,watch:N.filter((s,j)=>D[j]&&/(?:w885298|w496185|detDegree|wedgeNorm|shtuka|ardegree)/i.test(s)).slice(0,100)};
}
console.log(JSON.stringify({expressions:ec,names:N.length-1,declarations:decl.size}));
for(const name of targets){
 const id=keys.get(name); if(!id||!decl.has(id)){console.log(JSON.stringify({name,missing:true}));continue;}
 const d=decl.get(id);
 console.log(JSON.stringify({name,type:refs([d[0]]).map(j=>N[j]),value:refs(d.slice(1)).map(j=>N[j]),closure:closure(id)}));
}
