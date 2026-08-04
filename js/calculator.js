/* ==========================================================================
   CRISTO ALTRUISTA TRADING · Calculadora de posición
   --------------------------------------------------------------------------
   Definís cuánto estás dispuesto a arriesgar y la calculadora resuelve el
   tamaño de la posición, el objetivo y lo que representa en dinero.

   En futuros el stop se mide en PUNTOS del índice, y cada contrato traduce
   ese punto a un valor distinto. Un stop de 10 puntos cuesta $50 en MES y
   $500 en ES: por eso el contrato es el primer dato, no un detalle.

   Valores de contrato según especificaciones de CME Group.
   ========================================================================== */

const CONTRATOS = {
    MES: { nombre: 'Micro E-mini S&P 500',    punto: 5,    tickUSD: 1.25 },
    MNQ: { nombre: 'Micro E-mini Nasdaq-100', punto: 2,    tickUSD: 0.50 },
    M2K: { nombre: 'Micro E-mini Russell',    punto: 5,    tickUSD: 0.50 },
    MYM: { nombre: 'Micro E-mini Dow',        punto: 0.50, tickUSD: 0.50 },
    ES:  { nombre: 'E-mini S&P 500',          punto: 50,   tickUSD: 12.50 },
    NQ:  { nombre: 'E-mini Nasdaq-100',       punto: 20,   tickUSD: 5.00 },
    RTY: { nombre: 'E-mini Russell 2000',     punto: 50,   tickUSD: 5.00 },
    YM:  { nombre: 'E-mini Dow',              punto: 5,    tickUSD: 5.00 },
};

document.addEventListener('DOMContentLoaded', () => {
    const $ = (id) => document.getElementById(id);

    const selContrato = $('instrumento');
    const inpCapital  = $('capital-riesgo');
    const inpStop     = $('stop-puntos');
    const selRatio    = $('ratio-rr');
    const btn         = $('btn-calcular-riesgo');

    const outContratos = $('res-contratos');
    const outRiesgo    = $('res-riesgo-total');
    const outObjetivo  = $('res-objetivo');
    const outBeneficio = $('res-beneficio');
    const alerta       = $('calc-alerta');

    if (!selContrato || !btn) return;

    const usd = (n) => '$' + n.toLocaleString('en-US', {
        minimumFractionDigits: 2, maximumFractionDigits: 2 });

    function aviso(tipo, texto) {
        if (!alerta) return;
        alerta.hidden = false;
        alerta.className = 'calc-alerta ' + tipo;
        const icono = tipo === 'error' ? 'fa-circle-xmark'
                    : tipo === 'warn'  ? 'fa-triangle-exclamation'
                    : 'fa-circle-check';
        alerta.innerHTML = '<i class="fa-solid ' + icono + '"></i> ' + texto;
    }

    function calcular() {
        const spec    = CONTRATOS[selContrato.value];
        const capital = parseFloat(inpCapital.value) || 0;
        const stop    = parseFloat(inpStop.value) || 0;
        const ratio   = parseFloat(selRatio.value) || 2;

        if (!spec || capital <= 0 || stop <= 0) {
            aviso('warn', 'Completá el capital de riesgo y la distancia al stop.');
            return;
        }

        const costoPorContrato = stop * spec.punto;              // lo que cuesta el stop con 1 contrato
        const contratos        = Math.floor(capital / costoPorContrato);
        const riesgoReal       = contratos * costoPorContrato;   // lo que se arriesga de verdad
        const objetivoPuntos   = stop * ratio;
        const beneficio        = contratos * objetivoPuntos * spec.punto;

        outContratos.textContent = contratos;
        outRiesgo.textContent    = usd(riesgoReal);
        outObjetivo.textContent  = objetivoPuntos.toLocaleString('es', {
            maximumFractionDigits: 2 }) + ' puntos';
        outBeneficio.textContent = usd(beneficio);

        if (contratos < 1) {
            aviso('error',
                'Con ' + usd(capital) + ' no alcanza para operar ' + selContrato.value +
                ' con un stop de ' + stop + ' puntos: un solo contrato ya arriesga ' +
                usd(costoPorContrato) + '. Reducí la distancia al stop o elegí un contrato micro.');
        } else {
            const sobra = capital - riesgoReal;
            let texto = '<strong>' + contratos + ' ' +
                        (contratos === 1 ? 'contrato' : 'contratos') + ' de ' +
                        selContrato.value + '</strong> · arriesgás ' + usd(riesgoReal) +
                        ' para buscar ' + usd(beneficio) + '.';
            if (sobra >= costoPorContrato * 0.5) {
                texto += ' Quedan ' + usd(sobra) + ' sin usar: el tamaño se redondea hacia abajo ' +
                         'porque no existen fracciones de contrato.';
            }
            aviso('ok', texto);
        }
    }

    btn.addEventListener('click', calcular);
    [selContrato, inpCapital, inpStop, selRatio].forEach(
        (el) => el && el.addEventListener('input', calcular));
    selContrato.addEventListener('change', calcular);
    selRatio.addEventListener('change', calcular);

    calcular();
});
