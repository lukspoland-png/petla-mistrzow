# HDRI (.hdr) -> niebo.webp: gorna polkula, kodowanie x=(L/(1+L))^(1/2.2), horyzont wyrownany per azymut
import cv2,numpy as np,sys
src,out,ctrl,mean,W=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4]),int(sys.argv[5])
im=cv2.imread(src,cv2.IMREAD_UNCHANGED).astype(np.float32)
h,w=im.shape[:2]
pts=[tuple(map(float,p.split(':'))) for p in ctrl.split(',')]
xs=np.arange(W)/W
e0=np.interp(xs,[p[0] for p in pts],[p[1] for p in pts])
k=np.hanning(int(W*.04)|1);k/=k.sum();e0=np.convolve(np.concatenate([e0,e0,e0]),k,'same')[W:2*W]
H=W//4
e=(1-(np.arange(H)+.5)/H)*90
E=e[:,None]; S=e0[None]+E*(1-e0[None]/90)
S=np.where(E<45, e0[None]*np.clip(1-E/45,0,1)**1.5+E, E)   # przesuniecie tylko przy horyzoncie
my=((90-S)/180*h-.5).astype(np.float32); mx=np.broadcast_to((xs*w)[None],my.shape).astype(np.float32)
o=cv2.remap(im,mx,my,cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
lum=o@np.array([.07,.72,.21],np.float32)
o*=mean/np.median(lum); lum*=mean/np.median(lum)
b=cv2.GaussianBlur(lum,(0,0),W/500); y,x=np.unravel_index(b.argmax(),b.shape)
print(out,'sun u',x/W,'elev',e[y],'peak',b.max(),'max',lum.max())
o=np.clip(o,0,40); enc=(o/(1+o))**(1/2.2)
cv2.imwrite(out,(enc*255+np.random.rand(*enc.shape)*.8).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,95])

s=cv2.resize(enc,(W//2,H//2),interpolation=cv2.INTER_AREA)
cv2.imwrite(out.replace('.webp','_s.webp'),(s*255+.5).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
