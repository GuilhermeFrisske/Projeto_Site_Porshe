import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import './styles/app.css';

function CarPlaceholder() {
  return (
    <group position={[0, -0.35, 0]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[3.1, 0.55, 1.35]} />
        <meshStandardMaterial color="#b71924" metalness={0.72} roughness={0.24} />
      </mesh>
      <mesh castShadow position={[-0.25, 0.83, 0]}>
        <boxGeometry args={[1.55, 0.48, 1.12]} />
        <meshStandardMaterial color="#24272b" metalness={0.55} roughness={0.2} />
      </mesh>
      {[-1, 1].map((x) =>
        [-0.76, 0.76].map((z) => (
          <mesh key={`${x}-${z}`} castShadow rotation={[Math.PI / 2, 0, 0]} position={[x, 0.12, z]}>
            <cylinderGeometry args={[0.34, 0.34, 0.18, 32]} />
            <meshStandardMaterial color="#111" metalness={0.35} roughness={0.65} />
          </mesh>
        )),
      )}
    </group>
  );
}

export default function App() {
  return (
    <main className="experience">
      <header className="topbar">
        <span className="brand">PORSCHE</span>
        <span className="edition">EXPERIENCE / 3D CONCEPT</span>
      </header>
      <section className="hero">
        <div className="copy">
          <p className="eyebrow">ENGINEERED FOR THE EXTRAORDINARY</p>
          <h1>Uma nova forma<br />de sentir a performance.</h1>
          <p className="description">
            Uma base interativa em 3D para a próxima etapa do projeto.
            Arraste para girar a visualização.
          </p>
          <span className="status">MODELO DEMONSTRATIVO · AGUARDANDO ARQUIVO 3D REAL</span>
        </div>
        <div className="viewer">
          <Canvas camera={{ position: [4.5, 2.4, 5.5], fov: 42 }} shadows>
            <color attach="background" args={['#111214']} />
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 7, 4]} intensity={2.2} castShadow />
            <Suspense fallback={null}>
              <CarPlaceholder />
              <Environment preset="city" />
            </Suspense>
            <OrbitControls enablePan={false} minDistance={4} maxDistance={9} />
          </Canvas>
          <span className="viewer-hint">DRAG TO EXPLORE</span>
        </div>
      </section>
      <footer>CONCEITO INICIAL · REACT + TYPESCRIPT + THREE.JS</footer>
    </main>
  );
}