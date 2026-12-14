import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import './styles/app.css';

const paintOptions = [
  { name: 'Prata', value: '#aeb5bc' },
  { name: 'Vermelho', value: '#b71924' },
  { name: 'Azul', value: '#174d86' },
  { name: 'Amarelo', value: '#d6a51d' },
  { name: 'Preto', value: '#17191c' },
];

function CarPlaceholder({ paint, wheelStyle }: { paint: string; wheelStyle: number }) {
  return (
    <group position={[0, -0.48, 0]} rotation={[0, -0.28, 0]}>
      <mesh castShadow position={[0, 0.48, 0]}>
        <boxGeometry args={[3.55, 0.58, 1.52]} />
        <meshPhysicalMaterial color={paint} metalness={0.82} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh castShadow position={[-0.22, 0.88, 0]}>
        <boxGeometry args={[1.72, 0.55, 1.2]} />
        <meshPhysicalMaterial color="#15191d" metalness={0.55} roughness={0.16} />
      </mesh>
      <mesh position={[-0.22, 0.9, 0]}>
        <boxGeometry args={[1.53, 0.43, 1.23]} />
        <meshPhysicalMaterial color="#101820" metalness={0.25} roughness={0.12} transparent opacity={0.82} />
      </mesh>
      {[-1, 1].map((x) => [-0.82, 0.82].map((z) => (
        <group key={x + ':' + z} position={[x, 0.16, z]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.37, 0.37, 0.2, 32]} />
            <meshStandardMaterial color="#090a0b" roughness={0.82} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.23, 0.23, 0.215, wheelStyle === 0 ? 5 : wheelStyle === 1 ? 10 : 16]} />
            <meshStandardMaterial color={wheelStyle === 2 ? '#c7cbd0' : '#777d84'} metalness={0.9} roughness={0.24} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.075, 0.075, 0.23, 16]} />
            <meshStandardMaterial color="#24282c" metalness={0.8} />
          </mesh>
        </group>
      )))}
      <mesh position={[1.76, 0.62, 0]}>
        <boxGeometry args={[0.08, 0.12, 1.15]} />
        <meshStandardMaterial color="#f1eeee" emissive="#fff0df" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[-1.79, 0.63, 0]}>
        <boxGeometry args={[0.08, 0.12, 1.15]} />
        <meshStandardMaterial color="#e32932" emissive="#b71924" emissiveIntensity={1.2} />
      </mesh>
      <mesh castShadow position={[-1.28, 1.03, 0]}>
        <boxGeometry args={[0.12, 0.08, 1.42]} />
        <meshStandardMaterial color="#202326" metalness={0.7} />
      </mesh>
      <mesh castShadow position={[-1.28, 1.19, 0]}>
        <boxGeometry args={[0.1, 0.12, 1.5]} />
        <meshStandardMaterial color="#17191c" metalness={0.65} />
      </mesh>
    </group>
  );
}

function Scene({ paint, wheelStyle }: { paint: string; wheelStyle: number }) {
  return (
    <Canvas camera={{ position: [4.8, 2.35, 5.8], fov: 39 }} shadows dpr={[1, 2]}>
      <color attach="background" args={['#111214']} />
      <ambientLight intensity={0.55} />
      <spotLight position={[2, 7, 5]} intensity={85} angle={0.45} penumbra={0.8} castShadow />
      <directionalLight position={[-5, 3, -4]} intensity={2.5} color="#b8c7e2" />
      <Suspense fallback={null}>
        <CarPlaceholder paint={paint} wheelStyle={wheelStyle} />
        <Environment preset="city" />
        <ContactShadows position={[0, -0.34, 0]} opacity={0.55} scale={9} blur={2.5} far={4} />
      </Suspense>
      <OrbitControls enablePan={false} minDistance={4.2} maxDistance={8.5} minPolarAngle={0.7} maxPolarAngle={1.65} />
    </Canvas>
  );
}

