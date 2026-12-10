import {useEffect,useId,useRef,useState,type CSSProperties,type ReactNode,type PointerEvent} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const portraits=Array.from({length:12},(_,i)=>'/media/p'+(i+1)+'.webp');
const captions=['Birthday girl','A little joy','All smiles','My dear friend','Here’s to you','Birthday memories','Just you','A favourite moment','Keep this one','Little joys','More good days','With love'];
const wishes=['More days that feel like your favourite song.','Good news when you least expect it.','A year full of people who show up for you.'];
function Photo({index}:{index:number}){return <figure><img draggable={false} src={portraits[index]} alt="Andriana"/><figcaption>{captions[index]}</figcaption></figure>}
const stickerSheets = [
 ['Birthday girl','For Andriana','Hello!'], ['Take note','Memories','A little joy'],
 ['Fresh wishes','Small notes','Discover'], ['For you','With love','Love, Ayobami'], ['Wish big','Celebrate','Hooray!']
];
const outlines=[
 Array.from({length:36},(_,i)=>{const a=i*Math.PI/18,r=i%2?39:47;return (i?'L':'M')+(50+r*Math.cos(a))+','+(50+r*Math.sin(a))}).join(' ')+'Z',
 'M5 21H95V37Q86 40 95 45V56Q86 61 95 65V79H5V64Q14 60 5 55V45Q14 40 5 36Z',
 'M16 12H83Q91 12 91 20V69Q91 78 82 78H43L28 90V79H17Q9 79 9 70V21Q9 12 16 12Z'
];
function Sticker({label,kind,place}:{label:string,kind:number,place:number}){
 const [off,setOff]=useState(false);
 const [fold,setFold]=useState(100);
 const grab=useRef<{x:number,y:number}|null>(null);
 const id=useId().replace(/:/g,'');
 const detach=()=>{setFold(0);setOff(true)};
 return <button className={'scrap scrap-'+place+(off?' detached':'')} disabled={off} aria-label={'Peel '+label+' sticker'}
 onPointerEnter={e=>{if(e.pointerType==='mouse')setFold(78)}}
 onPointerLeave={()=>{if(!grab.current)setFold(100)}}
 onPointerDown={e=>{grab.current={x:e.clientX,y:e.clientY};setFold(76);e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{if(!grab.current)return;const distance=Math.hypot(e.clientX-grab.current.x,e.clientY-grab.current.y);setFold(Math.max(5,76-distance/e.currentTarget.offsetWidth*100))}}
 onPointerCancel={()=>{grab.current=null;setFold(100)}} onPointerUp={()=>{grab.current=null;detach()}} onClick={detach}>
 <svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id={id+'face'}><rect width={fold} height="100"/></clipPath><clipPath id={id+'curl'}><rect x={fold} width={100-fold} height="100"/></clipPath><linearGradient id={id+'paper'}><stop stopColor="#bfafa3"/><stop offset=".3" stopColor="#e5d8c9"/><stop offset="1" stopColor="#fffdf2"/></linearGradient></defs><g clipPath={'url(#'+id+'face)'}><path d={outlines[kind]} fill={['#ebaac2','#efd298','#bbccb2'][kind]} stroke="#fffbef" strokeWidth="3"/>
 {kind===1?<><rect x="14" y="28" width="72" height="43" fill="none" stroke="#936f49" strokeDasharray="2 2"/><path d="M27 64h45" stroke="#795641" strokeWidth="3" strokeDasharray="1 2 3 1"/></>:<path d="M45 29l5-4 5 4m-10 34q5 5 10 0" fill="none" stroke="#795461"/>}
 <text x="50" y="51" textAnchor="middle" dominantBaseline="middle" fill="#653549" fontSize={label.length>9?9:12} fontFamily="system-ui" fontWeight="750">{label.toUpperCase()}</text></g><g transform={'translate('+2*fold+' 0) scale(-1 1)'}><g clipPath={'url(#'+id+'curl)'}><path d={outlines[kind]} fill={'url(#'+id+'paper)'} stroke="#fff6df" strokeWidth="2"/></g></g></svg></button>
}
function Section({children,sheet}:{children:ReactNode,sheet:number}){
 const section=useRef<HTMLElement>(null);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ink-in');observer.unobserve(entry.target)}}),{threshold:.22});section.current?.querySelectorAll('h1,h2,.script,.letter p,section > p').forEach(node=>observer.observe(node));return()=>observer.disconnect()},[]);
 return <section ref={section} id={sheet===4?'birthday-wish':undefined}>{children}{stickerSheets[sheet].map((label,i)=><Sticker key={label} label={label} kind={(i+sheet)%3} place={i}/>)}</section>
}
function Cake({out=false}:{out?:boolean}){
 const id=useId().replace(/:/g,'');
 return <svg className="dessert" viewBox="0 0 420 320" role="img" aria-label={out?'Extinguished birthday cake':'Strawberry cake with five glowing candles'}>
 <defs><linearGradient id={id}><stop stopColor="#ad5e79"/><stop offset=".35" stopColor="#efb6c7"/><stop offset=".58" stopColor="#fbd3dc"/><stop offset="1" stopColor="#be7390"/></linearGradient></defs>
 <ellipse cx="210" cy="290" rx="177" ry="22" fill="#a191a2"/><ellipse cx="210" cy="285" rx="169" ry="20" fill="#fff3e7"/>
 {[{x:75,y:192,w:270,h:87},{x:113,y:148,w:194,h:57}].map(({x,y,w,h})=><g key={y}><path d={`M${x} ${y}v${h}a${w/2} 20 0 0 0 ${w} 0v-${h}Z`} fill={'url(#'+id+')'}/><ellipse cx="210" cy={y} rx={w/2} ry="22" fill="#fff2e2"/>{Array.from({length:11},(_,i)=>{const t=(i+.5)/11;return <rect key={i} x={x+t*w-5} y={y+Math.sin(t*Math.PI)*17-4} width="11" height={i%3===0?21:14} rx="6" fill="#fff0de"/>})}</g>)}
 {[-76,-51,-24,21,51,77].map((x,i)=><g key={x} transform={`translate(${210+x} ${143+Math.sin(i/5*Math.PI)*12})`}><path d="M-8 1Q-9-9 0-7Q10-9 8 1Q5 10 0 13Q-5 9-8 1" fill="#bb344c"/><path d="M-6-6l4-2 2-4 2 4 4 2-6 2z" fill="#69815a"/><path d="M-4 0l1 2m5-2-1 2m-2 3 1 2" stroke="#ffe8b7"/></g>)}
 {[-52,-26,0,26,52].map((x,i)=><g key={x} transform={`translate(${210+x} ${i%2?73:84})`}><rect width="7" height="58" rx="2" fill={i%2?'#8ab5ae':'#d77492'}/>{[8,20,32,44].map(y=><path key={y} d={`M0 ${y}l7-5`} stroke="#fff2d8" strokeWidth="3"/>)}{!out&&<g className="flame" style={{animationDelay:i*-.12+'s'}}><path d="M3-3Q-9-8 4-27Q16-9 3-3" fill="#ffad42"/><path d="M3-4Q-1-8 4-17Q10-8 3-4" fill="#fff6bf"/></g>}</g>)}</svg>
}
function Player(){
 const audio=useRef<HTMLAudioElement>(null);const [playing,setPlaying]=useState(false),[time,setTime]=useState(0),[length,setLength]=useState(0);
 const [finale,setFinale]=useState(false);
 const wanted=useRef(true), active=useRef(false),position=useRef(0);
 const play=()=>audio.current?.play().catch(()=>setPlaying(false));
 useEffect(()=>{
   const player=audio.current!;
   let frame=0, last=performance.now(), target=false, level=1;
   function fade(now:number){
     const step=Math.min(1,(now-last)/450);last=now;
     if(target!==active.current){
       level=Math.max(0,level-step);player.volume=level;
       if(level===0||player.paused){
         if(!active.current)position.current=player.currentTime;
         active.current=target;setFinale(target);
         player.src=target?'/media/birthday-music-box.mp3':'/media/rearrange-my-world.mp3';
         player.currentTime=target?0:position.current;
         if(wanted.current)play();
       }
     }else{level=Math.min(1,level+step);player.volume=level;if(level===1)return}
     frame=requestAnimationFrame(fade);
   }
   const observer=new IntersectionObserver(([entry])=>{target=entry.isIntersecting;cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(fade)},{rootMargin:'0px 0px -35% 0px'});
   observer.observe(document.getElementById('birthday-wish')!);
   function unlock(e:Event){if((e.target as Element)?.closest('video,.transport'))return;if(wanted.current)play();window.removeEventListener('click',unlock)}
   function videoStarted(e:Event){if(e.target instanceof HTMLVideoElement){wanted.current=false;player.pause()}}
   window.addEventListener('click',unlock);document.addEventListener('play',videoStarted,true);play();
   return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('click',unlock);document.removeEventListener('play',videoStarted,true)};
 },[]);
 const stamp=(n:number)=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
 return <div className="record"><img src={portraits[0]} alt=""/><div><b>{finale?'Happy Birthday':'Rearrange My World'}</b><small>{finale?'Music box':'For Andriana'}</small></div><div className="transport"><button aria-label="Restart soundtrack" onClick={()=>{audio.current!.currentTime=0}}>‹</button><button aria-label={playing?'Pause soundtrack':'Play soundtrack'} onClick={()=>{wanted.current=!playing;if(playing)audio.current?.pause();else play()}}>{playing?'Ⅱ':'▶'}</button><button aria-label="Skip forward ten seconds" onClick={()=>audio.current!.currentTime=Math.min(length,time+10)}>›</button></div><label>{stamp(time)}<input aria-label="Soundtrack position" type="range" min="0" max={length||1} step=".1" value={time} onChange={e=>audio.current!.currentTime=Number(e.target.value)}/>{stamp(length)}</label><audio ref={audio} preload="metadata" loop onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onTimeUpdate={e=>setTime(e.currentTarget.currentTime)} onLoadedMetadata={e=>setLength(e.currentTarget.duration)} src="/media/rearrange-my-world.mp3"/></div>
}
function DragPhoto({index,raise}:{index:number,raise:()=>number}){
 const el=useRef<HTMLDivElement>(null);const position=useRef({x:((index%4)-1.5)*Math.min(window.innerWidth*.16,175),y:(Math.floor(index/4)-1)*Math.min(110,window.innerWidth*.17)+[6,-12,18,-6][index%4]});const grab=useRef<{x:number,y:number,id:number}|null>(null);
 function paint(){el.current!.style.transform='translate3d('+position.current.x+'px,'+position.current.y+'px,0)'}
 useEffect(paint,[]);
 function start(e:PointerEvent<HTMLDivElement>){if(!e.isPrimary||e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.style.zIndex=String(raise());grab.current={x:e.clientX-position.current.x,y:e.clientY-position.current.y,id:e.pointerId}}
 function move(e:PointerEvent<HTMLDivElement>){const g=grab.current;if(!g||g.id!==e.pointerId)return;position.current={x:e.clientX-g.x,y:e.clientY-g.y};paint()}
 return <div ref={el} tabIndex={0} role="button" aria-label={'Move photograph '+(index+1)+' aside'} className="photo-drag" style={{'--r':((index%5-2)*5)+'deg'} as CSSProperties} onPointerDown={start} onPointerMove={move} onLostPointerCapture={()=>grab.current=null} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();position.current.x=position.current.x>80?0:125;paint()}}}><Photo index={index}/></div>
}
function Films(){
 return <div className="films">{[1,2,3].map(n=><figure key={n}><video controls playsInline preload="none" poster={'/media/v'+n+'.webp'} aria-label={'Birthday video '+n} onPlay={e=>document.querySelectorAll<HTMLMediaElement>('audio,video').forEach(m=>{if(m!==e.currentTarget)m.pause()})} src={'/media/v'+n+'.mp4'}/><figcaption>{['In motion','Another little moment','One more memory'][n-1]}</figcaption></figure>)}</div>
}
function Memories(){const layer=useRef(13);return <Section sheet={1}><small>01 / BIRTHDAY MEMORIES</small><h2>A day worth celebrating</h2><p>Drag the prints aside to find your note.</p><div className="pile"><p className="script">I’m so glad we get to be friends.</p>{portraits.map((_,i)=><DragPhoto key={i} index={i} raise={()=>++layer.current}/>)}</div><Films/></Section>}
function Card({i}:{i:number}){const [open,set]=useState(false);return <button className={'flip '+(open?'on':'')} aria-pressed={open} aria-label={open?wishes[i]:'Reveal wish '+(i+1)} onClick={()=>set(!open)}><span className="front"><img src={portraits[i+1]} alt="Andriana"/><em>{["A day to remember","More of this joy","Here’s to you"][i]}</em></span><span className="back">{wishes[i]}</span></button>}
function Clothesline(){
 useEffect(()=>{if(window.location.hash==='#photo-clothesline'){const frame=requestAnimationFrame(()=>document.getElementById('photo-clothesline')?.scrollIntoView());return ()=>cancelAnimationFrame(frame);}},[]);
 const [paused,setPaused]=useState(false);
 return <div id="photo-clothesline" className={"clothesline"+(paused?" still":"")} aria-label="Hanging birthday photographs"><div className="running-line">{[0,1].map(copy=><div className="photo-run" key={copy} aria-hidden={copy===1}>{portraits.map((_,i)=><Photo key={i} index={i}/>)}</div>)}</div><button className="line-toggle" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?"Move photos":"Pause photos"}</button></div>
}
function Finale(){const [done,setDone]=useState(false),[hint,setHint]=useState(''),[listening,setListening]=useState(false);const cancel=useRef(()=>{});const finished=useRef(false);
 function celebrate(){finished.current=true;cancel.current();setDone(true);setHint('May your wish come true, Andriana. With love, Ayobami.')}
 useEffect(()=>()=>{finished.current=true;cancel.current()},[]);
 async function listen(){setListening(true);try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const closeTracks=()=>stream.getTracks().forEach(t=>t.stop());if(finished.current){closeTracks();return}cancel.current=closeTracks;const ctx=new AudioContext();let frame=0;const timeout=window.setTimeout(()=>{cancel.current();setListening(false);setHint('Try again or tap the candle button.')},12000);cancel.current=()=>{clearTimeout(timeout);cancelAnimationFrame(frame);closeTracks();if(ctx.state!=='closed')void ctx.close();};await ctx.resume();if(finished.current)return;const meter=ctx.createAnalyser();ctx.createMediaStreamSource(stream).connect(meter);const data=new Uint8Array(meter.fftSize);setHint('Blow gently towards your microphone.');function sample(){meter.getByteTimeDomainData(data);if(data.reduce((sum,n)=>sum+(n-128)**2,0)/data.length>180)celebrate();else frame=requestAnimationFrame(sample)}sample()}catch{cancel.current();if(!finished.current){setListening(false);setHint('Tap the candle button to make your wish.')}}}
 return <Section sheet={4}><small>04 / MAKE A WISH</small><h2>One more birthday surprise</h2><Clothesline/><div className={'final-stage '+(done?'unlit':'lit')}><Cake out={done}/></div>{done&&<button onClick={()=>{finished.current=false;setDone(false);setListening(false);setHint('')}}>Light the candles again</button>}{!done&&<div><button onClick={celebrate}>Make a wish</button> <button disabled={listening} onClick={listen}>Use my microphone</button></div>}<p aria-live="polite">{hint}</p><p className="closing-wish">Hope your birthday is filled with everything you love.</p></Section>}
function Album(){return <><Section sheet={0}><small>A BIRTHDAY LETTER FROM AYOBAMI</small><h1>Happy Birthday!</h1><p className="script">Andriana, today is yours.</p><div className="stage"><Cake/>{[0,1,2,3].map(i=><Photo key={i} index={i}/>)}</div><Player/><p className="script">Scroll for your birthday wishes ↓</p></Section><Memories/><Section sheet={2}><small>02 / LITTLE WISHES</small><h2>Birthday wishes, just for you</h2><p>Turn each photograph over.</p><div className="cards">{wishes.map((w,i)=><Card key={w} i={i}/>)}</div></Section><Section sheet={3}><small>03 / A NOTE FOR YOU</small><article className="letter"><h2>Dear Andriana,</h2><p>I picked these pictures because I wanted you to see yourself the way a friend does. Someone worth celebrating, even on the most ordinary day.</p><p>I hope this next year gives you plenty of reasons to laugh, a little courage for the things you’ve been putting off, and good people to share it all with.</p><p>Happy birthday, my friend.<br/>Ayobami</p></article></Section><Finale/></>}
createRoot(document.getElementById('root')!).render(<Album/>);
