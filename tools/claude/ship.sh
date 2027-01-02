# ship.sh REF : checks and publishes REF to main, waits for the deploy
cd /tmp/join; git fetch -q; R=$(git rev-parse $1); git merge-base --is-ancestor origin/main $R || { echo "NOT on main"; exit 1; }
X=$(git diff --name-only origin/main $R|grep -v "^next/"); [ -n "$X" ] && { echo "outside next: $X"; exit 1; }
git show $R:next/index.html > /tmp/ni.html; git show origin/main:next/index.html > /tmp/oi.html
for f in $(grep -oE '(src|href)="[^"]*\.(js|css)\?v=[0-9]*' /tmp/ni.html|sed -E 's/(src|href)="//');do n=${f%%\?*};v=${f##*=};o=$(grep -o "\"$n?v=[0-9]*" /tmp/oi.html|grep -o '[0-9]*$'); if ! git diff --quiet origin/main $R -- next/$n && [ "$o" = "$v" ];then echo "stale $n";exit 1;fi; done
git push -q origin $R:refs/heads/main || exit 1; H=${R:0:7}; for i in $(seq 14); do sleep 14; r=$(gh api "repos/aycooper1-png/Pirate-World/actions/runs?per_page=1" --jq '.workflow_runs[0]|.head_sha[0:7]+" "+.status+" "+(.conclusion//"")'); case "$r" in $H*completed*) break;; esac; done; echo "$r"
