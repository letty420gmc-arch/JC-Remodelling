"""Builds web-ready assets from the raw downloads. Usage: python3 tools/prepare-assets.py <raw_dir>
Re-saves every photo without EXIF, so no camera or GPS metadata is published."""
import sys, subprocess, pathlib
from PIL import Image, ImageOps
RAW = pathlib.Path(sys.argv[1]); OUT = pathlib.Path('site/assets')
def save(im, name, side=1100, q=76, folder='img'):
    im = ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((side, side), Image.LANCZOS)
    im.save(OUT/folder/f'{name}.webp', 'WEBP', quality=q, method=6)
def crop_frac(im, box):
    w, h = im.size; return im.crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h)))
PHOTOS = {
 'blue1':'ig_DWW5g06kYse_00.jpg','blue2':'ig_DWW5g06kYse_02.jpg','blue3':'ig_DWW5g06kYse_01.jpg',
 'kit1':'ig_DX619UyjfQd_00.jpg','kit2':'ig_DX619UyjfQd_03.jpg','kit3':'ig_DX619UyjfQd_01.jpg',
 'dark1':'ig_DXb6PfHDZ4D_02.jpg','dark2':'ig_DXb6PfHDZ4D_04.jpg','dark3':'ig_DXb6PfHDZ4D_01.jpg',
 'oak1':'ig_DWyg9TPkeuf_04.jpg','oak2':'ig_DWyg9TPkeuf_00.jpg',
 'marble1':'IMG-0018.jpg','marble2':'IMG-0020.jpg','vanity1':'IMG-0021.jpg','vanity2':'IMG-0101.jpg',
 'fire':'Fireplace-2.jpg','tub':'EBBD6-FC7-8-C1-C-4989-9-F10-0-C54-FA2-FA312.jpg','subway':'829-E454-C-6-BF3-401-E-9-A43-9435-FEB652-D0.jpg',
 'stairs':'5.jpg','sunroom':'20241217-235005000-i-OS-1.jpg','living':'1.jpg','shower3':'EBF50-A19-0-C82-44-C4-BF92-B78-A85-AA63-CB.jpg',
 'ba_floor_b':'ig_DYSYV8UkTXc_06.jpg','ba_floor_a':'ig_DYSYV8UkTXc_07.jpg',
 'ba_bath_b':'ig_DYSYV8UkTXc_02.jpg','ba_bath_a':'ig_DYSYV8UkTXc_03.jpg',
 'ba_base_b':'ig_DYSYV8UkTXc_04.jpg','ba_base_a':'ig_DYSYV8UkTXc_05.jpg',
 'closet':'ig_DYSYV8UkTXc_11.jpg','porch_ext':'Whats-App-Image-2025-11-11-at-17-53-18.jpg',
}
for k, f in PHOTOS.items(): save(Image.open(RAW/'img'/f), k)
# Stages of the porch addition, cut from the company's own video above the burned-in captions
for k, t in {'p_patio':2.2,'p_frame':4.4,'p_wrap':12.6,'p_inside':19.2,'p_sided':25.0,'p_room':37.0,'p_light':44.0}.items():
    tmp = RAW/f'{k}.png'
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-ss',str(t),'-i',str(RAW/'vid'/'ig_DO8_oKwkV2R.mp4'),'-frames:v','1',str(tmp)], check=True)
    save(crop_frac(Image.open(tmp), (0, 0, 1, .575)), k, q=80)
TEX = {'t_blue':('blue2',(.14,.16,.34,.36)),'t_marble':('marble2',(.50,.62,.68,.80)),'t_dark':('dark2',(.14,.64,.46,.84)),
 't_oak':('oak1',(.30,.55,.62,.79)),'t_granite':('kit1',(.45,.70,.75,.90)),'t_subway':('subway',(.50,.28,.68,.40)),'t_navy':('tub',(.04,.42,.13,.51)),'t_stone':('fire',(.36,.41,.52,.49))}
for k,(src,box) in TEX.items():
    im = crop_frac(Image.open(OUT/'img'/f'{src}.webp'), box); ImageOps.fit(im,(256,256)).save(OUT/'tex'/f'{k}.webp','WEBP',quality=82)
logo = Image.open(RAW/'img'/'Asset-46-300x-8-min.png').convert('RGBA'); logo.thumbnail((640,640), Image.LANCZOS); logo.save(OUT/'img'/'logo.png', optimize=True)
white = Image.new('RGBA', logo.size, (255,255,255,0)); white.putalpha(logo.getchannel('A')); white.save(OUT/'img'/'logo-white.png', optimize=True)
subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',str(RAW/'vid'/'ig_DO8_oKwkV2R.mp4'),'-vf','scale=720:-2','-an','-c:v','libx264','-crf','27','-preset','slow','-movflags','+faststart','-map_metadata','-1',str(OUT/'vid'/'porch.mp4')], check=True)
