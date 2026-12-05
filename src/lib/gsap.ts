"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Ponto único de registro do GSAP. Importe sempre daqui para garantir que os
 * plugins estejam registrados antes do primeiro uso.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, Observer, DrawSVGPlugin, useGSAP);

  /* "freada": arranca rápido, passa um fio do ponto e assenta — é a bike
     chegando no lugar e o garfo absorvendo. */
  CustomEase.create("brake", "M0,0 C0.14,0.62 0.24,1.04 0.52,1.025 0.74,1.012 0.86,1 1,1");
  /* saída longa e macia, a curva "Apple". */
  CustomEase.create("apple", "0.16,1,0.3,1");

  // Barra de endereço do celular aparecendo/sumindo não recalcula tudo.
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out" });

  // só em desenvolvimento: facilita inspecionar as animações pelo console
  if (process.env.NODE_ENV !== "production") {
    Object.assign(window, { gsap, ScrollTrigger });
  }
}

export { gsap, ScrollTrigger, SplitText, Flip, CustomEase, Observer, DrawSVGPlugin, useGSAP };
