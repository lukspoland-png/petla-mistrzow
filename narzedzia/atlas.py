# sklada bilbordy drzew w atlas 4x2 (albedo+alfa, normalne) z rozlaniem koloru pod przezroczystosc
import cv2,numpy as np,sys
d,out=sys.argv[1],sys.argv[2]
def dil(a):
  rgb=a[:,:,:3].astype(np.float32);m=(a[:,:,3:]>128).astype(np.float32);res=rgb*m
  for s in(2,4,8,16,32,64):
    b=cv2.GaussianBlur(rgb*m,(0,0),s);w=cv2.GaussianBlur(m[:,:,0],(0,0),s)[:,:,None]
    if s==2:cur=np.zeros_like(rgb);done=np.zeros_like(m)
    ok=((w>.004)&(done<.5)).astype(np.float32);cur=cur+ok*b/np.maximum(w,1e-5);done=np.maximum(done,ok)
  return np.where(m>0,rgb,cur)
A=np.zeros((2048,2048,4),np.uint8);N=np.full((2048,2048,3),(255,128,128),np.uint8)
for i in range(8):
  a=cv2.imread(f'{d}/imp_{i}_A.png',-1);n=cv2.imread(f'{d}/imp_{i}_N.png',-1)
  y,x=(i//4)*1024,(i%4)*512;ys,xs=np.where(a[:,:,3]>128);print(i,xs.min(),xs.max(),ys.min(),ys.max())
  A[y:y+1024,x:x+512,:3]=dil(a).clip(0,255);A[y:y+1024,x:x+512,3]=a[:,:,3];n[:,:,3]=a[:,:,3];N[y:y+1024,x:x+512]=dil(n).clip(0,255)
cv2.imwrite(out+'/trees_a.webp',A,[cv2.IMWRITE_WEBP_QUALITY,86]);cv2.imwrite(out+'/trees_n.webp',cv2.resize(N,(1024,1024),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,85])
v=(A[:,:,:3]*(A[:,:,3:]/255.)+190*(1-A[:,:,3:]/255.));cv2.imwrite(d+'/trees_v.jpg',cv2.resize(v.astype(np.uint8),(1200,1200),interpolation=cv2.INTER_AREA))
