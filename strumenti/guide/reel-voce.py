import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin')
L=["Ten nights in Peru. The order is everything.","Two nights in Lima, at sea level.","Two in Arequipa, right under the volcanoes.","Then skip Cusco. Sleep down in the Sacred Valley, two nights.","One night for Machu Picchu. Buy that ticket first.","Now you're ready for Cusco. Three nights, way up high.","Save this. Your lungs will thank you."]
for i,t in enumerate(L):
    a,sr=k.create(t,voice='am_michael',speed=1.05,lang='en-us');sf.write(f'vperu/v{i}.wav',a,sr);print(i,round(len(a)/sr,2))
