. /tmp/env.sh; cd ${D:-/tmp/join/next}; one(){ PORT=$1 T=${T:-500} bash /tmp/srv2.sh $PWD $1 $2 > /tmp/a-$2.log 2>&1; echo "$? $2" >> /tmp/again.log; }
: >/tmp/again.log; (awk 'NR%2' $1|while read f; do one 8942 $f </dev/null; done)& (awk 'NR%2==0' $1|while read f; do one 8943 $f </dev/null; done)& wait; echo done>>/tmp/again.log
