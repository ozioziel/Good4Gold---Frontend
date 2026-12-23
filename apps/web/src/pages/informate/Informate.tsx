import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as PE } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, ArrowUpRight, CloudCheck } from 'lucide-react';
import { CARTAS, CATEGORIAS, type Carta, type Categoria } from '@/data/cartas';
import { Ilustracion } from './Ilustracion';
import { Planta } from './Planta';
import './informate.css';

type Dir = 1 | -1;

const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Infórmate. Registro: cálido-editorial (crema, verde desaturado y dorado), movimiento nivel 2, sin 3D.
 * Visor de una carta por pantalla: flechas, teclado (← →) y deslizar con el dedo. Sin avance automático.
 * Al cambiar, la carta que sale se desliza hacia un lado y la nueva entra desde el otro; con movimiento
 * reducido el cambio es directo. La planta del borde inferior crece al recorrer las cartas.
 */
export default function Informate() {
  const { t } = useTranslation();
  const [cat, setCat] = useState<Categoria | 'todas'>('todas');
  const [actual, setActual] = useState(0);
  const [dir, setDir] = useState<Dir>(1);
  const [saliente, setSaliente] = useState<{ carta: Carta; dir: Dir; n: number } | null>(null);
  const [visto, setVisto] = useState(0);
  const [offline, setOffline] = useState(false);
  const cuenta = useRef(0);
  const gesto = useRef<{ x: number; y: number; deslizo: boolean } | null>(null);
  const cartas = useMemo(() => (cat === 'todas' ? CARTAS : CARTAS.filter((c) => c.categoria === cat)), [cat]);
  const i = Math.min(actual, cartas.length - 1);
  const carta = cartas[i];

  useEffect(() => {
    navigator.serviceWorker?.getRegistration?.().then((r) => setOffline(Boolean(r?.active)));
  }, []);

  // Índice vigente también entre renders: varias pulsaciones seguidas avanzan una carta cada una.
  const iRef = useRef(i);
  iRef.current = i;

  const ir = useCallback(
    (destino: number) => {
      const desde = iRef.current;
      const n = Math.max(0, Math.min(cartas.length - 1, destino));
      if (n === desde) return;
      const d: Dir = n > desde ? 1 : -1;
      iRef.current = n;
      setSaliente(reducido() ? null : { carta: cartas[desde], dir: d, n: ++cuenta.current });
      setDir(d);
      setActual(n);
      setVisto((v) => Math.max(v, n));
    },
    [cartas],
  );
  const paso = useCallback((d: Dir) => ir(iRef.current + d), [ir]);

  const elegirTema = (k: Categoria | 'todas') => {
    if (k === cat) return;
    setCat(k);
    setSaliente(null);
    setDir(1);
    setActual(0);
    setVisto(0);
  };

  // Flechas del teclado en toda la página (salvo mientras se escribe en un campo).
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        paso(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        paso(-1);
      }
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [paso]);

  // Deslizar con el dedo o el ratón: horizontal y de al menos 48 px; el scroll vertical sigue libre.
  const alPresionar = (e: PE<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    gesto.current = { x: e.clientX, y: e.clientY, deslizo: false };
  };
  const alSoltar = (e: PE<HTMLDivElement>) => {
    const g = gesto.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      g.deslizo = true;
      paso(dx < 0 ? 1 : -1);
    } else {
      gesto.current = null;
    }
  };

  const progreso = cartas.length > 1 ? visto / (cartas.length - 1) : 1;

  return (
    <div className="informate">
      <header className="informate__cabeza">
        <p className="overline-crema">{t('informate.overline')}</p>
        <h1>{t('informate.titulo')}</h1>
        <p className="informate__lema">{t('informate.lema')}</p>
        {offline && (
          <p className="informate__offline">
            <CloudCheck aria-hidden="true" />
            {t('informate.sinConexion')}
          </p>
        )}
      </header>

      <div className="temas" role="group" aria-label={t('informate.filtros')}>
        {(['todas', ...CATEGORIAS] as const).map((k) => (
          <button key={k} type="button" className="tema" aria-pressed={cat === k} onClick={() => elegirTema(k)}>
            {k === 'todas' ? t('informate.todas') : t(`informate.categorias.${k}`)}
          </button>
        ))}
      </div>

      <section className="visor" aria-roledescription="carrusel" aria-label={t('informate.carrusel')}>
        <div
          className="visor__escena"
          onPointerDown={alPresionar}
          onPointerUp={alSoltar}
          onPointerCancel={() => (gesto.current = null)}
          onClickCapture={(e) => {
            // Un deslizamiento que empezó sobre un enlace no debe abrirlo.
            if (gesto.current?.deslizo) {
              e.preventDefault();
              e.stopPropagation();
            }
            gesto.current = null;
          }}
        >
          {saliente && (
            <VistaCarta
              key={`sale-${saliente.n}`}
              carta={saliente.carta}
              clase={`carta--sale carta--hacia-${saliente.dir > 0 ? 'izq' : 'der'}`}
              oculta
              onFin={() => setSaliente((s) => (s && s.n === saliente.n ? null : s))}
            />
          )}
          <VistaCarta
            key={`${cat}-${carta.id}`}
            carta={carta}
            clase={`carta--entra carta--desde-${dir > 0 ? 'der' : 'izq'}`}
            etiqueta={t('informate.cartaDe', { n: i + 1, total: cartas.length })}
          />
        </div>

        <div className="visor__controles">
          <button type="button" className="flecha" onClick={() => paso(-1)} disabled={i === 0} aria-label={t('informate.anterior')}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <div className="visor__progreso">
            <p className="visor__cuenta num" aria-live="polite">
              <strong>{String(i + 1).padStart(2, '0')}</strong> / {String(cartas.length).padStart(2, '0')}
            </p>
            <div className="visor__barra" aria-hidden="true">
              <span style={{ transform: `scaleX(${(i + 1) / cartas.length})` }} />
            </div>
          </div>
          <button
            type="button"
            className="flecha flecha--siguiente"
            onClick={() => paso(1)}
            disabled={i >= cartas.length - 1}
            aria-label={t('informate.siguiente')}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <Planta progreso={progreso} />
    </div>
  );
}

