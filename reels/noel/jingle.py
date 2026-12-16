# Jingle Bells (J. L. Pierpont, 1857 — domaine public), arrangement synthétisé maison
import numpy as np, wave, sys
SR=44100; BPM=150; B=60/BPM
N={'C4':261.63,'D4':293.66,'E4':329.63,'F4':349.23,'G4':392.0,'A4':440.0,'B4':493.88,'C5':523.25,'D5':587.33,'G3':196.0,'C3':130.81,'F3':174.61,'G2':98.0,'D3':146.83}
mel=[('E4',1),('E4',1),('E4',2),('E4',1),('E4',1),('E4',2),('E4',1),('G4',1),('C4',1.5),('D4',.5),('E4',4),
     ('F4',1),('F4',1),('F4',1.5),('F4',.5),('F4',1),('E4',1),('E4',1),('E4',.5),('E4',.5),('E4',1),('D4',1),('D4',1),('E4',1),('D4',2),('G4',2),
     ('E4',1),('E4',1),('E4',2),('E4',1),('E4',1),('E4',2),('E4',1),('G4',1),('C4',1.5),('D4',.5),('E4',4),
     ('F4',1),('F4',1),('F4',1.5),('F4',.5),('F4',1),('E4',1),('E4',1),('E4',.5),('E4',.5),('G4',1),('G4',1),('F4',1),('D4',1),('C4',4)]
bass=['C3','G2','C3','G2','C3','G2','C3','G2','F3','C3','C3','G2','D3','G2','G2','D3']*2
dur=float(sys.argv[1]) if len(sys.argv)>1 else 21
n=int(SR*dur); out=np.zeros(n)
def tone(f,t0,d,amp,kind='pluck'):
    i0=int(t0*SR); m=int(d*SR);
    if i0>=n: return
    m=min(m,n-i0); t=np.arange(m)/SR
    if kind=='pluck':
        s=(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*3.2)
    elif kind=='bell':
        s=(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)+.25*np.sin(2*np.pi*f*5.4*t))*np.exp(-t*4)
    else:
        s=np.sin(2*np.pi*f*t)*np.exp(-t*1.5)
    s*=np.minimum(1,t/0.006)
    out[i0:i0+m]+=amp*s
t=0.0; loop=0
while t<dur:
    for nm,b in mel:
        tone(N[nm]*2,t,b*B+0.4,0.22,'bell'); tone(N[nm],t,b*B+0.3,0.18,'pluck'); t+=b*B
        if t>dur: break
k=0; t=0.0
while t<dur:
    tone(N[bass[k%len(bass)]],t,2*B,0.28,'bass'); t+=2*B; k+=1
# grelots (sleigh bells) sur chaque temps
rng=np.random.default_rng(3); t=0.0
while t<dur:
    i0=int(t*SR); m=min(int(0.12*SR),n-i0)
    if m>0:
        nz=rng.standard_normal(m)*np.exp(-np.arange(m)/SR*35)
        nz=np.diff(np.concatenate([[0],nz]))  # passe-haut grossier
        out[i0:i0+m]+=0.10*nz
    t+=B/2
out=np.tanh(out*1.2)*0.8
fade=int(1.5*SR); out[-fade:]*=np.linspace(1,0,fade)
pcm=(out*32767).astype(np.int16)
w=wave.open(sys.argv[2] if len(sys.argv)>2 else 'jingle.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
