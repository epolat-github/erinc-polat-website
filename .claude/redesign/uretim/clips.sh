#!/bin/bash
P=/Users/erincpolat/Desktop/projects/erinc-polat-website/public/projects
enc(){ ffmpeg -v error -y $1 -i "$2" -vf "$3" -c:v libx264 -preset medium -pix_fmt yuv420p -movflags +faststart -an -crf $4 $5; }
enc "" $P/fitnlit/fitlit-onboarding-parallax.mp4 "crop=764:1614:158:112,scale=400:-2,fps=30" 27 vid/onbp.mp4 &
enc "" $P/fitnlit/fitlit-meal-photo.mp4 "crop=764:1614:158:112,scale=400:-2,fps=30" 27 vid/mealp.mp4 &
enc "-ss 7 -t 13" $P/jourlay/jourlay-showcase.mp4 "setpts=PTS/1.2,scale=1120:-2,fps=30" 28 vid/jlist.mp4 &
wait
ffmpeg -v error -y -ss 2.2 -i vid/onbp.mp4 -frames:v 1 -q:v 3 img/onbp.jpg
ffmpeg -v error -y -ss 3.3 -i vid/mealp.mp4 -frames:v 1 -q:v 3 img/mealp.jpg
ffmpeg -v error -y -ss 6.6 -i vid/jlist.mp4 -frames:v 1 -q:v 3 img/jlist.jpg
ffmpeg -v error -y -i vid/jlist.mp4 -vf "fps=1,scale=380:-1,tile=4x3" -frames:v 1 fr/jl.png
