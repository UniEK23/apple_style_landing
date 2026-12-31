import { Environment, Lightformer } from "@react-three/drei"

const StudioLights = () => {
  return (
    <group name="lights">
        <Environment resolution={256}>
            <group>
                {/*Creates a light that illuminates the scene from the left*/}
                <Lightformer
                    form="rect"
                    intensity={10}
                    position={[-10, 5, -5]}
                    scale={10}
                />
            </group>
        </Environment>
    </group>
  )
}

export default StudioLights