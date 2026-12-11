/**
 * ============================================================================
 * circuit_models.js — Modelo matemático de los experimentos de «Circuitos» (FEATURES.mathModels)
 *
 * Cada entrada recibe el espacio de circuitos (ws) y devuelve, como en js/models.js:
 *   variables, hipotesis, ecuaciones, solucion, valores
 *   curvas  [{ x, y, f(x), sweep }]: la solución del modelo para la gráfica de «Datos» con esos ejes
 *           (claves «nombre.magnitud» o «t»), con el resto de valores del circuito tal como están. sweep
 *           es el parámetro que se varía al comprobar la curva (tests/models_validation.mjs).
 * La guía muestra el modelo y la gráfica de «Datos» dibuja la curva discontinua. Se quita con
 * FEATURES.mathModels = false (y node build.js).
 * ============================================================================
 */
import { LED_VF, R_VOLTMETER_REAL, actualR, psuLimits } from "./circuit_solver.js";

/** Número con 4 cifras significativas */
function cmN(v, sig = 4) {
  if (typeof v !== "number" || !isFinite(v)) return "—";
  if (Math.abs(v) < 1e-12) return "0";
  return String(+v.toPrecision(sig));
}

const CM_IDEAL = "Cables sin resistencia; medidores ideales (amperímetro sin resistencia, voltímetro de resistencia infinita).";

