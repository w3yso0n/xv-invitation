/**
 * Confeti en un <canvas> temporal, con los colores de la paleta.
 * Se elimina solo al terminar. No hace nada si la persona prefiere menos movimiento.
 */
const COLORES = ["#94BAD1", "#B9D3E3", "#6E93AD", "#C7B5E6", "#F7F9FB", "#A893D6"];
const DURACION = 3200;

type Pieza = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  giro: number;
  vGiro: number;
  ancho: number;
  alto: number;
  color: string;
  vaiven: number;
};

export function lanzarConfeti(cantidad = 150) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const ancho = window.innerWidth;
  const alto = window.innerHeight;
  canvas.width = ancho * dpr;
  canvas.height = alto * dpr;
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "960",
  });
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  ctx.scale(dpr, dpr);

  // Las piezas salen desde dos puntos en la parte baja, hacia arriba y al centro
  const piezas: Pieza[] = Array.from({ length: cantidad }, (_, i) => {
    const izquierda = i % 2 === 0;
    return {
      x: izquierda ? ancho * 0.15 : ancho * 0.85,
      y: alto * 0.85,
      vx: (izquierda ? 1 : -1) * (2 + Math.random() * 5),
      vy: -(9 + Math.random() * 8),
      giro: Math.random() * Math.PI,
      vGiro: (Math.random() - 0.5) * 0.3,
      ancho: 6 + Math.random() * 6,
      alto: 8 + Math.random() * 8,
      color: COLORES[i % COLORES.length],
      vaiven: Math.random() * Math.PI * 2,
    };
  });

  const inicio = performance.now();

  const cuadro = (ahora: number) => {
    const t = ahora - inicio;
    ctx.clearRect(0, 0, ancho, alto);
    // Se desvanece en el último tercio
    ctx.globalAlpha = t > DURACION * 0.66 ? Math.max(0, 1 - (t - DURACION * 0.66) / (DURACION * 0.34)) : 1;

    for (const p of piezas) {
      p.vy += 0.28; // gravedad
      p.vx *= 0.99; // resistencia del aire
      p.vaiven += 0.08;
      p.x += p.vx + Math.sin(p.vaiven) * 0.6;
      p.y += p.vy;
      p.giro += p.vGiro;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      // El ancho cambia con el seno para simular que la pieza gira en 3D
      ctx.scale(Math.cos(p.vaiven), 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.ancho / 2, -p.alto / 2, p.ancho, p.alto);
      ctx.restore();
    }

    if (t < DURACION) requestAnimationFrame(cuadro);
    else canvas.remove();
  };

  requestAnimationFrame(cuadro);
}
