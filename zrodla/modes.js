// Cztery oblicza pogody i cztery poziomy jakosci
import * as THREE from 'three';
const dir=(az,el)=>{const a=az*Math.PI/180,e=el*Math.PI/180;return new THREE.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));};
export const MODES={
  zloto:{n:'Złota godzina',o:'Tor wyścigowy, dramatyczne chmury',track:'tor',sky:'sky_golden.webp',skyMode:0,sunU:.5996,sun:dir(-38,6.7),light:dir(-38,13),lightC:[1.,.60,.30],lightI:8.5,envI:1.15,gain:1.0,disk:26,cloud:[.93,.80],wind:[.0011,.0006],fogC:[.40,.35,.33],fogS:[1.25,.62,.24],fog:[.00062,.012,0,.35],amb:[.46,.48,.55],wet:0,rain:0,night:0,lights:.25,beams:0,exp:1.0,bloom:.055,rays:.34,flare:1.0,sat:1.06,con:1.10,vig:.38,lift:[.006,.010,.022],gainC:[1.035,1.0,.955],ground:[.055,.05,.042],flood:[1.2,1.1,.9],floodG:.05,
    phys:{grip:19,aero:.45,acc:10.5,pow:560,top:80,brake:17,slide:0,gravel:0},prof:[20.5,77,14.5]},
  deszcz:{n:'Ulewa',o:'Mokry tor, mgła i reflektory',track:'tor',sky:'sky_rain.webp',skyMode:1,sunU:.4694,sun:dir(-40,32),light:dir(-40,55),lightC:[.72,.82,1.],lightI:.55,envI:1.25,gain:.74,disk:0,cloud:[0,0],wind:[.003,.001],fogC:[.105,.120,.140],fogS:[.125,.14,.155],fog:[.0040,.030,0,1],amb:[.26,.30,.36],wet:1,rain:1,night:0,lights:1.25,beams:.040,exp:1.42,bloom:.085,rays:0,flare:0,sat:.90,con:1.07,vig:.42,lift:[.004,.010,.020],gainC:[.97,1.0,1.03],ground:[.045,.05,.055],flood:[14,13,11],floodG:.55,spot:15,
    phys:{grip:14.5,aero:.35,acc:9,pow:520,top:74,brake:12.5,slide:0,gravel:0},prof:[15,71,11]},
  noc:{n:'Noc w mieście',o:'Neony i mokre ulice',track:'miasto',sky:'sky_rain.webp',skyMode:2,sunU:.4694,sun:dir(-40,32),light:dir(20,70),lightC:[.55,.62,1.],lightI:.22,envI:.95,gain:1.0,disk:0,cloud:[0,0],wind:[.002,.001],fogC:[.050,.036,.058],fogS:[.06,.04,.06],fog:[.0021,.020,0,.5],amb:[.085,.075,.115],wet:1,rain:.22,night:1,lights:1.35,beams:.028,exp:1.18,bloom:.10,rays:0,flare:0,sat:1.02,con:1.08,vig:.40,lift:[.006,.004,.018],gainC:[1.0,.99,1.02],ground:[.03,.022,.022],spot:10.5,trails:1,
    phys:{grip:17,aero:.35,acc:10,pow:540,top:78,brake:15,slide:0,gravel:0},prof:[17.5,75,12.5]},
  rajd:{n:'Rajd o zachodzie',o:'Szuter, kurz i latające kamienie',track:'rajd',sky:'sky_rally.webp',skyMode:3,sunU:.6002,sun:dir(-30,4.2),light:dir(-30,12),lightC:[1.,.56,.27],lightI:8.,envI:1.05,gain:.92,disk:18,cloud:[.55,.72],wind:[.0008,.0005],fogC:[.36,.25,.20],fogS:[1.1,.50,.20],fog:[.00055,.012,0,.6],amb:[.42,.38,.42],wet:0,rain:0,night:0,lights:.55,beams:0,exp:1.02,bloom:.045,rays:.17,flare:.75,sat:.98,con:1.14,vig:.40,lift:[.004,.005,.016],gainC:[1.02,1.0,.96],ground:[.13,.085,.05],mud:.8,
    phys:{grip:11.5,aero:.1,acc:9.5,pow:430,top:56,brake:10.5,slide:1,gravel:1},prof:[11.5,52,8.5]},
};
export const QUAL=[
  {n:'Niska',lvl:0,scale:.62,maxPx:640*1138,msaa:0,shadow:1024,shR:34,mb:5,rays:0,refl:.22,aniso:2,terrain:90,trees:750,parts:220,rainN:1200,rocks:260,signs:24,hi:0,mir:3,rough:1},
  {n:'Średnia',lvl:1,scale:.80,maxPx:900*1600,msaa:0,shadow:1536,shR:48,mb:7,rays:1,refl:.33,aniso:4,terrain:130,trees:1400,parts:420,rainN:2600,rocks:420,signs:36,hi:0,mir:2},
  {n:'Wysoka',lvl:2,scale:1,maxPx:1200*2133,msaa:2,shadow:2048,shR:62,mb:11,rays:1,refl:.5,aniso:8,terrain:180,trees:2300,parts:700,rainN:4500,rocks:650,signs:48,hi:1,mir:1},
  {n:'Ultra',lvl:3,scale:1,dpr:2,maxPx:2160*3840,msaa:4,shadow:4096,shR:85,mb:17,rays:1,refl:.75,aniso:16,terrain:230,trees:3600,parts:1100,rainN:7000,rocks:900,signs:60,hi:1,mir:1},
];