function VistaCarta({
  carta: c,
  clase,
  etiqueta,
  oculta,
  onFin,
}: {
  carta: Carta;
  clase: string;
  etiqueta?: string;
  oculta?: boolean;
  onFin?: () => void;
}) {
  const { t } = useTranslation();
  return (
    <article
      className={`carta ${clase}`}
      role={oculta ? undefined : 'group'}
      aria-roledescription={oculta ? undefined : 'carta'}
      aria-label={etiqueta}
      aria-hidden={oculta || undefined}
      inert={oculta || undefined}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onFin?.();
      }}
    >
      <div className={`carta__ilus carta__ilus--${c.categoria}`}>
        <Ilustracion ilus={c.ilus} />
      </div>
      <div className="carta__cuerpo">
        <p className="carta__categoria">{t(`informate.categorias.${c.categoria}`)}</p>
        <h2>{c.titulo}</h2>
        <p className="carta__texto">{c.texto}</p>
      </div>
      <footer className="carta__pie">
        {c.fuente.url.startsWith('/') ? (
          <Link to={c.fuente.url} className="carta__fuente">
            {c.fuente.titulo}
          </Link>
        ) : (
          <a href={c.fuente.url} target="_blank" rel="noreferrer" className="carta__fuente">
            {t('informate.verFuente')}: {c.fuente.titulo}
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
        <div className="carta__pie-fila">
          {c.accion && (
            <Link to={c.accion.to} className="carta__accion">
              {c.accion.texto}
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
          <span className="carta__estado" title={t('informate.enRevisionNota')}>
            {t('informate.enRevision')}
          </span>
        </div>
      </footer>
    </article>
  );
}
