F=(alpaca lima arequipa valle mpnebbia cusco arcobaleno); G=(0.55 0.05 0.5 0.6 0.5 0.62 0.46); : > rperu/l.txt
uno(){ i=$1
 ffmpeg -v error -y -i vperu/v$i.wav -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.12,apad=pad_dur=0.19" -ar 48000 -ac 2 rperu/a$i.wav
 D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 rperu/a$i.wav); N=$(python3 -c "print(round($D*30))"); T=$(python3 -c "print($N/30)")
 ffmpeg -v error -y -i grandi/${F[$i]}.jpg -i rperu/o$i.png -i rperu/a$i.wav -filter_complex "[0]scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840:(iw-2160)*${G[$i]}:0,zoompan=z='1+0.08*on/$N':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=$N:s=1080x1920:fps=30[v];[v][1]overlay,format=yuv420p[o];[2]apad,atrim=0:$T[a]" -map "[o]" -map "[a]" -t $T -c:v libx264 -preset veryfast -crf 17 -r 30 -c:a aac -b:a 192k rperu/s$i.mp4; }
for i in 0 1 2 3 4 5 6; do uno $i & echo "file s$i.mp4" >> rperu/l.txt; done; wait
cd rperu; ffmpeg -v error -y -f concat -safe 0 -i l.txt -af loudnorm=I=-15:TP=-1.5 -ar 48000 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart peru-route.mp4
D=0; for i in 0 1 2 3 4 5 6; do t=$(ffprobe -v error -show_entries format=duration -of csv=p=0 s$i.mp4); m=$(python3 -c "print($D+$t/2)"); ffmpeg -v error -y -ss $m -i peru-route.mp4 -frames:v 1 k$i.png; D=$(python3 -c "print($D+$t)"); done; montage k?.png -geometry 270x480+4+4 -tile 7x f.jpg
ffprobe -v error -show_entries format=duration,size -of csv peru-route.mp4; ffmpeg -hide_banner -i peru-route.mp4 -af volumedetect -f null - 2>&1 | grep -E 'mean|max_vol'
