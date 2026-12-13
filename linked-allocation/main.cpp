#include <iostream>
#include <bits/stdc++.h>
using namespace std;
struct Node{
  int data;
  struct Node* link;
};
struct Node file[11];
int main() {
  int n;
  for(int i=0;i<11;i++){
    file[i].data=0;
    file[i].link=NULL;
  }
  cout<<"enter no of files u need to insert"<<endl;
  cin>>n;
  while(n--){
      int add,len;
      cout<<" enter the address of the file"<<endl;
      
      cin>>add;
      if(add>=11){
        cout<<"addres out of bounds\n";
        continue;
      }
      cout<<" enter the lenght of file"<<endl;
      cin>>len;
      
      int count=0;
      bool flag =false;
      
      
        if(file[add].data!=0){
            cout<<"cannot be allocated as alrady first address space is filled"<<endl;
            break;
        }else{    
         int k,prev;
          while( len>0 ){
            
            if(count==11){
              flag=true;
              cout<<"storage is full so cannot be filled"<<endl;
              break;
            }
            if(count!=0){
                 if(prev!=k){
                   prev=k; 
                 cout<<k<<"->";
                 }
            }
            if(count==0){
              file[add].data=1;
              k=add;
              add++;
              add=add%11;
              len--;
              count++;
          
            }else{
              
              if(file[add].data==0){
                 file[k].link=&file[add];
                 file[add].data=1;
                 k=add;
                 add++;
                 add=add%11;
                 len--;
                 
              }else{
                 //skpping 
                 add++;
                 add=add%11;  
              }
              count++;
            }
              
          }
          if(!flag){
            cout<<k<<endl;
          }
            
              


          
          }
         }
   return 0;
}
