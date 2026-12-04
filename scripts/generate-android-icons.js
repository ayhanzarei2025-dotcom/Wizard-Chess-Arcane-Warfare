import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root=process.cwd();
const svg=await fs.readFile(path.join(root,'public/icon.svg'));
const res=path.join(root,'android/app/src/main/res');
const densities=[
  ['mdpi',48],['hdpi',72],['xhdpi',96],['xxhdpi',144],['xxxhdpi',192]
];
for(const [density,size] of densities){
  const dir=path.join(res,'mipmap-'+density);
  await fs.mkdir(dir,{recursive:true});
  await sharp(svg).resize(size,size,{fit:'contain'}).png().toFile(path.join(dir,'ic_launcher.png'));
  await sharp(svg).resize(size,size,{fit:'contain'}).png().toFile(path.join(dir,'ic_launcher_round.png'));
}
const adaptive=[
  ['mdpi',108],['hdpi',162],['xhdpi',216],['xxhdpi',324],['xxxhdpi',432]
];
for(const [density,size] of adaptive){
  const dir=path.join(res,'mipmap-'+density);
  await sharp(svg).resize(size,size,{fit:'contain'}).png().toFile(path.join(dir,'ic_launcher_foreground.png'));
}
const anydpi=path.join(res,'mipmap-anydpi-v26');
await fs.mkdir(anydpi,{recursive:true});
const adaptiveXml=`<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`;
await fs.writeFile(path.join(anydpi,'ic_launcher.xml'),adaptiveXml);
await fs.writeFile(path.join(anydpi,'ic_launcher_round.xml'),adaptiveXml);
const values=path.join(res,'values');
await fs.mkdir(values,{recursive:true});
await fs.writeFile(path.join(values,'ic_launcher_background.xml'),`<?xml version="1.0" encoding="utf-8"?>
<resources><color name="ic_launcher_background">#101a2b</color></resources>
`);
console.log('Generated chess pawn launcher icons for Android.');