export const CIRCUIT_MODELS = {
  ohm(ws) {
    const e = ws.byName("ε1"), R = ws.byName("R1");
    if (!e || !R) return null;
    const r = e.r || 0;
    const Rv = (x = R.R) => actualR({ ...R, R: x }, ws.real);
    const I = e.emf / (Rv() + r);
    return {
      variables: [["V", "voltaje en la resistencia"], ["I", "corriente"], ["R", "resistencia"], ["ε, r", "fem y resistencia interna de la pila"], ["P", "potencia disipada"]],
      hipotesis: ["Resistencia óhmica: R no depende de V ni de I.", CM_IDEAL],
      ecuaciones: ["V = I·R  (ley de Ohm)", "ε = I·(R + r)  (malla)"],
      solucion: ["I = ε / (R + r)", "V = ε·R / (R + r)", "P = I²·R"],
      valores: [`I = ${cmN(e.emf)} / (${cmN(Rv())} + ${cmN(r)}) = ${cmN(I)} A`, `V = ${cmN(I * Rv())} V,  P = ${cmN(I * I * Rv())} W`],
      curvas: [
        { x: "A1.I", y: "V1.V", f: (i) => i * Rv(), sweep: "ε1.emf" },
        { x: "ε1.emf", y: "A1.I", f: (v) => v / (Rv() + r), sweep: "ε1.emf" },
        { x: "ε1.emf", y: "V1.V", f: (v) => (v * Rv()) / (Rv() + r), sweep: "ε1.emf" }
      ]
    };
  },

  divisor_tension(ws) {
    const e = ws.byName("ε1"), R1 = ws.byName("R1"), R2 = ws.byName("R2");
    if (!e || !R1 || !R2) return null;
    const a = (x = R1.R) => actualR({ ...R1, R: x }, ws.real), b = (x = R2.R) => actualR({ ...R2, R: x }, ws.real);
    const r = e.r || 0;
    const I = e.emf / (a() + b() + r);
    return {
      variables: [["V₁, V₂", "voltajes en R₁ y R₂"], ["ε", "fem de la pila"], ["R₁, R₂", "resistencias en serie"], ["I", "corriente común"]],
      hipotesis: ["Resistencias óhmicas en serie: la misma corriente por las dos.", CM_IDEAL],
      ecuaciones: ["ε = I·(R₁ + R₂)", "V₁ = I·R₁,  V₂ = I·R₂"],
      solucion: ["V₂ = ε·R₂ / (R₁ + R₂)", "V₁ = ε·R₁ / (R₁ + R₂)", "V₁ + V₂ = ε"],
      valores: [`I = ${cmN(I)} A`, `V₁ = ${cmN(I * a())} V,  V₂ = ${cmN(I * b())} V`],
      curvas: [
        { x: "R2.R", y: "V2.V", f: (x) => (e.emf * b(x)) / (a() + b(x) + r), sweep: "R2.R" },
        { x: "R2.R", y: "V1.V", f: (x) => (e.emf * a()) / (a() + b(x) + r), sweep: "R2.R" }
      ]
    };
  },

  serie_paralelo(ws) {
    const e1 = ws.byName("ε1"), e2 = ws.byName("ε2"), L1 = ws.byName("L1"), L2 = ws.byName("L2"), L3 = ws.byName("L3"), L4 = ws.byName("L4");
    if (!e1 || !e2 || !L1 || !L2 || !L3 || !L4) return null;
    const r1 = e1.r || 0, r2 = e2.r || 0;
    const Is = (R1 = L1.R) => e1.emf / (R1 + L2.R + r1);
    const Rp = (L3.R * L4.R) / (L3.R + L4.R);
    const Vp = (e2.emf * Rp) / (Rp + r2);
    return {
      variables: [["R_eq", "resistencia equivalente"], ["I", "corriente de cada rama"], ["P", "potencia de cada bombilla (su brillo)"]],
      hipotesis: ["Bombillas con resistencia constante.", CM_IDEAL],
      ecuaciones: ["Serie: R_eq = R₁ + R₂", "Paralelo: 1/R_eq = 1/R₃ + 1/R₄", "P = I²·R = V²/R"],
      solucion: ["Serie: I = ε/(R₁ + R₂),  P₁ = ε²·R₁/(R₁ + R₂)²", "Paralelo: cada bombilla con V = ε,  P₃ = ε²/R₃"],
      valores: [`Serie: I = ${cmN(Is())} A,  P₁ = ${cmN(Is() ** 2 * L1.R)} W,  P₂ = ${cmN(Is() ** 2 * L2.R)} W`, `Paralelo: R_eq = ${cmN(Rp)} Ω,  P₃ = ${cmN((Vp * Vp) / L3.R)} W,  P₄ = ${cmN((Vp * Vp) / L4.R)} W`],
      curvas: [
        { x: "L1.R", y: "L1.P", f: (x) => Is(x) ** 2 * x, sweep: "L1.R" },
        { x: "L1.R", y: "L2.P", f: (x) => Is(x) ** 2 * L2.R, sweep: "L1.R" },
        { x: "L1.R", y: "L3.P", f: () => (Vp * Vp) / L3.R, sweep: "L1.R" }
      ]
    };
  },

  kirchhoff(ws) {
    const e1 = ws.byName("ε1"), e2 = ws.byName("ε2"), R1 = ws.byName("R1"), R2 = ws.byName("R2"), R3 = ws.byName("R3");
    if (!e1 || !e2 || !R1 || !R2 || !R3) return null;
    const ar = (el) => actualR(el, ws.real);
    const a = ar(R1) + (e1.r || 0) + ar(R3), b = ar(R3), d = ar(R2) + (e2.r || 0) + ar(R3);
    const det = a * d - b * b;
    const I1 = (E2) => (e1.emf * d - b * E2) / det, I2 = (E2) => (a * E2 - b * e1.emf) / det;
    return {
      variables: [["I₁, I₂, I₃", "corrientes de cada rama"], ["ε₁, ε₂", "fem de las pilas"], ["R₁, R₂, R₃", "resistencias"]],
      hipotesis: ["Resistencias óhmicas.", CM_IDEAL, "Se supone un sentido para cada corriente: si sale negativa, circula al revés."],
      ecuaciones: ["Nodo: I₃ = I₁ + I₂", "Malla 1: ε₁ = I₁·R₁ + I₃·R₃", "Malla 2: ε₂ = I₂·R₂ + I₃·R₃"],
      solucion: ["I₁ = (ε₁·(R₂ + R₃) − ε₂·R₃) / D", "I₂ = (ε₂·(R₁ + R₃) − ε₁·R₃) / D", "D = R₁R₂ + R₁R₃ + R₂R₃"],
      valores: [`D = ${cmN(det)} Ω²`, `I₁ = ${cmN(I1(e2.emf))} A,  I₂ = ${cmN(I2(e2.emf))} A,  I₃ = ${cmN(I1(e2.emf) + I2(e2.emf))} A`],
      curvas: [
        { x: "ε2.emf", y: "A1.I", f: I1, sweep: "ε2.emf" },
        { x: "ε2.emf", y: "A2.I", f: I2, sweep: "ε2.emf" },
        { x: "ε2.emf", y: "A3.I", f: (E2) => I1(E2) + I2(E2), sweep: "ε2.emf" }
      ]
    };
  },

  resistencia_interna(ws) {
    const e = ws.byName("ε1"), R = ws.byName("R1");
    if (!e || !R) return null;
    const r = e.r || 0;
    const Rv = (x = R.R) => actualR({ ...R, R: x }, ws.real);
    const I = e.emf / (Rv() + r);
    return {
      variables: [["V", "voltaje entre los bornes de la pila"], ["I", "corriente"], ["ε", "fem"], ["r", "resistencia interna"], ["R", "resistencia de carga"]],
      hipotesis: ["Pila real = fem ideal ε en serie con r constante.", CM_IDEAL],
      ecuaciones: ["V = ε − I·r", "V = I·R"],
      solucion: ["I = ε / (R + r)", "V = ε·R / (R + r)", "P_R = ε²·R / (R + r)²,  máxima con R = r: P_máx = ε²/(4r)"],
      valores: [`I = ${cmN(I)} A,  V = ${cmN(e.emf - I * r)} V`, `P_R = ${cmN(I * I * Rv())} W,  P_máx = ${r > 0 ? cmN((e.emf * e.emf) / (4 * r)) : "—"} W`],
      curvas: [
        { x: "A1.I", y: "V1.V", f: (i) => e.emf - i * r, sweep: "R1.R" },
        { x: "R1.R", y: "A1.I", f: (x) => e.emf / (Rv(x) + r), sweep: "R1.R" },
        { x: "R1.R", y: "V1.V", f: (x) => (e.emf * Rv(x)) / (Rv(x) + r), sweep: "R1.R" },
        { x: "R1.R", y: "R1.P", f: (x) => (e.emf * e.emf * Rv(x)) / (Rv(x) + r) ** 2, sweep: "R1.R" }
      ]
    };
  },

  diodo_led(ws) {
    const e = ws.byName("ε1"), R = ws.byName("R1"), L = ws.byName("LED1");
    if (!e || !R || !L) return null;
    const Vf = LED_VF[L.color] || LED_VF.red;
    const Rt = actualR(R, ws.real) + (e.r || 0);
    const I = (E) => Math.max(0, (E - Vf) / Rt);
    return {
      variables: [["I", "corriente por el LED"], ["V_f", "caída en directa del LED"], ["ε", "fem"], ["R", "resistencia limitadora"]],
      hipotesis: ["LED ideal: no conduce hasta V_f y luego mantiene V_f fija.", CM_IDEAL],
      ecuaciones: ["ε = I·R + V_LED", "V_LED = V_f si conduce;  I = 0 si ε < V_f"],
      solucion: ["I = (ε − V_f) / R  si ε > V_f;  si no, I = 0", "V_LED = V_f (conduce) o ε (no conduce)", "P_LED = V_f·I"],
      valores: [`V_f = ${cmN(Vf)} V,  R = ${cmN(Rt)} Ω`, `I = ${cmN(I(e.emf))} A,  P_LED = ${cmN(Vf * I(e.emf))} W`],
      curvas: [
        { x: "ε1.emf", y: "A1.I", f: I, sweep: "ε1.emf" },
        { x: "ε1.emf", y: "V1.V", f: (E) => (E > Vf ? Vf : E), sweep: "ε1.emf" },
        { x: "ε1.emf", y: "LED1.P", f: (E) => Vf * I(E), sweep: "ε1.emf" }
      ]
    };
  },

  carga_condensador(ws) {
    const e = ws.byName("ε1"), R = ws.byName("R1"), C = ws.byName("C1"), S = ws.byName("S1");
    if (!e || !R || !C || !S) return null;
    const Rt = actualR(R, ws.real) + (e.r || 0);
    const tau = Rt * C.C;
    const V0 = +C._v0 || 0;
    const closed = !!S.closed;
    const Vc = (t) => (closed ? e.emf + (V0 - e.emf) * Math.exp(-t / tau) : V0);
    const I = (t) => (closed ? ((e.emf - V0) / Rt) * Math.exp(-t / tau) : 0);
    return {
      variables: [["V_C(t)", "voltaje del condensador"], ["I(t)", "corriente"], ["Q = C·V_C", "carga eléctrica"], ["τ = R·C", "constante de tiempo"], ["V₀", "voltaje al cerrar el interruptor"]],
      hipotesis: ["Condensador ideal (sin pérdidas) y resistencia óhmica.", CM_IDEAL, "El tiempo t se cuenta desde el último cambio (cerrar S1)."],
      ecuaciones: ["ε = I·R + V_C", "I = C·dV_C/dt  ⇒  R·C·dV_C/dt + V_C = ε"],
      solucion: ["V_C(t) = ε + (V₀ − ε)·e^(−t/τ)", "I(t) = ((ε − V₀)/R)·e^(−t/τ)", "Q(t) = C·V_C(t);  tras 5τ queda cargado"],
      valores: [`τ = ${cmN(Rt)} Ω · ${cmN(C.C)} F = ${cmN(tau)} s`, closed ? `V_C(t) = ${cmN(e.emf)} + (${cmN(V0)} − ${cmN(e.emf)})·e^(−t/${cmN(tau)})  (V)` : `S1 abierto: V_C = ${cmN(V0)} V (se mantiene)`],
      curvas: [
        { x: "t", y: "C1.V", f: Vc },
        { x: "t", y: "V1.V", f: Vc },
        { x: "t", y: "A1.I", f: I },
        { x: "t", y: "C1.Q", f: (t) => C.C * Vc(t) }
      ]
    };
  },

  multimetro(ws) {
    const e = ws.byName("ε1"), R1 = ws.byName("R1"), R2 = ws.byName("R2");
    if (!e || !R1 || !R2) return null;
    const a = actualR(R1, ws.real), b = actualR(R2, ws.real);
    const I = e.emf / (a + b + (e.r || 0));
    return {
      variables: [["V₁, V₂", "voltajes en R₁ y R₂"], ["I", "corriente común"], ["ε", "fem"]],
      hipotesis: ["Resistencias óhmicas en serie.", "El voltímetro se pone en paralelo y el amperímetro en serie; ideales, no cambian el circuito."],
      ecuaciones: ["I = ε / (R₁ + R₂)", "V = I·R en cada resistencia"],
      solucion: ["V₂ = R₂·I  (recta que pasa por el origen)", "V₁ = R₁·I,  V₁ + V₂ = ε"],
      valores: [`I = ${cmN(I * 1000)} mA`, `V₁ = ${cmN(I * a)} V,  V₂ = ${cmN(I * b)} V`],
      curvas: [
        { x: "R2.I", y: "R2.V", f: (i) => i * b, sweep: "ε1.emf" },
        { x: "R2.I", y: "R1.V", f: (i) => i * a, sweep: "ε1.emf" }
      ]
    };
  },

  efecto_carga(ws) {
    const e = ws.byName("ε1"), R1 = ws.byName("R1"), R2 = ws.byName("R2");
    if (!e || !R1 || !R2) return null;
    const Rv = ws.real ? R_VOLTMETER_REAL : 1e9;
    const a = actualR(R1, ws.real);
    const b = (x = R2.R) => actualR({ ...R2, R: x }, ws.real);
    const loaded = (x) => { const p = (b(x) * Rv) / (b(x) + Rv); return (e.emf * p) / (a + p); };
    return {
      variables: [["V", "voltaje en R₂"], ["R_V", "resistencia del voltímetro"], ["R₂'", "R₂ en paralelo con el voltímetro"]],
      hipotesis: ["El voltímetro es una resistencia R_V en paralelo con lo que mide.", "Resistencias óhmicas; pila ideal."],
      ecuaciones: ["R₂' = R₂·R_V / (R₂ + R_V)", "V = ε·R₂' / (R₁ + R₂')"],
      solucion: ["Sin voltímetro: V = ε·R₂ / (R₁ + R₂)", "Con R_V ≫ R₂ el error es despreciable;  error ≈ R₁R₂ / ((R₁ + R₂)·R_V)"],
      valores: [`R_V = ${cmN(Rv)} Ω`, `V ideal = ${cmN((e.emf * b()) / (a + b()))} V,  V medido = ${cmN(loaded())} V`],
      curvas: [{ x: "R2.R", y: "V1.V", f: loaded, sweep: "R2.R" }]
    };
  },

  fuente_laboratorio(ws) {
    const F = ws.byName("F1"), R = ws.byName("R1");
    if (!F || !R) return null;
    const { Vset, Ilim } = psuLimits(F);
    const Rv = (x = R.R) => actualR({ ...R, R: x }, ws.real);
    const V = (x) => Math.min(Vset, Ilim * Rv(x));
    return {
      variables: [["V_set", "voltaje fijado"], ["I_lím", "límite de corriente"], ["R", "carga"], ["V, I", "salida de la fuente"]],
      hipotesis: ["Fuente ideal con dos modos: voltaje constante (CV) o corriente constante (CC).", "Resistencia óhmica; el fusible sano no tiene resistencia."],
      ecuaciones: ["CV: V = V_set,  I = V_set/R  (si V_set/R < I_lím)", "CC: I = I_lím,  V = I_lím·R"],
      solucion: ["V = mín(V_set, I_lím·R)", "I = mín(V_set/R, I_lím)", "Cambia de modo en R = V_set / I_lím"],
      valores: [`V_set = ${cmN(Vset)} V,  I_lím = ${cmN(Ilim)} A`, `R_cambio = ${cmN(Vset / Ilim)} Ω;  ahora ${V() >= Vset - 1e-9 ? "CV" : "CC"}: V = ${cmN(V())} V`],
      curvas: [
        { x: "R1.R", y: "V1.V", f: V, sweep: "R1.R" },
        { x: "R1.R", y: "A1.I", f: (x) => V(x) / Rv(x), sweep: "R1.R" }
      ]
    };
  },

  protoboard(ws) {
    const F = ws.byName("F1"), R = ws.byName("R1"), L = ws.byName("LED1");
    if (!F || !R || !L) return null;
    const { Vset, Ilim } = psuLimits(F);
    const Vf = LED_VF[L.color] || LED_VF.red;
    const Rv = (x = R.R) => actualR({ ...R, R: x }, ws.real);
    const I = (x) => (Vset > Vf ? Math.min(Ilim, (Vset - Vf) / Rv(x)) : 0);
    return {
      variables: [["I", "corriente por el LED"], ["V_f", "caída del LED"], ["R", "resistencia limitadora"], ["V", "voltaje de la fuente"]],
      hipotesis: ["La protoboard une por dentro los agujeros de cada lámina (sin resistencia).", "LED ideal con V_f fija; fuente con límite de corriente."],
      ecuaciones: ["V = I·R + V_f", "I ≤ I_lím"],
      solucion: ["I = (V − V_f) / R  (si no llega a I_lím)", "R mínima para I_máx: R = (V − V_f) / I_máx"],
      valores: [`V = ${cmN(Vset)} V,  V_f = ${cmN(Vf)} V`, `I = ${cmN(I() * 1000)} mA`],
      curvas: [
        { x: "R1.R", y: "LED1.I", f: I, sweep: "R1.R" },
        { x: "R1.R", y: "LED1.V", f: (x) => (I(x) > 0 ? Vf : 0), sweep: "R1.R" }
      ]
    };
  }
};

/** Modelo del experimento de circuitos cargado (null si no tiene) */
export function circuitModel(ws, id) {
  const fn = CIRCUIT_MODELS[id];
  if (!fn) return null;
  try {
    return fn(ws);
  } catch (err) {
    return null;
  }
}
