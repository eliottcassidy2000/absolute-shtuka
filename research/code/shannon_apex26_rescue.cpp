#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=26,K=54,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto F=read<uint8_t>("/tmp/shannon_apex_diff26.bin");vector<int>bads;ifstream ff("/tmp/shannon_apex_guard26_fail22.txt");int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out("/tmp/shannon_apex_rescue26_p"+to_string(p)+".txt"),fail("/tmp/shannon_apex_rescue26_fail"+to_string(p)+".txt");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1<<(p-25);e++){int target=b+(e<<25);vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<250000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';cerr<<"miss "<<target<<" tails "<<seen.size()<<endl;}}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
