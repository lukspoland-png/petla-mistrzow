"""Sklada paczke dzwiekow V8 (petle i pojedyncze odglosy, WAV 48 kHz) w jeden plik mp3 dla gry.
uzycie: python -I dzwiek_v8.py <folder paczki> <wyjscie.mp3> <mapa.json> [jakosc 0..1]
Kazda petla ma z obu stron okresowy zapas, zeby kodowanie mp3 nie popsulo szwu. Impuls na poczatku pliku pozwala grze
zmierzyc opoznienie dekodera, dzieki temu wszystkie petle ruszaja z tej samej fazy walu."""
import sys,json,os,numpy as np,soundfile as sf
D,OUT,MAP=sys.argv[1:4];Q=float(sys.argv[4]) if len(sys.argv)>4 else .45
SR=48000;PRE=int(.06*SR);F=json.load(open(D+'/manifest.json'))['files'];rd=lambda f:sf.read(D+'/'+f)[0]
Z=[];P=[]
for lay,pre,lo in(('ex_on','on',0),('ex_off','off',0),('in_on','in',2400)):
    for f in F:
        if f['layer']==lay and f['reference']>lo:Z.append((pre+str(round(f['reference'])),f['reference'],rd(f['file'])))
Z.append(('sc',6000,rd('Loops/supercharger_whine_6000rpm.wav')));Z.append(('nroar',0,rd('Loops/nitrous_flame_loop.wav')))
for i in range(8):P.append((f'pop{i}',rd(f'OneShots/popcorn_pop_0{i+1}.wav')))
for i in range(4):P.append((f'bang{i}',rd(f'OneShots/backfire_flame_0{i+1}.wav')))
for n,f in(('nburst','nitrous_burst_start'),('flut','bypass_valve_flutter'),('swoosh','bypass_valve_swoosh'),('starter','starter_crank')):P.append((n,rd(f'OneShots/{f}.wav')))
buf=[np.zeros(int(.25*SR))];buf[0][int(.05*SR)]=.95;buf[0][int(.05*SR)+1]=-.95;pos=len(buf[0]);M={}
for k,r,x in Z:M[k]=[pos+PRE-int(.05*SR),len(x),r];buf+=[x[-PRE:],x,x[:PRE],np.zeros(480)];pos+=len(x)+2*PRE+480
for k,x in P:
    e=np.abs(x)>2e-4*np.abs(x).max();n=int(min(len(x),len(x)-e[::-1].argmax()+240));x=x[:n];M[k]=[pos-int(.05*SR),n,0];buf+=[x,np.zeros(1440)];pos+=n+1440
a=np.concatenate(buf);sf.write(OUT,a,SR,format='MP3',subtype='MPEG_LAYER_III',bitrate_mode='VARIABLE',compression_level=Q);json.dump(M,open(MAP,'w'),separators=(',',':'))
# kontrola: odczyt mp3, blad szwu i faza kazdej petli wzgledem oryginalu
b=sf.read(OUT)[0];at=np.abs(b[:9600]).argmax();w=[]
for k,r,x in Z:
    s=at+M[k][0];y=b[s:s+len(x)];X=np.fft.rfft(x);Y=np.fft.rfft(y);c=np.fft.irfft(X.conj()*Y,len(x));j=int(c.argmax());j=j-len(x) if j>len(x)/2 else j
    w.append((k,j,round(float(np.dot(x,y)/np.sqrt(np.dot(x,x)*np.dot(y,y))),4),round(float(abs(y[0]-y[-1])/np.quantile(np.abs(np.diff(y)),.999)),2)))
print('%.1f s, %d kB'%(len(a)/SR,os.path.getsize(OUT)//1024));print('petla, przesuniecie probek, zgodnosc, szew/99.9%:',*w,sep='\n ')
