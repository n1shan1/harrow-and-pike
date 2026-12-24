# Makes every picture again. It takes about 20 minutes on an Apple M2. Then run: node cut.mjs
mkdir -p out
G(){ node run.mjs "out/$1.png" "$2" "$3" "$4" "$5" "$6" 2>&1 | grep -v "^ *at" | tail -1; }
G hero-wide hero 2400 1350 110 '{"target":[161,96,-74],"fov":9.8,"down":0.32,"slide":0.38,"chimney":280}'
G hero-tall hero 1100 1100 100 '{"target":[196,93,-74],"fov":9.4,"down":0.32,"slide":0.38,"chimney":250}'
for i in 1 2 3 4 5 6; do MASK=out/mask-$i.png G layer-$i section 1400 1120 80 "{\"upto\":$i,\"height\":136,\"target\":[60,21,-38]}"; done
for k in slate asphalt copper shake; do G material-$k closeup 1000 1150 70 "{\"kind\":\"$k\"}"; done
G worn storm 1700 1068 70 '{}'
G renewed storm 1700 1068 70 '{"after":1}'
G example-slate valley 1600 1120 70 '{"target":[276,64,-50]}'
G example-copper bay 1600 1120 70 '{}'
G example-cedar gable 1600 1120 70 '{"kind":"shake"}'
G example-asphalt gable 1600 1120 70 '{"kind":"asphalt"}'
G detail-flashing hero 1500 1072 70 '{"target":[338,104,-120],"fov":3.6,"down":0.36,"yaw":0.5}'
G detail-eave hero 1500 1072 70 '{"target":[150,8,-12],"fov":2.6,"down":0.3,"yaw":0.55}'
echo DONE
