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
  ["#063def",.19,.38,1],["#c7e7fe",.075,.06,.55],["#e8dfd5",.29,.94,1],
  ["#222331",.10,.48,1],["#134afa",.22,.42,.92],["#d9d9e3",.32,.96,1],
] as const
const offsets = [1.88,1.26,.64,-.14,-.82,-1.46]
const closed = [.51,.36,.155,-.06,-.24,-.54]
const corners = [-1,1]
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
    element.position.y=config.still ? y : MathUtils.damp(element.position.y,y,7,delta)
    const scale=active && config.expanded?1.075:1
    element.scale.setScalar(config.still?scale:MathUtils.damp(element.scale.x,scale,8,delta))
    if(Math.abs(element.position.y-y)>.0001 || Math.abs(element.scale.x-scale)>.0001)state.invalidate()
  })
  return <group ref={ref} position={[0,config.still?y:closed[i],0]} onClick={event=>{event.stopPropagation(); if(event.delta<5)config.pick(i)}}>
    <RoundedBox args={[2.9,height,2.9]} radius={height*.43} smoothness={4}>
      <meshPhysicalMaterial color={color} transparent={opacity!==1} opacity={opacity} roughness={.21}
        clearcoat={1} clearcoatRoughness={.13} metalness={metalness} envMapIntensity={1.45}
        emissive={active?"#1235ba":"#000000"} emissiveIntensity={.23}/>
    </RoundedBox>
    <Details i={i}/>
  </group>
}
function Assembly(props:Props){
  const {onReady}=props
  useEffect(()=>onReady(),[onReady])
  return <>
    <Environment resolution={128}>
      <Lightformer position={[0,5,0]} rotation={[Math.PI/2,0,0]} intensity={2} scale={[9,9,1]}/>
      <Lightformer position={[-5,0,0]} rotation={[0,Math.PI/2,0]} intensity={3.5} scale={[3,8,1]}/>
      <Lightformer position={[5,0,0]} rotation={[0,-Math.PI/2,0]} intensity={3} scale={[6,7,1]}/>
      <Lightformer position={[0,0,-5]} intensity={4} scale={[5,8,1]}/>
      <Lightformer position={[0,1,5]} rotation={[0,Math.PI,0]} intensity={2} scale={[6,3,1]}/>
    </Environment>
    <ambientLight intensity={.72}/>
    <directionalLight position={[2,6,4]} intensity={1.9}/>
    <group position={[0,-.04,0]}>{surfaces.map((_,i)=><Plate key={i} i={i} config={props}/>)}</group>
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
    <Canvas dpr={[1,1.65]} frameloop="demand" camera={{position:[6.8,4.4,6.8],fov:31}}
      onCreated={({gl})=>gl.domElement.addEventListener("webglcontextlost",props.onFailure,{once:true})}>
      <Assembly {...props}/>
    </Canvas>
  </Fallback>
}
