# Cómo actualizar este sitio

Instrucciones para cualquier persona o asistente de IA que tenga que modificar
y volver a publicar la página de **Cristo Altruista Trading**.

---

## Dónde está todo

| | |
|---|---|
| **Carpeta de trabajo** | `C:\dev\cristo-altruista-trading` |
| **Repositorio** | `https://github.com/eduardo23carsales-debug/cristo-altruista-trading` |
| **Sitio publicado** | `https://eduardo23carsales-debug.github.io/cristo-altruista-trading/` |
| **Dueño** | Eduardo Ferrer — `eduardo23carsales@gmail.com` |

Es un sitio **estático**: HTML, CSS y JavaScript. No tiene servidor, ni base de
datos, ni proceso de compilación. Se edita un archivo y se sube.

---

## Los archivos

```
index.html            toda la página (una sola)
css/styles.css        todos los estilos
js/courses_data.js    catálogo de clases  ← acá se agregan cursos
js/calculator.js      calculadora de posición para futuros
js/app.js             navegación, filtros de categoría y reproductor
```

---

## Publicar un cambio

Tres comandos desde `C:\dev\cristo-altruista-trading`:

```bash
git add -A
git commit -m "describí acá qué cambiaste"
git push
```

El sitio se actualiza solo en **1 o 2 minutos**. No hay que tocar nada más.

Si el navegador sigue mostrando lo viejo, es la caché: recargar con `Ctrl+F5`.

---

## Tareas frecuentes

### Agregar una clase al catálogo

Editar `js/courses_data.js` y copiar la estructura de un elemento existente.
Las categorías válidas son exactamente estas (deben coincidir con los botones
del filtro en `index.html`):

```
analisis-tecnico · opciones · gestion-riesgo · psicotrading
```

### Cambiar el enlace del grupo de Telegram

Está en **tres lugares** de `index.html`. Reemplazar todas las apariciones de:

```
https://t.me/cristoaltruistatrading
```

> ⚠️ Ese enlace es **provisional**: se armó con el nombre de la comunidad para
> la maqueta. Hay que confirmar el usuario real antes de difundir la página.

### Hacer que los PDF se descarguen de verdad

En la sección `resources-section` de `index.html`, los tres botones usan
`onclick="alert(...)"` — son marcadores de posición y no descargan nada.

Para activarlos: crear una carpeta `pdf/`, poner los archivos ahí, y cambiar
cada botón por un enlace:

```html
<a href="pdf/guia-velas.pdf" download class="btn btn-sm btn-outline">
    <i class="fa-solid fa-download"></i> Descargar PDF
</a>
```

### Cambiar la velocidad de la cinta de cotizaciones

En `css/styles.css`, buscar `.ticker-track` y ajustar la duración:

```css
animation: ticker 42s linear infinite;   /* menos segundos = más rápido */
```

> Los precios de la cinta son **fijos, inventados**. Es ambientación, no una
> cotización real. Si alguna vez se conectan precios de verdad, hay que
> indicarlo en la página: mostrar números que parezcan cotizaciones en vivo sin
> serlo induce a error.

### Agregar videos

**No subir archivos de video al repositorio.** GitHub Pages tiene un límite
recomendado de 1 GB por sitio y 100 GB de tráfico al mes; unos pocos videos lo
agotan y la página se vuelve lenta.

Lo correcto: subirlos a YouTube (pueden ser "no listados", accesibles solo con
el enlace) o a Vimeo, e incrustarlos. El peso queda del lado de ellos.

---

## Reglas que hay que respetar

Estas no son preferencias de estilo: son decisiones tomadas con el dueño del
sitio y hacen a lo que la comunidad representa.

1. **Sin promesas de rentabilidad.** Nada de porcentajes de ganancia, "ingresos
   garantizados", "duplicá tu capital" ni similares. La página fue revisada
   expresamente para que no tenga ninguna, y debe seguir así.

2. **El aviso de riesgo no se toca ni se achica.** Está al pie, en tamaño
   legible y a propósito. Un aviso que no se puede leer no informa a nadie.

3. **La comunidad no cobra.** No agregar precios, membresías, botones de pago
   ni enlaces de venta. Si algún día eso cambia, hay que revisar todo el texto
   legal, no solo agregar un botón.

4. **El eje es futuros de índices (MES y NQ) y cuentas de fondeo.** ATAS es una
   herramienta que se menciona, no el centro. Las opciones son un recurso
   complementario. Ese orden refleja lo que la academia enseña de verdad.

5. **Respetar `prefers-reduced-motion`.** Si se agregan animaciones nuevas, hay
   que apagarlas dentro de ese bloque en `css/styles.css`. Hay personas a las
   que el movimiento continuo les provoca mareo o migraña.

6. **Tono profesional, sin tecnicismos innecesarios.** Ni coloquial ni
   pomposo. Los textos fueron revisados con ese criterio.

---

## Antes de subir cualquier cambio

Verificación mínima:

- [ ] Abrir `index.html` en el navegador y que se vea bien
- [ ] Achicar la ventana a ancho de celular y comprobar que no se rompa
- [ ] Si se tocó `calculator.js`, probar: MES con stop de 10 puntos y $250 de
      riesgo debe dar **5 contratos** (10 × $5 = $50 por contrato)
- [ ] Que no haya enlaces rotos ni marcadores de posición sin reemplazar

---

## Valores de los contratos (referencia)

Los usa la calculadora. Son especificaciones de CME Group; **no inventar
valores nuevos sin verificarlos**.

| Contrato | $ por punto | $ por tick |
|---|---|---|
| MES · Micro S&P 500 | 5 | 1.25 |
| MNQ · Micro Nasdaq | 2 | 0.50 |
| M2K · Micro Russell | 5 | 0.50 |
| MYM · Micro Dow | 0.50 | 0.50 |
| ES · E-mini S&P 500 | 50 | 12.50 |
| NQ · E-mini Nasdaq | 20 | 5.00 |
| RTY · E-mini Russell | 50 | 5.00 |
| YM · E-mini Dow | 5 | 5.00 |

---

## Si algo se rompe

El historial de Git guarda todas las versiones. Para volver a la anterior:

```bash
git log --oneline          # ver las versiones
git revert HEAD            # deshacer el último cambio
git push
```

Nunca se pierde nada.
