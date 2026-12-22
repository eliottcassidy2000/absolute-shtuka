#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=int64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):22,t=26,K=54,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto B=read<int>("/tmp/shannon_apex_bad25.bin");auto B2=read<int>("/tmp/shannon_apex_bad26.bin");auto F=read<uint8_t>("/tmp/shannon_apex_diff26.bin");vector<uint8_t>bad(1<<t);array<vector<int>,8> parts;for(int x:B2){bad[x]=1;parts[x&7].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=g[l]<<i;full&=(1ull<<(p+t))-1;int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size(),N=1<<p; vector<array<int,4>> tri(N);for(auto&x:tri)x.fill(-1);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v;for(auto &s:tri[v])if(s<0){s=i|(j<<9)|(k<<18);break;}}
cerr<<"bank "<<n-1<<endl;ofstream out("/tmp/shannon_apex_guard26_p"+to_string(p)+".txt"),fail("/tmp/shannon_apex_guard26_fail"+to_string(p)+".txt");int done=0,miss=0,cond=0,bidx=0;unordered_map<U,bool>memo;
auto passes=[&](int d,int r){if(!F[d])return true;U key=((U)d<<3)|r;auto it=memo.find(key);if(it!=memo.end())return it->second;bool ok=true;for(int x:parts[r])if(bad[x^d]){ok=false;break;}memo[key]=ok;return ok;};
for(int b:B){int target=b&mask;vector<pair<int,array<Col,5>>> prev;unordered_set<int>seen;bool found=false;int known=(b>>p)&7;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]||passes(d,(known^prev[k].first)&7)){out<<b<<' '<<d<<' '<<int(F[d])<<' '<<((known^prev[k].first)&7);for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';cond+=F[d];found=true;return;}}if(prev.size()<64)prev.push_back({tail,ed});};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;if(tri[v][0]<0)continue;for(int code:tri[v]){if(code<0||found)break;array<int,5> ids={i,j,code&511,(code>>9)&511,(code>>18)&511};array<Col,5> ed;for(int s=0;s<5;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<5&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<b<<'\n';}if(++bidx%1000==0)cerr<<bidx<<" done "<<done<<" miss "<<miss<<" cond "<<cond<<" memo "<<memo.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" conditioned "<<cond<<endl;
}
