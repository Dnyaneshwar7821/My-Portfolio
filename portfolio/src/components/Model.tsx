import { Component, type ReactNode, useEffect, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { RoundedBox, OrbitControls, Environment, Lightformer } from "@react-three/drei"
import { Group, MathUtils } from "three"

type Props = {
  expanded: boolean
  still: boolean
  layer: number
  pick: (i:number)=>void
  onReady: ()=>void
  onFailure: ()=>void
}
const surfaces = [
  ["#0026cb",.19,.45,.965],["#91caff",.075,.18,.45],["#d5d3d2",.29,.91,1],
  ["#111324",.10,.58,1],["#002dda",.22,.52,.94],["#d5d7e2",.32,.89,1],
] as const
const offsets = [1.88,1.26,.64,-.14,-.82,-1.46]
const closed = [.65,.48,.27,-.17,-.37,-.68]
const corners = [-1,1]
function Rim({height,blue}:{height:number,blue:boolean}) {
  return <>{[0,1,2,3].map(side=><group key={side} rotation={[0,side*Math.PI/2,0]}>
    <mesh position={[0,-height*.24,1.448]}>
      <boxGeometry args={[2.62,.012,.008]}/><meshBasicMaterial color={blue?"#347aff":"#72798d"}/>
    </mesh>
    <mesh position={[0,height*.38,1.422]}>
      <boxGeometry args={[2.64,.008,.014]}/><meshBasicMaterial color={blue?"#9fcfff":"#f7f7ff"}/>
    </mesh>
  </group>)}</>
}
function Details({i}:{i:number}){
  if(i===0)return <group position={[0,.103,0]} rotation={[0,.785,0]}>
    {[-1,1].flatMap(side=>[-1,1].map(arm=><mesh key={side+":"+arm} position={[side*.52,0,arm*.11]} rotation={[0,side*arm*.57,0]}>
      <boxGeometry args={[.48,.02,.085]}/><meshBasicMaterial color="white"/>
    </mesh>))}
    <mesh rotation={[0,1.18,0]}><boxGeometry args={[1.14,.02,.095]}/><meshBasicMaterial color="white"/></mesh>
  </group>
  if(i===3)return <>
    <RoundedBox args={[1,.16,1]} radius={.045} position={[0,.12,0]}><meshStandardMaterial color="#bda58c" metalness={.89} roughness={.24}/></RoundedBox>
    <RoundedBox args={[.83,.09,.83]} radius={.025} position={[0,.237,0]}><meshStandardMaterial color="#262537" metalness={.7}/></RoundedBox>
    {[0,1,2,3].map(n=><group key={n} rotation={[0,n*Math.PI/2,0]}>
      {Array.from({length:13},(_,k)=><mesh key={k} position={[(k-6)*.075,.061,.77]}><boxGeometry args={[.034,.055,.65]}/><meshStandardMaterial color="#f7c569" metalness={.82}/></mesh>)}
      {Array.from({length:5},(_,k)=><mesh key={k} position={[(k-2)*.39,.11,1.21]}><boxGeometry args={[.26,.14,.19]}/><meshStandardMaterial color="#636071" metalness={.78}/></mesh>)}
    </group>)}
  </>
  if(i===4 || i===1) return <>
    {corners.flatMap(x=>corners.map(z=><mesh key={x+":"+z} position={[1.22*x,0,1.22*z]}>
      <cylinderGeometry args={[.058,.058,.28,16]}/><meshStandardMaterial color="#afbad1" metalness={.93} roughness={.18}/>
    </mesh>))}
  </>
  if(i!==2 && i!==5) return null
  return <>
    {corners.flatMap(x=>corners.map(z=><mesh key={x+":"+z} position={[1.24*x,.15,1.24*z]}>
      <cylinderGeometry args={[.08,.08,.045,24]}/><meshStandardMaterial color="#373542" metalness={.7}/>
    </mesh>))}
    {[0,1,2,3].map(n=><group key={n} rotation={[0,n*Math.PI/2,0]}>
      {Array.from({length:i===5?18:6},(_,k)=><mesh key={k} position={[(k-(i===5?8.5:2.5))*.105,0,1.451]}>
        <boxGeometry args={[.046,.138,.008]}/><meshBasicMaterial color="#131421"/>
      </mesh>)}
      <mesh position={[1.08,0,1.451]}><sphereGeometry args={[.035,12,12]}/><meshBasicMaterial color="#2961ff"/></mesh>
    </group>)}
  </>
}
function Plate({i,config}:{i:number,config:Props}){
  const ref=useRef<Group>(null)
  const [color,height,metalness,opacity]=surfaces[i]
  const active=config.layer===i
  const y=config.expanded ? offsets[i] + (active ? .16 : 0) : closed[i]
  useFrame((state,delta)=>{
    const element=ref.current
    if(!element)return
    const displacement=active && config.expanded ? .115 : 0
    element.position.x=element.position.z=config.still ? displacement : MathUtils.damp(element.position.x,displacement,8,delta)
    element.position.y=config.still ? y : MathUtils.damp(element.position.y,y,7,delta)
    const scale=active && config.expanded?1.075:1
    element.scale.setScalar(config.still?scale:MathUtils.damp(element.scale.x,scale,8,delta))
    if(Math.abs(element.position.y-y)>.0001 || Math.abs(element.scale.x-scale)>.0001)state.invalidate()
  })
  return <group ref={ref} position={[0,config.still?y:closed[i],0]} onClick={event=>{event.stopPropagation(); if(event.delta<5)config.pick(i)}}>
    <RoundedBox args={[2.9,height,2.9]} radius={height*.43} smoothness={4}>
      <meshPhysicalMaterial color={color} transparent={opacity!==1} opacity={opacity} roughness={i===0 || i===4 ? .09 : .26}
        clearcoat={1} clearcoatRoughness={.13} metalness={metalness} envMapIntensity={1.19}
        emissive={active?"#002bc9":"#000000"} emissiveIntensity={.12}/>
    </RoundedBox>
    {i!==3 && <Rim height={height} blue={i===0 || i===4}/>}
    <Details i={i}/>
  </group>
}
function Assembly(props:Props){
  const {onReady}=props
  useEffect(()=>onReady(),[onReady])
  return <>
    <Environment resolution={128}>
      <Lightformer position={[0,5,-1]} rotation={[Math.PI/2,0,0]} intensity={2.6} scale={[9,4,1]}/>
      <Lightformer position={[-1,4,3]} rotation={[Math.PI/2,0,0]} intensity={6} scale={[8,.3,1]}/>
      <Lightformer position={[3,1,-4]} intensity={6} scale={[.48,8,1]}/>
      <Lightformer position={[-5,0,0]} rotation={[0,Math.PI/2,0]} intensity={4.5} scale={[1.8,8,1]}/>
      <Lightformer position={[5,0,0]} rotation={[0,-Math.PI/2,0]} intensity={3} scale={[2,7,1]}/>
      <Lightformer position={[0,0,-5]} intensity={3.6} scale={[3,8,1]}/>
      <Lightformer position={[0,1,5]} rotation={[0,Math.PI,0]} intensity={2} scale={[6,3,1]}/>
    </Environment>
    <ambientLight intensity={.38}/>
    <directionalLight position={[2,6,4]} intensity={1.9}/>
    <group position={[0,-.15,0]}>{surfaces.map((_,i)=><Plate key={i} i={i} config={props}/>)}</group>
    <OrbitControls enableDamping={!props.still} enableZoom={false} enablePan={false} minPolarAngle={.43} maxPolarAngle={1.68}/>
  </>
}

class Fallback extends Component<{children:ReactNode,fail:()=>void}>{
  state={error:false}
  static getDerivedStateFromError(){return {error:true}}
  componentDidCatch(){this.props.fail()}
  render(){return this.state.error?null:this.props.children}
}

export default function Model(props:Props){
  return <Fallback fail={props.onFailure}>
    <Canvas dpr={[1,1.65]} frameloop="demand" camera={{position:[8.9,5.65,8.9],fov:23}}
      onCreated={({gl})=>gl.domElement.addEventListener("webglcontextlost",props.onFailure,{once:true})}>
      <Assembly {...props}/>
    </Canvas>
  </Fallback>
}
