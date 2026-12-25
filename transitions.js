// Two still images, one normalized progress value. The same draw call powers PNG and video.
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export function render(canvas,state,images,t,short,still){
 const h=short,w=state.format==='wide'?Math.round(h*16/9):h
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const g=canvas.getContext('2d',{alpha:false})
 const [a,b]=images.frames,mid=state.progress/100
 const p=still?mid:ease((t-.45)/2.3)*mid+ease((t-3.4)/2.2)*(1-mid)-ease((t-6.3)/1.7)
 function picture(img,offset=0){
  const r=Math.min(w/img.width,h/img.height),W=r*img.width,H=r*img.height
  if(g.globalAlpha===1){g.fillStyle='#102924';g.fillRect(offset,0,w,h)}
  else{
   const dx=(w-W)/2,dy=(h-H)/2
   g.fillStyle='#102924';g.fillRect(0,0,w,dy);g.fillRect(0,h-dy,w,dy)
   g.fillRect(0,dy,dx,H);g.fillRect(w-dx,dy,dx,H)
  }
  g.drawImage(img,offset+(w-W)/2,(h-H)/2,W,H)
 }
 picture(a)
 const mode=state.effect
 if(mode==='fade'){g.globalAlpha=p;picture(b);g.globalAlpha=1}
 else if(mode==='slide'){g.fillStyle='#102924';g.fillRect(0,0,w,h);picture(a,w*p);picture(b,w*(p-1))}
 else{
  g.save();g.beginPath()
  if(mode==='diagonal'){
   const x=(w+h*.52)*p
   g.moveTo(0,0);g.lineTo(x,0);g.lineTo(x-h*.52,h);g.lineTo(0,h)
  }else if(mode==='slats'){
   for(let i=0;i<8;i++)g.rect(0,i*h/8,w*ease(p*1.7-i*.1),Math.ceil(h/8))
  }else g.rect(w*(1-p),0,w*p,h)
  g.clip();picture(b);g.restore()
  if(mode==='wipe'&&p>.001&&p<.999){
   g.fillStyle='#fffc';g.fillRect(w*(1-p)-h*.002,0,h*.004,h)
  }
 }
}
