
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

// --- ICONS ---
const icons = {
  logo: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M2 7L12 12L22 7" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M12 12V22" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  ),
  arrowRight: (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  chevronDown: (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  check: (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  x: (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  socialX: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  ),
  instagram: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg>
  ),
  facebook: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.323-1.325z"/></svg>
  ),
  workflow: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" /></svg>,
  solutions: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" /></svg>,
  assistant: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-5.25 3h9M3 18v-12a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 6v12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18Z" /></svg>,
};

// --- STARFIELD BACKGROUND ---
const StarfieldCanvas: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
  
    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
        camera.position.z = 1;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);
    
        const starVertices = [];
        for (let i = 0; i < 15000; i++) {
            const x = (Math.random() - 0.5) * 2000;
            const y = (Math.random() - 0.5) * 2000;
            const z = Math.random() * -2000;
            starVertices.push(x, y, z);
        }
    
        const starGeometry = new THREE.BufferGeometry();
        starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    
        const starMaterial = new THREE.PointsMaterial({ 
            color: 0xffffff,
            size: 0.7,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
    
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);

        let scrollY = window.scrollY;
        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            const delta = clock.getDelta();
            const elapsedTime = clock.getElapsedTime();
            
            const targetSpeed = Math.min(Math.abs(window.scrollY - scrollY) * 0.1, 1.5);
            stars.position.z += (targetSpeed + 0.2) * delta * 50;

            if (stars.position.z > camera.position.z) {
              stars.position.z = -2000;
            }
            
            starMaterial.size = 0.7 + Math.sin(elapsedTime * 1.5) * 0.2;
            starMaterial.needsUpdate = true;
            scrollY = window.scrollY;

            renderer.render(scene, camera);
        };
        animate();
    
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
    
        window.addEventListener('resize', handleResize);
    
        return () => {
            window.removeEventListener('resize', handleResize);
            if(mount?.contains(renderer.domElement)) {
              mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};


// --- ANIMATION VARIANTS ---
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

// --- REUSABLE COMPONENTS ---

const SectionLabel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.div
    variants={itemVariants}
    className={`mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300 backdrop-blur-sm ${className}`}
  >
    <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 animate-pulse"></span>
    {children}
  </motion.div>
);

const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = (y / height - 0.5) * -15;
    const rotateY = (x / width - 0.5) * 25;
    
    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      '--mouse-x': `${x}px`,
      '--mouse-y': `${y}px`,
    });
  };

  const onMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={style as any}
      variants={itemVariants}
      className={`group relative rounded-3xl border border-white/10 bg-white/[.07] p-6 md:p-8 backdrop-blur-xl shadow-2xl shadow-black/30 transition-all duration-300 ease-out will-change-transform ${className}`}
    >
        <div className="absolute inset-0 bg-black/5 rounded-3xl" style={{
             backgroundImage: `
                radial-gradient(circle at top left, rgba(255, 255, 255, 0.12), transparent 25%),
                radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.08), transparent 25%)
             `,
        }}></div>
        <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{
          background: `radial-gradient(400px at var(--mouse-x, 100px) var(--mouse-y, 100px), rgba(255, 255, 255, 0.1), transparent 80%)`
        }}></div>
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent transition-all duration-300 group-hover:border-white/20" style={{
            mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
            maskComposite: `exclude`,
            WebkitMaskComposite: 'xor'
        }}></div>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};


const FuturisticButton: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => (
    <button className={`group relative inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-lg font-semibold text-white transition-all duration-300 hover:bg-white/20 active:bg-white/5 border border-white/20 shadow-[0_0_20px_rgba(128,90,213,0.3)] hover:shadow-[0_0_30px_rgba(128,90,213,0.5)] active:scale-95 overflow-hidden ${className}`}>
        <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 transform -translate-x-full group-hover:translate-x-full"></span>
        <span className="relative z-10 flex items-center gap-2">
            {children}
        </span>
    </button>
);


