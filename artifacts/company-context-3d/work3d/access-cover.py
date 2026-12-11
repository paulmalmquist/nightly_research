from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from subprocess import check_output
D=Path(__file__).resolve().parent/'access-frames'
out=D.parents[1]/'deliverables/access/claim-trace-overview.jpg'
out.parent.mkdir(parents=True,exist_ok=True)
W,H=1700,963
bg='#f8f8f2';ink='#183c38';muted='#49645c';line='#c7d2c9';accent='#21675b'
outimg=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(outimg)
def font(fam,s):
 path=check_output(['fc-match',fam,'--format=%{file}']).decode()
 return ImageFont.truetype(path,s)
large=font('DM Sans:style=Bold',55);bold=font('DM Sans:style=Bold',33);reg=font('DM Sans',27);small=font('DM Mono',21)
d.text((50,28),'COMPANY CONTEXT & SEMANTIC LAYER',font=small,fill=accent)
d.text((50,65),'Did lot A17 pass reinspection R42?',font=large,fill=ink)
d.line((50,149,W-50,149),fill=line,width=2)
for x,key,title,result,sub in [(50,'member','Supplier Quality member','Claude receives the team’s summary.','Jira and BigQuery appear as references.'),(875,'nonmember','Nonmember','Claude receives the BigQuery row.','An independent grant allows the row read.')]:
 d.text((x,169),title,font=bold,fill=ink)
 im=Image.open(D/(key+'-answer.jpg')).convert('RGB');im.thumbnail((770,575),Image.Resampling.LANCZOS)
 outimg.paste(im,(x+(770-im.width)//2,228+(575-im.height)//2))
 d.text((x,815),result,font=reg,fill=ink);d.text((x,854),sub,font=reg,fill=muted)
d.line((850,174,850,893),fill=line,width=2);d.line((50,908,W-50,908),fill=line,width=2)
d.text((50,924),'ILLUSTRATIVE RUNS',font=small,fill=muted)
d.text((W-50,924),'Both callers receive “Lot A17 passed reinspection R42.”',anchor='ra',font=small,fill=ink)
outimg.save(out,quality=91,subsampling=0,optimize=True)
