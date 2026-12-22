const r=(()=>{function dim(q,a,b,d){if(a>b)[a,b]=[b,a];let A=q**a,B=q**b;if(d<B+1)return 0;let C=t=>t<0?0:(t+1)*(t+2)/2;
if(b%a===0)return 3*C(d-B-1)-C(d-B-2); // d<2B+1
let s=b%a,S=q**s,D=B+S+1;if(d>=2*B+1)throw Error("outside band");return C(d-D)+dim(q,s,a,d-B+S)}
function test(q,a,b,d){let Q=q**a,R=q**b,vertices=new Map,par=[];function key(v,s){let m=[...v],j=m.findLastIndex(x=>x>0);for(let i=0;i<j;i++)if(m[i]){let y=1+(m[i]-1)%(s-1);m[j]+=m[i]-y;m[i]=y;}return s+":"+m.join(",")}
function id(x){if(!vertices.has(x)){vertices.set(x,par.length);par.push(par.length)}return vertices.get(x)}
function root(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i}
let cyc=0;for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++){let v=[i,j,d-i-j],x=root(id(key(v,Q))),y=root(id(key(v,R)));if(x===y)cyc++;else par[x]=y}return cyc}
let cnt=0,examples=[];for(let [q,a,b] of [[2,2,3],[2,3,4],[2,3,5],[2,4,5],[2,4,6],[2,5,6],[2,5,7],[2,5,8],[2,3,8],[3,2,3],[3,3,4],[3,3,5]]){let A=q**a,B=q**b,g=(a,b)=>b?g(b,a%b):a,L=A+B-q**g(a,b)+1,D=B+q**(b%a)+1;for(let d=D-1;d<=L;d++){let z=dim(q,a,b,d),t=test(q,a,b,d);if(z!==t)throw Error(JSON.stringify({q,a,b,d,z,t}));cnt++}examples.push([q,a,b,D,L,dim(q,a,b,L)])}return {cnt,examples};})();if(r.cnt!==167)throw Error("count");console.log(r);