// --- HEADER COMPONENT ---
const Header: React.FC = () => {
  const navItems = ["Services", "Process", "Pricing", "Blog", "Contact"];
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 py-4 px-4 sm:px-8 transition-all duration-300 ${isScrolled ? 'backdrop-blur-xl border-b border-white/10 bg-[#0D0D0F]/50' : ''}`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          {icons.logo}
          <span>Landio</span>
        </div>
        <nav className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-sm">
          {navItems.map((item) => (
            <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors duration-300 px-4 py-1 rounded-full hover:bg-white/10">
              {item}
            </a>
          ))}
        </nav>
        <button className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 active:scale-95">
          Get Template
        </button>
      </div>
    </motion.header>
  );
};


// --- HERO SECTION ---
const HeroSection: React.FC = () => {
  return (
    <section className="relative text-center text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[radial-gradient(circle_farthest-side,rgba(147,112,219,0.15),rgba(147,112,219,0))] rounded-full animate-pulse-slow"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <motion.div className="flex justify-center mb-6" variants={itemVariants}>
            <motion.div 
                className="w-16 h-16 rounded-2xl border border-white/20 bg-white/10 p-1 backdrop-blur-lg shadow-2xl shadow-black/50"
                animate={{
                    y: [0, -8, 0],
                    transition: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
            >
              <div className="w-full h-full rounded-lg bg-black flex items-center justify-center">
                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="url(#logo-gradient)" strokeWidth="2" strokeLinejoin="round"/><path d="M2 7L12 12L22 7" stroke="url(#logo-gradient)" strokeWidth="2" strokeLinejoin="round"/><path d="M12 12V22" stroke="url(#logo-gradient)" strokeWidth="2" strokeLinejoin="round"/>
                 <defs><linearGradient id="logo-gradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#c084fc"/><stop offset="1" stopColor="#818cf8"/></linearGradient></defs>
                 </svg>
              </div>
            </motion.div>
          </motion.div>
          <SectionLabel>NEW GEN AI AUTOMATION PARTNER</SectionLabel>
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6"
          >
            Automate Smarter. Grow <br className="hidden md:block" /> Faster. {' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 via-white to-white italic">With AI.</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-xl mx-auto mb-8">
            AI Automation for Modern Businesses Made Simple
          </motion.p>
          <motion.div variants={itemVariants}>
            <FuturisticButton>
              Book A Free Call
              <span className="transition-transform duration-300 group-hover:translate-x-1">{icons.arrowRight}</span>
            </FuturisticButton>
          </motion.div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 flex justify-center gap-8 text-gray-500"
        >
          <a href="#" className="hover:text-white transition-colors">{icons.socialX}</a>
          <a href="#" className="hover:text-white transition-colors">{icons.instagram}</a>
          <a href="#" className="hover:text-white transition-colors">{icons.facebook}</a>
        </motion.div>
      </div>
    </section>
  );
};

// --- WHY CHOOSE US SECTION ---
const ThreeJSVisual: React.FC<{ type: 'gauge' | 'bars' | 'network' }> = ({ type }) => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        camera.position.z = 5;
        
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(120, 120);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);

        let object: THREE.Object3D;
        const clock = new THREE.Clock();

        const light = new THREE.PointLight(0x9c27b0, 20, 100);
        light.position.set(0, 5, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0xffffff, 0.5));


        if (type === 'gauge') {
            const group = new THREE.Group();
            const geometry = new THREE.TorusGeometry(2, 0.1, 20, 120, Math.PI * 1.5);
            const material = new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.2, metalness: 0.9, emissive: 0x111111 });
            const torus = new THREE.Mesh(geometry, material);
            torus.rotation.x = Math.PI / 1.7;
            torus.rotation.z = Math.PI / 6;
            group.add(torus);
            
            const needleGeo = new THREE.BoxGeometry(0.05, 1.8, 0.05);
            const needleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x9c27b0, emissiveIntensity: 2 });
            const needle = new THREE.Mesh(needleGeo, needleMat);
            needle.position.y = -0.8;
            group.add(needle);
            object = group;
        } else if (type === 'bars') {
            const group = new THREE.Group();
            const heights = [2, 3.5, 2.5];
            heights.forEach((h, i) => {
                const geometry = new THREE.BoxGeometry(0.8, 1, 0.8);
                const material = new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.3, metalness: 0.8 });
                const bar = new THREE.Mesh(geometry, material);
                bar.position.x = (i - 1) * 1.2;
                bar.scale.y = h;
                group.add(bar);
            });
            object = group;
        } else { // network
            const group = new THREE.Group();
            const pointsGeometry = new THREE.SphereGeometry(0.1, 16, 16);
            const pointsMaterial = new THREE.MeshStandardMaterial({color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1, roughness: 0.5, metalness: 1});
            const numPoints = 20;
            const points = [];
            for(let i=0; i<numPoints; i++) {
                const point = new THREE.Mesh(pointsGeometry, pointsMaterial);
                point.position.set(
                    (Math.random() - 0.5) * 6,
                    (Math.random() - 0.5) * 6,
                    (Math.random() - 0.5) * 6
                );
                group.add(point);
                points.push(point);
            }
            
            const lineMaterial = new THREE.LineBasicMaterial({color: 0x9c27b0, transparent: true, opacity: 0.5});
            for(let i=0; i<numPoints; i++) {
                for(let j=i+1; j<numPoints; j++) {
                    if(Math.random() > 0.9) {
                        const lineGeometry = new THREE.BufferGeometry().setFromPoints([points[i].position, points[j].position]);
                        const line = new THREE.Line(lineGeometry, lineMaterial);
                        group.add(line);
                    }
                }
            }
            object = group;
        }
        scene.add(object);

        const animate = () => {
            if (!mount.isConnected) return;
            requestAnimationFrame(animate);

            const elapsedTime = clock.getElapsedTime();
            if (type === 'gauge') {
                 (object.children[1] as THREE.Mesh).rotation.z = Math.sin(elapsedTime * 1.2) * 0.8 - 0.8;
            }
             if (type === 'bars') {
                object.children.forEach((bar, i) => {
                    bar.scale.y = (Math.sin(elapsedTime * 2 + i) + 1.5) * 1.2;
                })
            }
            object.rotation.y += 0.005;
            object.rotation.x += 0.002;
            renderer.render(scene, camera);
        };
        animate();
        
        return () => {
             if(mount) {
               mount.innerHTML = '';
             }
        }
    }, [type]);

    return <div ref={mountRef} className="w-[120px] h-[120px]" />;
};

const WhyChooseUsSection: React.FC = () => {
  const features = [
    { title: "Real-Time Intelligence", description: "Access accurate, real-time data to drive smarter decisions", visual: "gauge" as 'gauge' },
    { title: "Measurable Impact", description: "Track performance, uncover insights, and achieve data-backed growth", visual: "bars" as 'bars' },
    { title: "Seamless Integration", description: "Connect tools, teams, and workflows with intelligent automation", visual: "network" as 'network' },
  ];

  return (
    <motion.section 
      className="py-20 text-white"
      initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={sectionVariants}
    >
      <div className="container mx-auto px-4 text-center">
        <SectionLabel>BENEFITS</SectionLabel>
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Us?</span>
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
          Everything you need to automate, optimize, and scale
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <GlassCard key={feature.title}>
              <div className="h-40 mb-6 flex items-center justify-center">
                  <ThreeJSVisual type={feature.visual} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// --- INTERACTIVE 3D GLOBE ---
const InteractiveGlobe: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const mouse = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 10;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // Core
        const coreGeometry = new THREE.IcosahedronGeometry(2, 4);
        const coreMaterial = new THREE.MeshStandardMaterial({
            color: 0x8A2BE2,
            emissive: 0x4B0082,
            metalness: 0.8,
            roughness: 0.3,
            transparent: true,
            opacity: 0.8,
        });
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        group.add(core);

        // Rings
        const ring1 = new THREE.Mesh(
            new THREE.TorusGeometry(3.5, 0.1, 16, 100),
            new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.9 })
        );
        ring1.rotation.x = Math.PI / 2;
        group.add(ring1);

        const ring2 = new THREE.Mesh(
            new THREE.TorusGeometry(4.5, 0.1, 16, 100),
            new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.9 })
        );
        ring2.rotation.x = Math.PI / 2;
        ring2.rotation.y = Math.PI / 4;
        group.add(ring2);

        // Lights
        const pointLight = new THREE.PointLight(0xffffff, 50, 100);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);
        scene.add(new THREE.AmbientLight(0xffffff, 1));

        const clock = new THREE.Clock();
        const animate = () => {
            if (!mount.isConnected) return;
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();
            core.rotation.y = elapsedTime * 0.2;
            ring1.rotation.z = -elapsedTime * 0.3;
            ring2.rotation.z = elapsedTime * 0.25;

            group.rotation.y += (mouse.current.x * 0.5 - group.rotation.y) * 0.05;
            group.rotation.x += (mouse.current.y * 0.5 - group.rotation.x) * 0.05;

            renderer.render(scene, camera);
        };
        animate();

        const handleMouseMove = (event: MouseEvent) => {
            mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        
        window.addEventListener('mousemove', handleMouseMove);

        const handleResize = () => {
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        }
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(mount);
        
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            resizeObserver.unobserve(mount);
            if(mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return <div ref={mountRef} className="w-full h-full" />;
}


// --- SMARTER SERVICES SECTION ---
const SmarterServicesSection: React.FC = () => {
    return(
        <motion.section 
            className="py-20 text-white"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
        >
            <div className="container mx-auto px-4 text-center">
                <SectionLabel>SERVICES</SectionLabel>
                <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                    Smarter Services, <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Built with AI</span>
                </motion.h2>
                <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
                    Everything you need to automate operations, boost productivity
                </motion.p>
            </div>
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <GlassCard className="flex flex-col gap-8">
                    <div className="text-left">
                        <h3 className="text-xl font-semibold mb-2">Automate repetitive tasks</h3>
                        <p className="text-gray-400">We help you streamline internal operations by automating manual workflows</p>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 rounded-lg bg-black/30 border border-white/10 transition-all duration-300 hover:border-white/30 hover:bg-black/50"><span>Employee Tracking</span> <span className="text-gray-500 text-xl">&#8635;</span></div>
                        <div className="flex justify-between items-center p-3 rounded-lg bg-black/30 border border-white/10 transition-all duration-300 hover:border-white/30 hover:bg-black/50"><span>Payment reminder</span></div>
                        <div className="flex justify-between items-center p-3 rounded-lg bg-black/30 border border-white/10 transition-all duration-300 hover:border-white/30 hover:bg-black/50"><span>Cost Management</span> <span className="text-gray-500 text-xl">&#8635;</span></div>
                    </div>
                </GlassCard>
                 <GlassCard>
                     <div className="text-left">
                        <h3 className="text-xl font-semibold mb-2">Automated Workflows</h3>
                        <p className="text-gray-400 mb-6">Boost efficiency across teams with smart automation Build intelligent workflows that automate multi-step processes across tools and platforms</p>
                    </div>
                    <div className="h-64 rounded-lg bg-black/30 border border-white/10 p-4">
                        <InteractiveGlobe />
                    </div>
                 </GlassCard>
            </div>
             <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                <GlassCard>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold">Real-Time Intelligence</h3>
                  </div>
                  <p className="text-gray-400">Make smarter decisions with live data insights. Tap into real-time data.</p>
                </GlassCard>
                 <GlassCard>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold">Custom AI Agent development</h3>
                  </div>
                  <p className="text-gray-400">We develop custom AI agents that integrate seamlessly with your tools.</p>
                </GlassCard>
                 <GlassCard>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold">AI Strategy Consulting</h3>
                  </div>
                  <p className="text-gray-400">Get expert guidance to implement AI solutions that drive business growth.</p>
                </GlassCard>
            </div>
        </motion.section>
    );
}

// --- ALL FEATURES SECTION ---
const AllFeaturesSection: React.FC = () => {
    const features = [
        { title: "Workflow Automation", text: "Automate complex business processes to boost speed, clarity, and efficiency.", icon: icons.workflow },
        { title: "Custom AI Solutions", text: "Build tailored AI systems that align with your business goals and challenges.", icon: icons.solutions },
        { title: "AI Assistant", text: "Deploy intelligent virtual agents to streamline tasks.", icon: icons.assistant },
        { title: "Sales & Marketing", text: "Leverage AI to optimize campaigns, track leads, and personalize outreach.", icon: icons.workflow },
        { title: "Performance Tracking", text: "Track automation results in real time to improve and scale your workflows.", icon: icons.solutions },
        { title: "Seamless Integrations", text: "Connect your tools and apps for smooth, unified AI-powered workflows.", icon: icons.assistant },
    ];
    return (
        <motion.section 
            className="py-20 text-white"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
        >
            <div className="container mx-auto px-4 text-center">
                <SectionLabel>FEATURES</SectionLabel>
                <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                    All features in <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">one place</span>
                </motion.h2>
                <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
                    Everything you need to automate operations, boost productivity
                </motion.p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map(f => (
                        <GlassCard key={f.title}>
                             <div className="h-32 mb-6 rounded-lg bg-black/20 flex items-center justify-center text-purple-400/70 text-5xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-grid-purple-500/20 [mask-image:radial-gradient(ellipse_at_center,transparent_50%,black)] animate-pulse-slow"></div>
                                <motion.div animate={{y: [0,-3,0], transition: {duration: 2, repeat: Infinity, ease: 'easeInOut'}}}>{f.icon}</motion.div>
                             </div>
                             <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                             <p className="text-gray-400">{f.text}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

// --- PROCESS SECTION ---
const ProcessSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState(1);
    const tabs = ["Step 1", "Step 2", "Step 3"];
    
    const codeContent = `1  class AutomationAgent:
2    def __init__(self, task):
3      self.task = task
4
5    def execute(self):
6      # Build & Implement -->
7      response = self.generate_response(self.task)
8      return response`;

    const [displayedCode, setDisplayedCode] = useState("");

    useEffect(() => {
        if (activeTab === 1) { // Index of code tab is 1 (Step 2)
            setDisplayedCode('');
            let i = 0;
            const intervalId = setInterval(() => {
                setDisplayedCode(codeContent.substring(0, i));
                i++;
                if (i > codeContent.length) {
                    clearInterval(intervalId);
                }
            }, 20);
            return () => clearInterval(intervalId);
        }
    }, [activeTab]);

    return (
         <motion.section 
            className="py-20 text-white"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
        >
            <div className="container mx-auto px-4 text-center">
                <SectionLabel>PROCESS</SectionLabel>
                <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                    Our Simple & <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Smart Process</span>
                </motion.h2>
                <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
                     Everything you need to collaborate, create, and scale, all in one place.
                </motion.p>
                <motion.div variants={itemVariants} className="flex justify-center mb-8">
                    <div className="flex space-x-2 rounded-xl bg-[#0D0D0F] shadow-[inset_6px_6px_12px_rgba(0,0,0,0.6),_inset_-6px_-6px_12px_rgba(255,255,255,0.04)] p-1">
                        {tabs.map((tab, i) => (
                             <button 
                                key={tab} 
                                onClick={() => setActiveTab(i)} 
                                className={`px-8 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative ${activeTab === i ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                             >
                                {activeTab === i && (
                                    <motion.div layoutId="active-tab-indicator" className="absolute inset-0 rounded-lg bg-white/5 shadow-[6px_6px_12px_rgba(0,0,0,0.6),_-6px_-6px_12px_rgba(255,255,255,0.04)]" />
                                )}
                                <span className="relative z-10">{tab}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>
                <GlassCard className="max-w-4xl mx-auto text-left">
                    <AnimatePresence mode="wait">
                        <motion.div key={activeTab} initial={{opacity:0, y: 20}} animate={{opacity:1, y: 0}} exit={{opacity:0, y: -20}} transition={{duration: 0.3}}>
                            {activeTab === 0 && <div className="h-64 flex items-center justify-center text-gray-400"><p className="text-2xl font-semibold">Content for Step 1: Discovery & Strategy</p></div>}
                            {activeTab === 1 && 
                                <div className="font-mono text-sm text-gray-300 bg-black/30 p-4 rounded-lg overflow-x-auto relative min-h-[176px]">
                                    <span className="absolute top-4 right-4 text-purple-400 text-xs flex items-center gap-2"><span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>LIVE</span>
                                    <pre>
                                        <code className="language-js">{displayedCode}</code>
                                        <span className="inline-block w-2 h-4 bg-gray-300 animate-pulse-fast ml-1"></span>
                                    </pre>
                                </div>
                            }
                            {activeTab === 2 && <div className="h-64 flex items-center justify-center text-gray-400"><p className="text-2xl font-semibold">Content for Step 3: Scale & Optimize</p></div>}
                        </motion.div>
                    </AnimatePresence>
                </GlassCard>
            </div>
        </motion.section>
    )
}

