#include<bits/stdc++.h>
using namespace std;
int main(){
    int t;
    cin >> t;
    while(t--){
        string s;
        cin >> s;
        int f=0,t=0;
        for(int i=0;i<s.size();i++){
            if(s[i]=='F') f++;
            if(s[i]=='T') t++;
        }
        string ans = string(f,'F');
        ans += string(t,'T');
        for(int i=0;i<s.size();i++){
            if(s[i]=='T' || s[i]=='F') continue;
            else ans += s[i];
        }
        cout << ans << endl;
    }
}