export default function App() {
  const [paint, setPaint] = useState(paintOptions[0].value);
  const [wheelStyle, setWheelStyle] = useState(1);
  const [view, setView] = useState<'exterior' | 'interior'>('exterior');

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Porsche Concept">PORSCHE<span>®</span></a>
        <nav aria-label="Navegação principal">
          <a className="active" href="#inicio">Início</a>
          <a href="#modelo">O conceito</a>
          <a href="#configurador">Configurador</a>
        </nav>
        <a className="top-cta" href="#configurador">Explorar projeto <span>↗</span></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span /> DESIGN / PERFORMANCE / TECNOLOGIA</p>
          <h1>Feito para<br />sentir <em>cada curva.</em></h1>
          <p className="intro">Uma experiência digital inspirada no universo Porsche. Explore o conceito, personalize os detalhes e descubra uma nova perspectiva do automóvel.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#configurador">Configurar agora <span>↗</span></a>
            <a className="text-link" href="#modelo">Conheça o conceito <span>↓</span></a>
          </div>
          <div className="hero-index"><strong>01</strong><span /> EXPERIÊNCIA INTERATIVA</div>
        </div>

        <div className="visual-column" id="modelo">
          <div className="visual-topline"><span>911 GT3 — ESTUDO VISUAL</span><span>EXTERIOR / 3D</span></div>
          <div className="viewer"><Scene paint={paint} wheelStyle={wheelStyle} /><div className="viewer-caption"><span>MODELO 3D DEMONSTRATIVO</span><span>ARRASTE PARA GIRAR</span></div></div>
          <div className="visual-bottomline"><span>DESIGN SEM LIMITES</span><span>STUTTGART · CONCEPT</span></div>
        </div>
      </section>

      <section className="config-section" id="configurador">
        <div className="section-heading"><div><p className="eyebrow">PERSONALIZAÇÃO</p><h2>Do seu jeito.</h2></div><p>Experimente combinações visuais.<br />As escolhas atualizam o modelo demonstrativo.</p></div>
        <div className="config-panel">
          <div className="config-group"><span className="config-label">01 / COR DA CARROCERIA</span><div className="swatches">{paintOptions.map((option) => <button key={option.value} className={paint === option.value ? 'swatch selected' : 'swatch'} style={{ background: option.value }} onClick={() => setPaint(option.value)} aria-label={option.name} title={option.name} />)}</div><span className="selection-name">{paintOptions.find((option) => option.value === paint)?.name}</span></div>
          <div className="config-group"><span className="config-label">02 / ESTILO DAS RODAS</span><div className="wheel-options">{['Sport', 'Classic', 'Silver'].map((name, index) => <button key={name} className={wheelStyle === index ? 'wheel-option chosen' : 'wheel-option'} onClick={() => setWheelStyle(index)}>{name}</button>)}</div></div>
          <div className="config-group"><span className="config-label">03 / VISUALIZAÇÃO</span><div className="view-options"><button className={view === 'exterior' ? 'view-option chosen' : 'view-option'} onClick={() => setView('exterior')}>Exterior</button><button className={view === 'interior' ? 'view-option chosen' : 'view-option'} onClick={() => setView('interior')}>Interior <small>EM BREVE</small></button></div><p className="config-note">{view === 'exterior' ? 'Visualização externa disponível. Gire o modelo arrastando com o mouse.' : 'A visualização interna será adicionada em uma próxima etapa.'}</p></div>
        </div>
      </section>

      <footer className="footer"><a className="brand" href="#inicio">PORSCHE<span>®</span></a><span>PROJETO CONCEITUAL INDEPENDENTE · REACT / THREE.JS</span><a href="#inicio">VOLTAR AO TOPO ↑</a></footer>
      <p className="disclaimer">Projeto demonstrativo, sem vínculo oficial com a Porsche. O veículo 3D atual utiliza geometria provisória e não representa um modelo oficial.</p>
    </main>
  );
}