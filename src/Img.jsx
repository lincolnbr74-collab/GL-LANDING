import { useEffect, useRef, useState } from "react";
import { IMG_INFO } from "./imgInfo";

/**
 * Imagem da página: reserva o espaço (width/height), mostra uma prévia borrada na
 * hora e só então faz a foto entrar (fade), depois do `onload`. Nunca caixa preta.
 *
 * - `priority`: primeira foto da seção → loading="eager".
 * - `hero`: foto da primeira dobra → eager + fetchpriority="high".
 * A foto precisa estar em `imgInfo.js` para ter a prévia; sem entrada, vira <img> comum.
 */
export default function Img({ src, alt, priority = false, hero = false, className = "", style, loading: _ignorado, ...resto }) {
  const info = IMG_INFO[src];
  const ref = useRef(null);
  const [pronta, setPronta] = useState(false);
  // Foto já em cache pode ter carregado antes do React ligar o onLoad.
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth) setPronta(true); }, [src]);
  const extra = hero ? { fetchpriority: "high" } : {};
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      width={resto.width ?? info?.w}
      height={resto.height ?? info?.h}
      loading={priority || hero ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setPronta(true)}
      className={`${className} ${pronta ? "gl-img-pronta" : "gl-img-espera"}`.trim()}
      style={{
        ...(info ? { backgroundImage: `url(${info.lqip})`, backgroundSize: "cover", backgroundPosition: "center" } : null),
        ...style,
      }}
      {...extra}
    />
  );
}
