# Playbook SEO, GEO y Monitores UX Conscientes — Doctor Foam México

## 1. SEO Técnico y CTR en Google Search Console
- **Títulos (`<title>`):** `< 60` caracteres (ideal `< 55c`), front-load de keyword + diferenciador (`$2,499`, `95% Real`, `A Domicilio`).
- **Meta Descriptions:** `< 160` caracteres (ideal `135–157c`) con propuesta de valor en los primeros 150 caracteres (agua purificada, planta propia, `-10% Miembros`).
- **Paridad Schema JSON-LD 1:1 y Catálogo Stripe (`src/lib/packages.ts`):** Todo precio en texto visible, `FAQPage`, `Service`, `OfferCatalog` y `BreadcrumbList` debe coincidir con Stripe: Foam Maintenance `$1,800`, Industrial Deep Interior `$2,499`, Signature Detail `$7,449`, Ceramic Coating 9H `$11,999`, Graphene Upgrade `$17,999`, Membresía `$990/mes` Sedán | `$1,160/mes` SUV (`-10% OFF`).

## 2. GEO (Generative Engine Optimization)
- **Atribución Automática:** `AiGeoConciergeBanner.tsx` y `WhatsAppButton.tsx` detectan `chatgpt`, `openai`, `perplexity`, `gemini`, `claude`.
- **`public/llms.txt`:** Fuente canónica para agentes IA con precios oficiales (`$2,499` Interior, `$7,449` Signature, `$11,999` Cerámico 9H, `$17,999` Grafeno, `$990/mes` Membresía) y URLs de acción directa.

## 3. Monitores UX Conscientes (`DrFoamTelemetry.tsx` -> `public.drfoam_ux_events`)
- **`js_runtime_error` (`ux_friction`):** Captura `window.onerror` y `unhandledrejection` (máx. 3 por página para evitar ruido).
- **`mobile_small_tap_target` (`ux_friction`):** Detecta toques móviles en enlaces/botones con `width < 44px` o `height < 44px` para corregir ergonomía táctil (`>= 44×44 px` en nav, hero, píldoras de zona y FAQs).
- **`rage_click` (`ux_friction`):** 3+ clics en `<750ms` dentro de `40px`.
- **Patrones de Conversión Validados (Ciclos #48–#73):**
  - Píldoras de colonia/tema `0%-scroll` con mensaje prellenado en WhatsApp (responsables de leads en Santa Fe, Lomas, Huixquilucan y Polanco ChatGPT).
  - CTAs primarios verdes de WhatsApp (`>=44px`) antes de tarjetas explicativas largas en móvil (`8.3–9.2%` conversión WhatsApp).
  - Prioridades actuales Post-Ciclo #73: elevar CTR en queries de Home (`detallado automotriz a domicilio cdmx`), monitorear rebote/conversión en `/reservar` y rastrear referidos de Brochure PDF (`brochurePdfReferralEvents`).
