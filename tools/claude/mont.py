from PIL import Image;import glob,sys
f=[x for x in sorted(glob.glob('/tmp/rs/'+sys.argv[1]))];W=int(sys.argv[3]);c=int(sys.argv[4]);ims=[Image.open(x).convert('RGB') for x in f];ims=[i.resize((W,int(i.height*W/i.width))) for i in ims];h=max(i.height for i in ims)
s=Image.new('RGB',(W*c,h*((len(ims)+c-1)//c)))
for n,i in enumerate(ims):s.paste(i,(n%c*W,n//c*h))
s.save(sys.argv[2],quality=84);print([x.split('/')[-1] for x in f])
