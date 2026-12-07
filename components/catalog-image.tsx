"use client";
import { useState } from "react";

export function CatalogImage({ src, alt, icon }: { src: string; alt: string; icon: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="catalog-image">{failed ? <div className="image-unavailable"><span aria-hidden="true">{icon}</span><p>تصویر در دسترس نیست</p></div> : <img src={src} alt={alt} width={960} height={540} decoding="async" onError={() => setFailed(true)} />}</div>;
}
