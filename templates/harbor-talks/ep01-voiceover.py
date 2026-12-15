import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
VOICE={"maya":("af_bella",1.04),"nora":("af_heart",0.98)}
lines = [
 ("maya","s1","I don't get it. We make sales every month, but there's never enough cash!"),
 ("nora","s2","Quick question. Are you tracking your expenses, unpaid invoices, and cash flow?"),
 ("maya","s3","Honestly? I just check my bank balance."),
 ("nora","s4","That's the problem. Your bank balance doesn't tell the whole story."),
 ("nora","s5","It doesn't show unpaid invoices, upcoming bills, or money that's already spoken for."),
 ("maya","s6","So what should I do?"),
 ("nora","s7","Start with clean books and a monthly cash flow report. Then you'll see exactly where your money goes."),
 ("nora","s8","Accounting Harbor. Guiding your finances, securing your future."),
]
sr=24000; t=0.35; out=[]; tracks={"maya":[], "nora":[]}; full=[np.zeros(int(sr*0.35))]
cur=int(sr*0.35)
for i,(who,sc,txt) in enumerate(lines):
    v,sp=VOICE[who]
    samples,_=k.create(txt, voice=v, speed=sp, lang="en-us")
    samples=samples.astype(np.float32); d=len(samples)/sr
    out.append(dict(who=who,scene=sc,text=txt,start=round(t,3),end=round(t+d,3)))
    full.append(samples)
    gap = 0.45 if (i+1<len(lines) and lines[i+1][0]!=who) else 0.3
    if i+1<len(lines) and lines[i+1][2].startswith("Accounting Harbor"): gap=0.7
    full.append(np.zeros(int(sr*gap))); t+=d+gap
full.append(np.zeros(int(sr*1.6))); t+=1.6
audio=np.concatenate(full)
sf.write("vo.wav", audio, sr)
# per-frame mouth openness per speaker (30fps), from RMS envelope
fps=30; n=int(np.ceil(t*fps)); mouth={"maya":[0.0]*n,"nora":[0.0]*n}
for L in out:
    s0=int(L["start"]*sr); s1=int(L["end"]*sr); seg=audio[s0:s1]
    for f in range(int(L["start"]*fps), int(np.ceil(L["end"]*fps))):
        a=int(f/fps*sr)-s0; b=a+int(sr/fps)
        a=max(0,a); b=min(len(seg),b)
        if b<=a: continue
        r=float(np.sqrt((seg[a:b]**2).mean()))
        mouth[L["who"]][f]=r
for w in mouth:
    arr=np.array(mouth[w]); mx=np.percentile(arr[arr>0],95) if (arr>0).any() else 1
    arr=np.clip(arr/mx,0,1)**0.8
    # light smoothing
    sm=np.convolve(arr,[0.25,0.5,0.25],mode="same")
    mouth[w]=[round(float(x),3) for x in sm]
json.dump(dict(lines=out,total=round(t,3),fps=fps,mouth=mouth), open("timeline.json","w"))
for L in out: print(L["who"],L["start"],L["end"],L["text"])
print("total",round(t,2))