// --- CLIENTS SECTION ---
const ClientsSection: React.FC = () => {
    return (
        <motion.section
            className="py-20 text-white"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}
        >
            <div className="container mx-auto px-4 text-center">
                <SectionLabel>OUR CLIENTS</SectionLabel>
                <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
                    Discover how businesses and creators achieve results
                </motion.p>
                <GlassCard className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-1 text-left">
                            <h3 className="text-3xl font-bold mb-4">Max's SaaS Revolution</h3>
                            <p className="text-gray-300 mb-8">Max, the founder of CloudFlow, implemented AI automation in their processes. This move slashed operational costs by 50% and boosted team productivity by 75%, empowering the company to accelerate growth and expand faster.</p>
                            <div className="flex gap-4">
                                <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-4">
                                    <p className="text-4xl font-bold text-purple-400">60%</p>
                                    <p className="text-gray-400">increase in ROI</p>
                                </div>
                                <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-4">
                                    <p className="text-4xl font-bold text-purple-400">45%</p>
                                    <p className="text-gray-400">boost in revenue</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Max from CloudFlow" className="rounded-lg w-full h-auto max-w-sm mx-auto shadow-2xl shadow-purple-500/20" />
                        </div>
                    </div>
                </GlassCard>
            </div>
        </motion.section>
    );
};


