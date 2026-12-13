import java.util.*;
public class main{
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);

    int f[50],i,st,j,len,c,k;
    for(i=0;i<50;i++)
    f[i]=0; 
    X: 
    System.out.println("Enter the starting block & length of file");
    //scanf("%d%d",&st,&len);
    int st = sc.newInt();
    int len = sc.newInt();
    for(j=st;j<(st+len);j++){
      if(f[j]==0) {
        f[j]=1; 
        System.out.println("\n%d->%d",j,f[j]); 
      }
      else {
        System.out.println("Block already allocated"); 
        break; 
      }
      if(j==(st+len)) 
        System.out.println("\n the file is allocated to disk"); 
        System.out.println("\n if u want to enter more files?(y-1/n-0)"); 
        //scanf("%d",&c);
        int c = sc.newInt(); 
        if(c==1) 
          goto X; 
        else 
          exit(0);
  }
}