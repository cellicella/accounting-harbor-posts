import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
lines = [
 ("s1","Are you paying the same bill twice?"),
 ("s1","It happens to small businesses more often than you'd think."),
 ("s2","Duplicate payments usually slip through in three ways."),
 ("s2","An invoice arrives by email, and again by mail."),
 ("s2","A vendor reminder looks like a brand new bill."),
 ("s2","Or a bill is paid by card, then paid again by check."),
 ("s3","The fix is a simple accounts payable routine."),
 ("s3","Match every bill to a receipt or purchase order."),
 ("s3","Check invoice numbers before you pay."),
 ("s3","And reconcile your accounts every month."),
 ("s4","At Accounting Harbor, we manage accounts payable for U.S. small businesses."),
 ("s4","Visit accounting harbor dot com, and let's talk."),
]
sr=24000; t=0.5; out=[]; audio=[np.zeros(int(sr*0.5))]
for i,(sc,txt) in enumerate(lines):
    samples, sr = k.create(txt, voice="af_heart", speed=1.0, lang="en-us")
    d=len(samples)/sr
    out.append(dict(scene=sc,text=txt,start=round(t,3),end=round(t+d,3)))
    audio.append(samples.astype(np.float32))
    gap = 0.55 if (i+1<len(lines) and lines[i+1][0]!=sc) else 0.28
    audio.append(np.zeros(int(sr*gap))); t+=d+gap
audio.append(np.zeros(int(sr*1.5))); t+=1.5
sf.write("vo.wav", np.concatenate(audio), sr)
json.dump(dict(lines=out,total=round(t,3)), open("timeline.json","w"), indent=1)
print(json.dumps(out,indent=0)); print("total",t)
