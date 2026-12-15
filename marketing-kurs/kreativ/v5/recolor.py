# Fon (cyan) rangini to'q ko'kka almashtirish, ko'ylakdagi cyan aksni neytrallash
import cv2,numpy as np
im=cv2.imread('np.jpg'); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(np.int16)
h,s,v=hsv[:,:,0],hsv[:,:,1],hsv[:,:,2]
m=((h>82)&(h<108)&(s>175)).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(m)
keep=np.zeros_like(m)
for i in range(1,n):
  if st[i,4]>50000: keep[lab==i]=1
keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
mf=cv2.GaussianBlur(keep.astype(np.float32),(0,0),1.5)
nh=(h*(1-mf)+118*mf); ns=(s*(1-mf)+200*mf); nv=(v*(1-mf)+(v*1.08)*mf)
out=cv2.cvtColor(np.dstack([nh,ns,nv]).clip(0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
spill=((h>80)&(h<110)&(s<=175)&(keep==0))
o2=cv2.cvtColor(out,cv2.COLOR_BGR2HSV).astype(np.int16)
o2[:,:,1]=np.where(spill,o2[:,:,1]*0.25,o2[:,:,1])
out=cv2.cvtColor(o2.clip(0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
cv2.imwrite('np_blue.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,95])
print(out[20,20][::-1], out[20,1500][::-1])
