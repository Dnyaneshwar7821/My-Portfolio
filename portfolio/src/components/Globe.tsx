import {useEffect,useRef} from "react"
import createGlobe from "cobe"
import {useStudio} from "../store"

const pune: [number,number]=[18.52,73.86]
export default function Globe(){
  const ref=useRef<HTMLCanvasElement>(null)
  const {dark,still}=useStudio()
  useEffect(()=>{
    const canvas=ref.current!
    if(!canvas.getContext("webgl2"))return
    const size=600
    let phi=-2.87,drag:number|null=null,frame=0,visible=false
    const globe=createGlobe(canvas,{
      width:size,height:size,devicePixelRatio:1,phi,theta:.26,dark:dark?1:0,
      baseColor:dark?[.21,.3,.97]:[.4,.52,.91],glowColor:dark?[.1,.15,.28]:[.91,.92,.98],markerColor:[1,.53,.13],
      mapBrightness:6,mapSamples:15000,diffuse:1.25,markers:[{location:pune,size:.075}],
      arcs:([[51.5,-.12],[1.35,103.8],[35.7,139.7]] as [number,number][]).map(to=>({from:pune,to})),
      arcColor:dark?[.77,.82,1]:[.04,.1,.82],arcWidth:.7,arcHeight:.4,
    })
    function tick(time:number){
      if(!visible)return
      if(drag===null)globe.update({phi:phi+.24*Math.sin(time*.00032)})
      frame=requestAnimationFrame(tick)
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      cancelAnimationFrame(frame)
      if(visible&&!still)frame=requestAnimationFrame(tick)
    })
    observer.observe(canvas)
    canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
    canvas.onpointermove=e=>{
      if(drag===null)return
      phi+=(e.clientX-drag)*.013
      drag=e.clientX
      globe.update({phi})
    }
    canvas.onlostpointercapture=()=>{drag=null}
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();globe.destroy()}
  },[dark,still])
  return <canvas className="globe" ref={ref} width="600" height="600" aria-label="Globe centred on Pune, India"/>
}
