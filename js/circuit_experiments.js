/**
 * ============================================================================
 * circuit_experiments.js — Experimentos guiados del espacio «Circuitos»
 *
 * Cada experimento construye su circuito (elementos en coordenadas de cuadrícula) y tiene su guía:
 * objetivo, teoría, ecuaciones, pasos y la tabla teoría–medición en vivo (live), que lee las
 * mediciones de los amperímetros y voltímetros del propio circuito. Con condensadores, ws.simTime es
 * el tiempo desde el último cambio (en las pruebas no existe: régimen estacionario).
 * ============================================================================
 */

import { forwardVoltage } from "./circuit_solver.js";

const P = (x, y) => ({ x, y });

/** Elemento con nombre (R1, L1, ε1, A1…) */
function el(type, name, a, b, props = {}) {
  return { type, name, a: P(a[0], a[1]), b: P(b[0], b[1]), ...props };
}
const wire = (a, b) => el("wire", "", a, b);

const f = (v, unit, dec = 3) => (v === null || v === undefined || !isFinite(v) ? "—" : `${v.toFixed(dec)} ${unit}`);

export const CIRCUIT_EXPERIMENTS = [
  {
    id: "ohm",
    // Tabla de datos: columnas y ejes de la gráfica al cargar el experimento
    data: { cols: ["ε1.emf", "A1.I", "V1.V"], x: "A1.I", y: "V1.V" },
    title: "Ley de Ohm",
    icon: "Ω",
    build: () => [
      el("battery", "ε1", [0, 5], [0, 2], { emf: 6, r: 0 }),
      wire([0, 2], [0, 0]),
      el("ammeter", "A1", [0, 0], [3, 0]),
      wire([3, 0], [6, 0]),
      wire([6, 0], [6, 1]),
      el("resistor", "R1", [6, 1], [6, 4], { R: 20 }),
      wire([6, 4], [6, 5]),
      wire([6, 5], [0, 5]),
      wire([6, 1], [9, 1]),
      el("voltmeter", "V1", [9, 1], [9, 4]),
      wire([9, 4], [6, 4])
    ],
    guide: {
      objetivo: "Comprobar que en una resistencia la corriente es proporcional a la diferencia de potencial: V = I·R.",
      teoria: "La pila mantiene una diferencia de potencial ε entre sus bornes y empuja las cargas por el circuito. En un conductor óhmico la corriente que circula es proporcional a la diferencia de potencial aplicada; la constante es la resistencia R (en ohmios, Ω): V = I·R. El amperímetro se conecta en serie (lo atraviesa la misma corriente) y el voltímetro en paralelo (mide la diferencia de potencial entre dos puntos). Ambos son ideales: no alteran el circuito.",
      ecuaciones: ["V = I·R", "I = ε / (R + r)", "P = V·I = I²·R"],
      pasos: [
        "Lee la corriente en el amperímetro A1 y el voltaje en el voltímetro V1: comprueba que V1 / A1 = R.",
        "Selecciona la pila y cambia ε: la corriente cambia en la misma proporción (V/I sigue siendo R).",
        "Selecciona la resistencia y cámbiala: con el mismo ε, al doble de R le corresponde la mitad de I.",
        "Dale a la pila una resistencia interna r: el voltaje en R baja, porque parte de ε se pierde dentro de la pila."
      ],
      live(ws) {
        const e = ws.byName("ε1"), R = ws.byName("R1");
        const A = ws.reading("A1"), V = ws.reading("V1");
        if (!e || !R) return [];
        const Ith = e.emf / (R.R + (e.r || 0));
        return [
          { label: "Corriente I = ε/(R + r)", theo: f(Ith, "A"), meas: f(A && A.I, "A") },
          { label: "Voltaje en R: V = I·R", theo: f(Ith * R.R, "V"), meas: f(V && V.V, "V") },
          { label: "Resistencia R = V/I", theo: f(R.R, "Ω", 2), meas: A && V && Math.abs(A.I) > 1e-9 ? f(V.V / A.I, "Ω", 2) : "—" },
          { label: "Potencia en R: P = I²·R", theo: f(Ith * Ith * R.R, "W"), meas: f(ws.reading("R1") && ws.reading("R1").P, "W") }
        ];
      }
    }
  },
  {
    id: "divisor_tension",
    // Tabla de datos: columnas y ejes de la gráfica al cargar el experimento
    data: { cols: ["R2.R", "V1.V", "V2.V"], x: "R2.R", y: "V2.V" },
    title: "Divisor de tensión",
    icon: "÷",
    build: () => [
      el("battery", "ε1", [0, 6], [0, 1], { emf: 12, r: 0 }),
      wire([0, 1], [0, 0]),
      wire([0, 0], [4, 0]),
      el("resistor", "R1", [4, 0], [4, 3], { R: 10 }),
      el("resistor", "R2", [4, 3], [4, 6], { R: 20 }),
      wire([4, 6], [0, 6]),
      wire([4, 0], [7, 0]),
      el("voltmeter", "V1", [7, 0], [7, 3]),
      wire([4, 3], [7, 3]),
      el("voltmeter", "V2", [7, 3], [7, 6]),
      wire([7, 6], [4, 6])
    ],
    guide: {
      objetivo: "Obtener una fracción del voltaje de una pila con dos resistencias en serie y ver cómo cambia al conectarle una carga.",
      teoria: "Dos resistencias en serie llevan la misma corriente I = ε/(R₁ + R₂), así que el voltaje de la pila se reparte en proporción a cada resistencia: V₁ = ε·R₁/(R₁ + R₂) y V₂ = ε·R₂/(R₁ + R₂), con V₁ + V₂ = ε (ley de las mallas). Es la base de los potenciómetros y de los sensores resistivos. Si se conecta una carga en paralelo con R₂, la resistencia de esa parte baja y V₂ disminuye: es el «efecto de carga».",
      ecuaciones: ["I = ε/(R₁ + R₂)", "V₂ = ε·R₂/(R₁ + R₂)", "V₁ + V₂ = ε"],
      pasos: [
        "Comprueba que V1 + V2 = ε y que V2/V1 = R₂/R₁.",
        "Cambia R₂: V2 sube cuando R₂ crece, pero nunca supera ε.",
        "Con R₁ = R₂, V2 es justo la mitad de ε.",
        "Conecta una resistencia en paralelo con R₂ (entre los extremos de V2): V2 baja y deja de coincidir con la fórmula sin carga. Cuanto menor es la carga, más baja."
      ],
      live(ws) {
        const e = ws.byName("ε1"), R1 = ws.byName("R1"), R2 = ws.byName("R2");
        if (!e || !R1 || !R2) return [];
        const I = e.emf / (R1.R + R2.R + (e.r || 0));
        const V1 = ws.reading("V1"), V2 = ws.reading("V2"), r1 = ws.reading("R1");
        return [
          { label: "I = ε/(R₁ + R₂)", theo: f(I, "A"), meas: f(r1 && r1.I, "A") },
          { label: "V₁ = I·R₁ (V1)", theo: f(I * R1.R, "V"), meas: f(V1 && V1.V, "V") },
          { label: "V₂ = ε·R₂/(R₁ + R₂) (V2)", theo: f(I * R2.R, "V"), meas: f(V2 && V2.V, "V") },
          { label: "V₁ + V₂ = ε", theo: f(I * (R1.R + R2.R), "V"), meas: V1 && V2 ? f(V1.V + V2.V, "V") : "—" }
        ];
      }
    }
  },
  {
    id: "serie_paralelo",
    // Tabla de datos: columnas y ejes de la gráfica al cargar el experimento
    data: { cols: ["L1.R", "L1.P", "L2.P", "L3.P"], x: "L1.R", y: "L1.P" },
    title: "Bombillas en serie y en paralelo",
    icon: "⊶",
    build: () => [
      // Serie: pila, amperímetro y dos bombillas una tras otra
      el("battery", "ε1", [0, 5], [0, 2], { emf: 6, r: 0 }),
      wire([0, 2], [0, 0]),
      el("ammeter", "A1", [0, 0], [2, 0]),
      el("bulb", "L1", [2, 0], [4, 0], { R: 10, Pnom: 3.6 }),
      el("bulb", "L2", [4, 0], [6, 0], { R: 10, Pnom: 3.6 }),
      wire([6, 0], [6, 5]),
      wire([6, 5], [0, 5]),
      // Paralelo: pila, amperímetro y dos bombillas en ramas distintas
      el("battery", "ε2", [10, 5], [10, 2], { emf: 6, r: 0 }),
      wire([10, 2], [10, 0]),
      el("ammeter", "A2", [10, 0], [12, 0]),
      wire([12, 0], [14, 0]),
      wire([14, 0], [17, 0]),
      wire([14, 0], [14, 2]),
      el("bulb", "L3", [14, 2], [14, 4], { R: 10, Pnom: 3.6 }),
      wire([14, 4], [14, 5]),
      wire([17, 0], [17, 2]),
      el("bulb", "L4", [17, 2], [17, 4], { R: 10, Pnom: 3.6 }),
      wire([17, 4], [17, 5]),
      wire([17, 5], [14, 5]),
      wire([14, 5], [10, 5])
    ],
    guide: {
      objetivo: "Comparar dos bombillas iguales conectadas en serie y en paralelo a pilas iguales: corriente, resistencia equivalente y brillo.",
      teoria: "En serie la corriente es la misma en todos los elementos y las resistencias se suman: R_eq = R₁ + R₂. El voltaje de la pila se reparte entre las bombillas. En paralelo todas las ramas tienen el mismo voltaje (el de la pila) y las corrientes de las ramas se suman; la resistencia equivalente es menor que cualquiera de ellas: 1/R_eq = 1/R₁ + 1/R₂. El brillo depende de la potencia P = V·I = V²/R: en serie cada bombilla recibe la mitad del voltaje y da la cuarta parte de la potencia; en paralelo cada una brilla como si estuviera sola.",
      ecuaciones: ["Serie: R_eq = R₁ + R₂", "Paralelo: 1/R_eq = 1/R₁ + 1/R₂", "I = ε / R_eq", "P = V²/R"],
      pasos: [
        "Compara el brillo: las bombillas en paralelo (derecha) brillan más que las de serie (izquierda).",
        "Compara las corrientes de A1 y A2 y calcula R_eq = ε/I en cada circuito.",
        "Añade un interruptor en una de las ramas del paralelo y ábrelo: la otra bombilla sigue igual. En serie, abrir el circuito apaga las dos.",
        "Cambia la resistencia de una bombilla en serie: la más resistente brilla más (recibe más voltaje con la misma corriente)."
      ],
      live(ws) {
        const e1 = ws.byName("ε1"), e2 = ws.byName("ε2");
        const L = ["L1", "L2", "L3", "L4"].map((n) => ws.byName(n));
        if (!e1 || !e2 || L.some((x) => !x)) return [];
        const Rs = L[0].R + L[1].R, Rp = 1 / (1 / L[2].R + 1 / L[3].R);
        const A1 = ws.reading("A1"), A2 = ws.reading("A2");
        const Is = e1.emf / (Rs + (e1.r || 0)), Ip = e2.emf / (Rp + (e2.r || 0));
        const Pth = (I, R) => I * I * R;
        const Vp = Ip * Rp;
        return [
          { label: "Serie: R_eq = R₁ + R₂", theo: f(Rs, "Ω", 2), meas: A1 && Math.abs(A1.I) > 1e-9 ? f(e1.emf / A1.I - (e1.r || 0), "Ω", 2) : "—" },
          { label: "Serie: I = ε/R_eq (A1)", theo: f(Is, "A"), meas: f(A1 && A1.I, "A") },
          { label: "Serie: potencia de L1", theo: f(Pth(Is, L[0].R), "W"), meas: f(ws.reading("L1") && ws.reading("L1").P, "W") },
          { label: "Paralelo: 1/R_eq = 1/R₃ + 1/R₄", theo: f(Rp, "Ω", 2), meas: A2 && Math.abs(A2.I) > 1e-9 ? f(e2.emf / A2.I - (e2.r || 0), "Ω", 2) : "—" },
          { label: "Paralelo: I = ε/R_eq (A2)", theo: f(Ip, "A"), meas: f(A2 && A2.I, "A") },
          { label: "Paralelo: potencia de L3", theo: f((Vp * Vp) / L[2].R, "W"), meas: f(ws.reading("L3") && ws.reading("L3").P, "W") }
        ];
      }
    }
  },
  {
    id: "kirchhoff",
    // Tabla de datos: columnas y ejes de la gráfica al cargar el experimento
    data: { cols: ["ε2.emf", "A1.I", "A2.I", "A3.I"], x: "ε2.emf", y: "A2.I" },
    title: "Leyes de Kirchhoff",
    icon: "⋈",
    build: () => [
      // Rama izquierda: pila ε1 y amperímetro A1 (corriente hacia arriba)
      el("battery", "ε1", [0, 7], [0, 5], { emf: 12, r: 0 }),
      el("ammeter", "A1", [0, 5], [0, 2]),
      wire([0, 2], [0, 0]),
      wire([0, 0], [1, 0]),
      el("resistor", "R1", [1, 0], [4, 0], { R: 10 }),
      wire([4, 0], [5, 0]),
      // Rama central: amperímetro A3 y R3 (corriente hacia abajo)
      el("ammeter", "A3", [5, 0], [5, 3]),
      el("resistor", "R3", [5, 3], [5, 6], { R: 20 }),
      wire([5, 6], [5, 7]),
      wire([0, 7], [5, 7]),
      wire([5, 7], [10, 7]),
      // Rama derecha: pila ε2 y amperímetro A2 (corriente hacia arriba)
      el("battery", "ε2", [10, 7], [10, 5], { emf: 9, r: 0 }),
      el("ammeter", "A2", [10, 5], [10, 2]),
      wire([10, 2], [10, 0]),
      wire([10, 0], [9, 0]),
      el("resistor", "R2", [9, 0], [6, 0], { R: 10 }),
      wire([6, 0], [5, 0])
    ],
    guide: {
      objetivo: "Comprobar las dos leyes de Kirchhoff en un circuito de dos mallas con dos pilas.",
      teoria: "Ley de los nodos (conservación de la carga): en un nodo, la suma de las corrientes que entran es igual a la suma de las que salen; aquí, por el nodo superior entran I₁ e I₂ y sale I₃ = I₁ + I₂. Ley de las mallas (conservación de la energía): al recorrer cualquier camino cerrado, la suma de las fem es igual a la suma de las caídas de potencial I·R. Con dos mallas se obtienen dos ecuaciones: ε₁ = I₁·R₁ + I₃·R₃ y ε₂ = I₂·R₂ + I₃·R₃, que junto con la de los nodos dan las tres corrientes. Si una corriente sale negativa, circula en sentido contrario al supuesto.",
      ecuaciones: ["Nodos: I₃ = I₁ + I₂", "Malla 1: ε₁ = I₁·R₁ + I₃·R₃", "Malla 2: ε₂ = I₂·R₂ + I₃·R₃"],
      pasos: [
        "Comprueba la ley de los nodos con los amperímetros: A3 = A1 + A2.",
        "Calcula las caídas de potencial I·R de cada malla y compáralas con la fem de su pila.",
        "Baja ε₂ poco a poco: por debajo de ε₁·R₃/(R₁ + R₃) (8 V con los valores iniciales) I₂ se hace negativa: la corriente atraviesa ε₂ al revés y esa pila se «carga».",
        "Añade un voltímetro entre los nodos superior e inferior: mide I₃·R₃."
      ],
      live(ws) {
        const e1 = ws.byName("ε1"), e2 = ws.byName("ε2"), R1 = ws.byName("R1"), R2 = ws.byName("R2"), R3 = ws.byName("R3");
        if (!e1 || !e2 || !R1 || !R2 || !R3) return [];
        // Resolución por mallas (con resistencias internas): (R1+r1+R3)·I1 + R3·I2 = ε1 ; R3·I1 + (R2+r2+R3)·I2 = ε2
        const a = R1.R + (e1.r || 0) + R3.R, b = R3.R, d = R2.R + (e2.r || 0) + R3.R;
        const det = a * d - b * b;
        const I1 = (e1.emf * d - b * e2.emf) / det, I2 = (a * e2.emf - b * e1.emf) / det, I3 = I1 + I2;
        const m = (n) => ws.reading(n);
        const A1 = m("A1"), A2 = m("A2"), A3 = m("A3");
        const sumNode = A1 && A2 && A3 ? A1.I + A2.I - A3.I : null;
        return [
          { label: "I₁ (A1)", theo: f(I1, "A"), meas: f(A1 && A1.I, "A") },
          { label: "I₂ (A2)", theo: f(I2, "A"), meas: f(A2 && A2.I, "A") },
          { label: "I₃ = I₁ + I₂ (A3)", theo: f(I3, "A"), meas: f(A3 && A3.I, "A") },
          { label: "Nodo: I₁ + I₂ − I₃", theo: f(0, "A"), meas: f(sumNode, "A") },
          { label: "Malla 1: I₁·R₁ + I₃·R₃", theo: f(e1.emf - I1 * (e1.r || 0), "V"), meas: A1 && A3 ? f(A1.I * R1.R + A3.I * R3.R, "V") : "—" },
          { label: "Malla 2: I₂·R₂ + I₃·R₃", theo: f(e2.emf - I2 * (e2.r || 0), "V"), meas: A2 && A3 ? f(A2.I * R2.R + A3.I * R3.R, "V") : "—" }
        ];
      }
    }
  },
  {
    id: "resistencia_interna",
    // Tabla de datos: columnas y ejes de la gráfica al cargar el experimento
    data: { cols: ["R1.R", "A1.I", "V1.V", "R1.P"], x: "A1.I", y: "V1.V" },
    title: "Resistencia interna y potencia máxima",
    icon: "ε",
    build: () => [
      el("battery", "ε1", [2, 6], [2, 1], { emf: 12, r: 2 }),
      wire([2, 1], [2, 0]),
      el("ammeter", "A1", [2, 0], [5, 0]),
      wire([5, 0], [8, 0]),
      el("resistor", "R1", [8, 0], [8, 6], { R: 4 }),
      wire([8, 6], [2, 6]),
      wire([2, 0], [-1, 0]),
      el("voltmeter", "V1", [-1, 0], [-1, 6]),
      wire([-1, 6], [2, 6])
    ],
    guide: {
      objetivo: "Medir la resistencia interna de una pila con la recta V–I y encontrar la resistencia de carga que recibe la máxima potencia.",
      teoria: "Una pila real tiene una resistencia interna r: al entregar corriente pierde I·r dentro de ella, y el voltaje entre sus bornes es V = ε − I·r (una recta de pendiente −r que corta el eje V en ε). Con una carga R, la corriente es I = ε/(R + r) y la potencia que recibe la carga es P = ε²·R/(R + r)², que es máxima cuando R = r: P_máx = ε²/(4r). En ese caso la mitad de la energía se pierde dentro de la pila (rendimiento del 50 %).",
      ecuaciones: ["V = ε − I·r", "I = ε/(R + r)", "P = ε²·R/(R + r)²", "P_máx = ε²/(4r) con R = r"],
      pasos: [
        "Lee A1 y V1: el voltaje entre los bornes (V1) es menor que ε porque la pila pierde I·r.",
        "Cambia R entre 0,5 Ω y 20 Ω y anota V1 frente a A1: los puntos forman una recta de pendiente −r que corta el eje V en ε.",
        "Observa la potencia de R en «Mediciones»: es máxima cuando R = r (2 Ω) y vale ε²/(4r) = 18 W.",
        "Pon r = 0 en la pila (pila ideal): V1 vale ε sea cual sea la carga."
      ],
      live(ws) {
        const e = ws.byName("ε1"), R = ws.byName("R1");
        if (!e || !R) return [];
        const r = e.r || 0;
        const I = e.emf / (R.R + r);
        const A1 = ws.reading("A1"), V1 = ws.reading("V1"), pr = ws.reading("R1");
        return [
          { label: "I = ε/(R + r) (A1)", theo: f(I, "A"), meas: f(A1 && A1.I, "A") },
          { label: "V bornes = ε − I·r (V1)", theo: f(e.emf - I * r, "V"), meas: f(V1 && V1.V, "V") },
          { label: "P en R = I²·R", theo: f(I * I * R.R, "W"), meas: f(pr && pr.P, "W") },
          { label: "Rendimiento η = V/ε", theo: f((100 * R.R) / (R.R + r), "%", 1), meas: V1 ? f((100 * V1.V) / e.emf, "%", 1) : "—" },
          { label: "P máxima posible (R = r)", theo: r > 0 ? f((e.emf * e.emf) / (4 * r), "W") : "∞", meas: R.R === r ? "es esta" : `con R = ${r} Ω`, info: true }
        ];
      }
    }
  },
  {
    id: "diodo_led",
    data: { cols: ["ε1.emf", "A1.I", "V1.V", "LED1.P"], x: "ε1.emf", y: "A1.I" },
    title: "Diodo LED y su resistencia",
    icon: "▷",
    build: () => [
      el("battery", "ε1", [0, 5], [0, 1], { emf: 6, r: 0 }),
      wire([0, 1], [0, 0]),
      el("ammeter", "A1", [0, 0], [3, 0]),
      el("resistor", "R1", [3, 0], [6, 0], { R: 200 }),
      wire([6, 0], [8, 0]),
      el("led", "LED1", [8, 0], [8, 4], { color: "red" }),
      wire([8, 4], [8, 5]),
      wire([8, 5], [0, 5]),
      wire([8, 0], [11, 0]),
      el("voltmeter", "V1", [11, 0], [11, 4]),
      wire([11, 4], [8, 4])
    ],
    guide: {
      objetivo: "Ver que un diodo sólo conduce en un sentido, medir su caída en directa y calcular la resistencia que protege a un LED.",
      teoria: "Un diodo deja pasar la corriente del ánodo (triángulo) al cátodo (barra) cuando la tensión en directa alcanza su caída Vf; a partir de ahí su voltaje casi no cambia, y lo que sobra de la pila cae en la resistencia en serie: I = (ε − Vf)/R. En sentido inverso no conduce: toda la tensión de la pila queda en el diodo. Un LED es un diodo que emite luz; su Vf depende del color (rojo ≈ 1,8 V, verde ≈ 2,2 V, azul ≈ 3,0 V) y su corriente debe limitarse a unos 20 mA, por eso siempre lleva una resistencia en serie.",
      ecuaciones: ["I = (ε − Vf)/R  si ε > Vf", "I = 0  si ε < Vf o en inversa", "R ≥ (ε − Vf)/I_máx", "P_LED = Vf·I"],
      pasos: [
        "Lee V1: el LED conduce y su voltaje es Vf (1,8 V en rojo), casi independiente de la corriente.",
        "Baja ε por debajo de 1,8 V: la corriente se anula. Abre «Datos» y registra I frente a ε: la gráfica muestra el umbral.",
        "Elige el LED e invierte su polaridad: deja de conducir y V1 marca ε.",
        "Baja R a 20 Ω: la corriente pasa de 50 mA y el LED se fundiría (aviso ⚠). Calcula la R mínima para 20 mA."
      ],
      live(ws) {
        const e = ws.byName("ε1"), R = ws.byName("R1"), L = ws.byName("LED1");
        if (!e || !R || !L) return [];
        const Vf = forwardVoltage(L);
        const rl = ws.reading("LED1"), A1 = ws.reading("A1"), V1 = ws.reading("V1");
        const on = !!(rl && rl.on);
        const I = on ? (e.emf - Vf) / (R.R + (e.r || 0)) : 0;
        return [
          { label: "¿Conduce el LED?", theo: e.emf > Vf ? "sí, si está en directa" : "no (ε < Vf)", meas: on ? "sí" : "no", info: true },
          { label: "I = (ε − Vf)/R (A1)", theo: f(I, "A", 4), meas: f(A1 && A1.I, "A", 4) },
          { label: on ? "V del LED = Vf (V1)" : "V del LED = ε (V1)", theo: f(on ? Vf : e.emf - 0, "V"), meas: f(V1 && Math.abs(V1.V), "V") },
          { label: "P del LED = Vf·I", theo: f(Vf * I, "W", 4), meas: f(rl && rl.P, "W", 4) },
          { label: "R mínima para 20 mA", theo: f(Math.max(0, (e.emf - Vf) / 0.02), "Ω", 0), meas: `R = ${R.R} Ω`, info: true }
        ];
      }
    }
  },
  {
    id: "carga_condensador",
    data: { cols: ["t", "C1.V", "A1.I", "C1.Q"], x: "t", y: "C1.V" },
    title: "Carga de un condensador (RC)",
    icon: "⊣⊢",
    build: () => [
      el("battery", "ε1", [0, 5], [0, 1], { emf: 6, r: 0 }),
      wire([0, 1], [0, 0]),
      el("switch", "S1", [0, 0], [3, 0], { closed: false }),
      el("ammeter", "A1", [3, 0], [5, 0]),
      el("resistor", "R1", [5, 0], [8, 0], { R: 10 }),
      wire([8, 0], [8, 1]),
      el("capacitor", "C1", [8, 1], [8, 4], { C: 0.5 }),
      wire([8, 4], [8, 5]),
      wire([8, 5], [0, 5]),
      wire([8, 1], [11, 1]),
      el("voltmeter", "V1", [11, 1], [11, 4]),
      wire([11, 4], [8, 4])
    ],
    guide: {
      objetivo: "Observar la carga de un condensador a través de una resistencia y medir la constante de tiempo τ = R·C.",
      teoria: "Al cerrar el interruptor, la pila empuja carga hacia las placas del condensador. Al principio está descargado y la corriente es la máxima, ε/R; a medida que se carga, su voltaje se opone al de la pila y la corriente disminuye. El voltaje sube de forma exponencial: V_C(t) = ε·(1 − e^(−t/τ)), con τ = R·C. Tras un τ alcanza el 63 % de ε; tras 5τ está prácticamente cargado y ya no circula corriente: en corriente continua, un condensador cargado se comporta como un circuito abierto. Guarda una carga Q = C·V y una energía ½·C·V².",
      ecuaciones: ["τ = R·C", "V_C(t) = ε + (V₀ − ε)·e^(−t/τ)", "I(t) = ((ε − V₀)/R)·e^(−t/τ)", "Q = C·V_C"],
      pasos: [
        "Abre «Datos» y marca «Automático»: se registrará un punto cada 0,25 s.",
        "Toca S1 para cerrarlo: el condensador se carga. V_C sube rápido al principio y cada vez más despacio; la corriente cae.",
        "A los 5 s (τ = 10 Ω · 0,5 F) V_C vale el 63 % de ε (3,8 V). Compruébalo en la gráfica.",
        "Para repetir: abre S1, elige C1 y pulsa «Descargar». Cambia R o C y mide el nuevo τ."
      ],
      live(ws) {
        const e = ws.byName("ε1"), R = ws.byName("R1"), C = ws.byName("C1"), S = ws.byName("S1");
        if (!e || !R || !C || !S) return [];
        const Rt = R.R + (e.r || 0);
        const tau = Rt * C.C;
        const t = ws.simTime === undefined ? Infinity : ws.simTime;
        const V0 = +C._v0 || 0;
        const k = Math.exp(-t / tau);
        const A1 = ws.reading("A1"), V1 = ws.reading("V1"), rc = ws.reading("C1");
        const rows = [{ label: "τ = R·C", theo: f(tau, "s", 2), meas: `t = ${isFinite(t) ? t.toFixed(1) : "—"} s`, info: true }];
        if (!S.closed) {
          rows.push({ label: "S1 abierto", theo: "cierra S1 para empezar la carga", meas: "—", info: true });
          rows.push({ label: "V_C (V1)", theo: "se mantiene", meas: f(V1 && V1.V, "V"), info: true });
          rows.push({ label: "Q = C·V_C", theo: "se mantiene", meas: f(rc && rc.Q, "C"), info: true });
          return rows;
        }
        const Vc = e.emf + (V0 - e.emf) * k;
        rows.push({ label: "V_C(t) (V1)", theo: f(Vc, "V"), meas: f(V1 && V1.V, "V") });
        rows.push({ label: "I(t) (A1)", theo: f(((e.emf - V0) / Rt) * k, "A"), meas: f(A1 && A1.I, "A") });
        rows.push({ label: "Q = C·V_C", theo: f(C.C * Vc, "C"), meas: f(rc && rc.Q, "C") });
        return rows;
      }
    }
  }
];