// --- TESTIMONIALS SECTION ---
const TestimonialsSection: React.FC = () => {
  const testimonials = [
    { name: "Daniel Kim", role: "Operations Lead at Flowbyte", text: "Truly impressive. The AI assistant is fast, accurate, and blends into our daily ops without friction." },
    { name: "Priya Mehra", role: "CTO at Brightstack Labs", text: "Game-changer. Automation flows run flawlessly. Our team now focuses only on what really matters." },
    { name: "Elena Rodriguez", role: "Product Manager at Nexora", text: "Smooth setup. Their system replaced three tools. We saw improvements in just the first week." },
    { name: "Marcus Thompson", role: "Marketing Director at OrbitShift Director", text: "Campaigns are now running 2x more efficiently." },
    { name: "Sarah Wong", role: "Analytics Manager at Corelink", text: "The insights we get now are actionable and fast." },
    { name: "Ravi Shah", role: "COO at PixelNest Solutions", text: "Very intuitive. No fluff, just performance. Our internal processes finally feel under control." },
  ];
  return (
    <motion.section 
        className="py-20 text-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
    >
      <div className="container mx-auto px-4 text-center">
        <SectionLabel>REVIEWS</SectionLabel>
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Visionaries</span>
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
          Hear from real users who achieved success with our automation
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <GlassCard key={i} className="text-left">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <img src={`https://i.pravatar.cc/48?u=${testimonial.name}`} alt={testimonial.name} className="w-12 h-12 rounded-full transition-transform duration-300 group-hover:scale-110" />
                  <div className="absolute -inset-1 rounded-full border-2 border-purple-500/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 animate-pulse-slow"></div>
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-300">"{testimonial.text}"</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// --- MARQUEE ---
const Marquee: React.FC = () => {
    const logos = ["Cooks", "Opal", "Dune", "Oasis", "Asterisk", "Evolve"];
    const marqueeContent = [...logos, ...logos, ...logos]; 
  
    return (
      <div className="relative w-full overflow-hidden py-12">
        <div className="flex animate-marquee-infinite">
          {marqueeContent.map((logo, index) => (
            <div key={index} className="flex-shrink-0 w-48 text-center flex items-center justify-center gap-2">
              <span className="text-2xl font-semibold text-gray-500 transition-colors duration-300 hover:text-white">{logo}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F] via-transparent to-[#0D0D0F]"></div>
        <style>{`
          @keyframes marquee-infinite { 0% { transform: translateX(0%); } 100% { transform: translateX(-${100 / 3}%); } }
          .animate-marquee-infinite { animation: marquee-infinite 40s linear infinite; }
        `}</style>
      </div>
    );
};
  
// --- PRICING SECTION ---
const PricingSection: React.FC = () => {
    const plans = [
        { name: "Starter", price: "$50", features: ["3 Automated Workflows", "Basic AI Assistant Access", "Email + Slack Integration", "Monthly Performance Reports", "Email Support"], popular: false },
        { name: "Pro", price: "$90", features: ["10+ Automated Workflows", "Advanced AI Assistant Features", "Bi-Weekly Strategy Reviews", "CRM + Marketing Tool Integrations", "Priority Support"], popular: true },
        { name: "Enterprise", price: "Custom", features: ["Unlimited Custom Workflows", "Dedicated AI Strategist", "API & Private Integrations", "Real-Time Performance Dashboards", "24/7 Premium Support + SLA"], popular: false }
    ];
    return (
        <motion.section className="py-20 text-white" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
            <div className="container mx-auto px-4 text-center">
                <SectionLabel>PRICING</SectionLabel>
                <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                    Flexible Plans for <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Everyone</span>
                </motion.h2>
                <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
                    Choose a plan that fits your goals and scale as you grow
                </motion.p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan) => (
                        <GlassCard key={plan.name} className={`text-left flex flex-col ${plan.popular ? 'relative ring-2 ring-purple-500/50 shadow-purple-500/20' : ''}`}>
                            {plan.popular && <div className="absolute top-0 right-8 -translate-y-1/2 rounded-full bg-purple-500 px-3 py-1 text-sm font-semibold">Popular</div>}
                            <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                            <div className="flex items-baseline mb-6">
                                <span className="text-5xl font-bold">{plan.price}</span>
                                {plan.price !== "Custom" && <span className="text-gray-400 ml-1">/month</span>}
                            </div>
                             <button className="group w-full relative mb-8 flex items-center justify-center gap-2 rounded-lg bg-white/5 px-6 py-3 text-md font-semibold text-white transition-all duration-300 hover:bg-white/10 border border-white/20 active:scale-95">
                                Get Started
                                <span className="transition-transform duration-300 group-hover:translate-x-1">{icons.arrowRight}</span>
                            </button>
                            <ul className="space-y-4 flex-grow">
                                {plan.features.map(feature => (
                                    <li key={feature} className="flex items-center gap-3">
                                        <span className="text-purple-400">{icons.check}</span>
                                        <span className="text-gray-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    ))}
                </div>
                 <motion.div variants={itemVariants} className="mt-12 text-gray-400">
                    We donate 2% of your membership to pediatric welbeing
                </motion.div>
            </div>
        </motion.section>
    );
};

// --- FAQ ITEM ---
const FaqItem: React.FC<{ faq: { q: string; a: string }; isOpen: boolean; onClick: () => void }> = ({ faq, isOpen, onClick }) => (
    <div className="border-b border-white/10">
        <button onClick={onClick} className="w-full flex justify-between items-center text-left py-6 text-lg font-medium text-white transition-colors duration-300 hover:text-purple-300">
            <span>{faq.q}</span>
            <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-purple-400">{icons.chevronDown}</motion.span>
        </button>
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden">
                    <p className="pb-6 text-gray-400 pr-8">{faq.a}</p>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

// --- FAQ SECTION ---
const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const faqs = [
        { q: "What types of processes can you automate?", a: "We specialize in automating repetitive workflows across operations, marketing, sales, and customer support using AI and custom logic." },
        { q: "Can you integrate with our existing tools?", a: "Absolutely. Our platform is built for flexibility and integrates seamlessly with hundreds of popular tools, including CRMs, marketing automation platforms, and communication tools." },
        { q: "How long does implementation take?", a: "Implementation time varies depending on complexity, but many of our clients see their first automated workflows live within one to two weeks. Our team provides full support throughout the process." },
        { q: "Is your AI secure and compliant?", a: "Yes. Security is our top priority. We adhere to industry-leading security standards and are compliant with major data protection regulations. Your data is always encrypted and secure." }
    ];
    const handleClick = (index: number) => setOpenIndex(openIndex === index ? null : index);

    return (
         <motion.section className="py-20 text-white" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <SectionLabel>FAQ'S</SectionLabel>
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                        Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Questions</span>
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Find quick answers to the most common support questions
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <GlassCard className="lg:col-span-1">
                        <div className="text-5xl mb-4 p-4 rounded-full bg-black/20 inline-block text-purple-400">?</div>
                        <h3 className="text-2xl font-semibold mb-2">Still Have Questions?</h3>
                        <p className="text-gray-400 mb-6">Our team is happy to help.</p>
                        <button className="group w-full relative flex items-center justify-center gap-2 rounded-lg bg-white/5 px-6 py-3 text-md font-semibold text-white transition-all duration-300 hover:bg-white/10 border border-white/20 active:scale-95">
                            Ask a Question
                            <span className="transition-transform duration-300 group-hover:translate-x-1">{icons.arrowRight}</span>
                        </button>
                    </GlassCard>
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        {faqs.map((faq, index) => <FaqItem key={index} faq={faq} isOpen={openIndex === index} onClick={() => handleClick(index)} />)}
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

// --- COMPARISON SECTION ---
const ComparisonSection: React.FC = () => {
  const us = ["Fast setup with ready AI workflows", "Built to grow and adapt with you", "Real-time, AI-powered analytics", "Automates tasks, reducing overhead", "Expert support + AI guidance"];
  const others = ["Slower execution and manual setup", "Requires manual updates as you scale", "Limited or delayed reporting", "Higher labor costs, less automation", "Generic support or none at all"];
  return (
    <motion.section className="py-20 text-white" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
      <div className="container mx-auto px-4 text-center">
        <SectionLabel>COMPARISON</SectionLabel>
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Why Choose Us <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Over Others</span>
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
          See how we compare against others in performance, growth
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <GlassCard className="text-left">
            <h3 className="text-2xl font-bold mb-6 text-center">Landio</h3>
            <ul className="space-y-4">
              {us.map(item => <li key={item} className="flex items-center gap-3"><span className="text-green-400">{icons.check}</span><span>{item}</span></li>)}
            </ul>
          </GlassCard>
          <GlassCard className="text-left">
            <h3 className="text-2xl font-bold mb-6 text-center">Others</h3>
            <ul className="space-y-4">
               {others.map(item => <li key={item} className="flex items-center gap-3 text-gray-400"><span className="text-red-400">{icons.x}</span><span>{item}</span></li>)}
            </ul>
          </GlassCard>
        </div>
      </div>
    </motion.section>
  )
}

// --- TEAM SECTION ---
const TeamSection: React.FC = () => {
  const team = [
    { name: "Ikta Soliork", role: "Founder / Data Analyst", img: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { name: "Gwen Chase", role: "AI Strategist", img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { name: "James Bond", role: "Automation Engineer", img: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { name: "Jenny Will", role: "SEO / Others", img: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { name: "Jan Wink", role: "Integration Specialist", img: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { name: "Lili Math", role: "Client Manager", img: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=600" },
  ];
  return (
     <motion.section className="py-20 text-white" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionVariants}>
      <div className="container mx-auto px-4 text-center">
        <SectionLabel>GET TO KNOW US</SectionLabel>
        <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
          Everything you need to collaborate, create, and scale, all in one place.
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map(member => (
            <GlassCard key={member.name} className="p-0 overflow-hidden text-left">
              <div className="relative overflow-hidden">
                <img src={member.img} alt={member.name} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-400 mb-4">{member.role}</p>
                <div className="flex gap-4 text-gray-500">
                  <a href="#" className="hover:text-white transition-colors">{icons.socialX}</a>
                  <a href="#" className="hover:text-white transition-colors">{icons.instagram}</a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </motion.section>
  )
}


// --- FOOTER ---
const Footer: React.FC = () => {
    return (
        <footer className="text-gray-400 border-t border-white/10">
            <div className="container mx-auto px-4 py-16">
                 <div className="text-center mb-12">
                    <SectionLabel>Reach out anytime</SectionLabel>
                    <motion.h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-white">
                        Ready to Automate Smarter? <br /> Let's <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Build Together</span>
                    </motion.h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
                        Schedule a Call and Begin Automating
                    </p>
                    <FuturisticButton>
                        Book A Free Call
                        <span className="transition-transform duration-300 group-hover:translate-x-1">{icons.arrowRight}</span>
                    </FuturisticButton>
                 </div>

                 <div className="flex justify-center gap-6 mb-12 text-gray-500">
                    <a href="#" className="hover:text-white transition-colors">{icons.socialX}</a>
                    <a href="#" className="hover:text-white transition-colors">{icons.instagram}</a>
                    <a href="#" className="hover:text-white transition-colors">{icons.facebook}</a>
                 </div>
            </div>
            <div className="border-t border-white/10 py-6">
                <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-white font-bold text-lg mb-4 sm:mb-0">
                        {icons.logo}
                        <span>Landio</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6 mb-4 sm:mb-0">
                        <a href="#" className="hover:text-white transition-colors">Services</a>
                        <a href="#" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#" className="hover:text-white transition-colors">Contact</a>
                        <a href="#" className="hover:text-white transition-colors">Blog</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                    </div>
                    <span>© 2025 Landio Template</span>
                </div>
            </div>
        </footer>
    );
};


// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <div className="bg-[#0D0D0F] min-h-screen text-white relative">
      <StarfieldCanvas />
      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <WhyChooseUsSection />
          <SmarterServicesSection />
          <AllFeaturesSection />
          <ProcessSection />
          <ClientsSection />
          <TestimonialsSection />
          <Marquee />
          <PricingSection />
          <FaqSection />
          <ComparisonSection />
          <TeamSection />
        </main>
        <Footer />
      </div>
      <style>{`
          .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
          .animate-pulse-fast { animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
          .bg-grid-white\\/5::before {
              content: '';
              position: absolute;
              inset: 0;
              background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
              background-size: 40px 40px;
          }
           .bg-grid-purple-500\\/20::before {
              content: '';
              position: absolute;
              inset: 0;
              background-image: linear-gradient(to right, rgba(168, 85, 247, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.1) 1px, transparent 1px);
              background-size: 30px 30px;
          }
      `}</style>
    </div>
  );
}
