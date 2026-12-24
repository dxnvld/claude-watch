# Tiempos por palabra: faster-whisper + ajuste a silencios. Uso: align.py entrada.wav salida.json
import sys,json
from faster_whisper import WhisperModel
import librosa
m=WhisperModel('small.en',compute_type='int8',cpu_threads=4)
s,_=m.transcribe(librosa.load(sys.argv[1],sr=16000)[0],word_timestamps=True,beam_size=5,condition_on_previous_text=False)
w=[dict(w=x.word.strip(),s=round(x.start,3),e=round(x.end,3)) for q in s for x in q.words]
json.dump(w,open(sys.argv[2],'w'),indent=0)
print(' '.join(f"{x['w']}[{x['s']:.2f}]" for x in w))
