// cels.js
var common = Object.freeze({
  ink: "#301e1b",
  black: "#050305",
  glint: "#cbded8",
  detail: "#583627",
  pale: "#eaf2e1",
  mouth: "#a23c4e",
  tongue: "#bd6262"
});
var shinPaint = Object.freeze({
  ...common,
  skin: "#f1c6aa",
  red: "#e01f2e",
  shorts: "#d8e189",
  sock: "#e3ebdb",
  blush: "#bd6d59",
  lid: "#674336"
});
var misaePaint = Object.freeze({
  ...common,
  skin: "#e7dbc0",
  neck: "#cabba1",
  hair: "#613c2a",
  blouse: "#025d2d",
  skirt: "#d5f1b2",
  crease: "#8caa7f",
  towel: "#d5e9e4",
  towelBack: "#b4d1ca",
  stripe: "#689496",
  lightStripe: "#83aaa5",
  shadow: "#a6b5aa"
});
var wood = Object.freeze({ middle: "#b49f64", far: "#bca76e", rim: "#d1be85" });

// neighbours.js
var { ink, black, mouth, pale } = shinPaint;
var tau = Math.PI * 2;
var { sin, cos, PI } = Math;
var cache = /* @__PURE__ */ new Map();
function line(g2, d, fill, w = 1.35, c = ink) {
  let p2 = cache.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    if (cache.size < 300 && !/\d\.\d\d\d/.test(d)) cache.set(d, p2);
  }
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = c;
    g2.stroke(p2);
  }
}
function oval(g2, x, y, a, b, f, w = 0, t = 0, c = ink) {
  g2.beginPath();
  g2.ellipse(x, y, a, b, t, 0, tau);
  if (f) {
    g2.fillStyle = f;
    g2.fill();
  }
  if (w) {
    g2.strokeStyle = c;
    g2.lineWidth = w;
    g2.stroke();
  }
}
function stroke(g2, d, w, c = ink) {
  line(g2, d, null, w, c);
}
function tube(g2, d, w, f, b = 1.3) {
  stroke(g2, d, w + 2 * b);
  stroke(g2, d, w, f);
}
function hand(g2, x, y, color2, angle = 0, open2 = false) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(angle);
  if (open2) {
    line(g2, "M-4 -3 L-8 -7Q-10 -10 -8 -10L-3 -7L-3 -14Q-2 -17 0 -14L1 -8L3 -15Q5 -17 6 -15L5 -7L9 -12Q12 -13 11 -10L7 -4L11 -5Q14 -4 12 -2L5 3L2 6L-4 6Z", color2, 1.15);
  } else {
    line(g2, "M-4 -2 Q-3 -6 1 -6 Q6 -6 6 -1 L5 3 Q3 7 -3 5 Q-6 4 -5 1 Q-8 -1 -4 -2Z", color2, 1.2);
    stroke(g2, "M-5 -1 Q0 -4 0 -2 L-1 0", 0.9);
  }
  g2.restore();
}
function drop(g2, x, y, a = 1) {
  g2.save();
  g2.translate(x, y);
  g2.scale(a, a);
  line(g2, "M0 0Q-4 13 -4 17 C-5 24 4 24 4 18 Q4 13 0 0Z", "#d9f5ef", 0);
  g2.restore();
}
function blink(t, period) {
  return t % period < 0.095;
}
var tyre = "#3b4146";
var steel = "#96b2ae";
var enamel = "#447975";
var bamboo = "#c2af70";
var man = "#ddaf92";
var jacket = "#91bc90";
var slacks = "#414445";
var navy = "#1b2635";
function wheel(g2, x, t) {
  g2.save();
  g2.translate(x, 245);
  oval(g2, 0, 0, 51, 51, null, 8.6, 0, ink);
  oval(g2, 0, 0, 51, 51, null, 6.4, 0, tyre);
  oval(g2, 0, 0, 46.5, 46.5, null, 2, 0, steel);
  g2.rotate(t);
  g2.beginPath();
  for (let i = 0; i < 9; i++) {
    const X3 = 46 * cos(PI * i / 9), Y3 = 46 * sin(PI * i / 9);
    g2.moveTo(X3, Y3);
    g2.lineTo(-X3, -Y3);
  }
  g2.lineWidth = 1.15;
  g2.strokeStyle = "#475c65";
  g2.stroke();
  stroke(g2, "M43 0L46 0", 2);
  oval(g2, 0, 0, 5, 5, steel, 1.7);
  g2.restore();
}
function carrier(g2) {
  line(g2, "M-141 105 L-58 104 L-58 179 L-140 180Z", bamboo);
  line(g2, "M-140 108L-59 107L-59 133L-140 134Z", "#cabd82", 0);
  line(g2, "M-142 101L-56 100L-56 108L-142 109ZM-141 131L-56 130L-56 137L-141 138Z", "#d9d9a5");
  stroke(g2, "M-125 102L-124 178M-74 102L-73 178", 3.5);
  line(g2, "M-145 181L-42 180L-38 184L-145 185Z", steel);
  line(g2, "M-59 175Q-57 160 -46 141Q-44 136 -37 140L-30 145Q-23 152 -34 181L-48 182L-54 178Z", pale);
  stroke(g2, "M-53 168Q-49 153 -41 144M-41 179L-38 165", 1, "#61796f");
}
function cycle(g2, t, ride) {
  wheel(g2, -84, t);
  wheel(g2, 84, t);
  tube(g2, "M-144 236C-132 161 -31 168 -24 241 M24 234C34 171 131 164 145 227", 6, enamel);
  tube(g2, "M-84 245L-23 204L64 178M-84 245L-22 241L69 194M-29 171L-15 245M63 144Q70 226 84 245", 5.7, enamel);
  tube(g2, "M62 163L60 126L35 118", 4, steel);
  line(g2, "M-14 225L-85 235Q-100 239 -90 253L-15 262C11 262 9 225 -14 225Z", "#4c8685");
  oval(g2, -84, 245, 5, 5, steel, 1.4);
  oval(g2, -14, 243, 7.5, 7.5, "#739891", 1.3);
  tube(g2, "M-110 184 L-84 245", 3.2, steel);
  tube(g2, ride ? "M-84 245 L-129 257L-141 257" : "M-84 245 L-110 298L-120 298", 3, steel);
  line(g2, "M-49 176Q-49 169 -43 169L-15 174Q-7 174 -9 181L-41 184Q-49 185 -49 176Z", navy);
  stroke(g2, "M70 132L145 132L139 178L75 178Z M73 151L142 151 M71 136L143 136", 1.8, navy);
  stroke(g2, "M71 131L63 135M76 177L66 179M79 178L84 245L132 178", 1.5, navy);
  for (let i = 0; i < 8; i++) stroke(g2, "M" + (78 + 8 * i) + " 135L" + (81 + 7.5 * i) + " 178", 1.1, navy);
  stroke(g2, "M39 119L24 115", 7, navy);
  oval(g2, 63, 127, 5, 4, steel, 1.3);
  oval(g2, 84, 245, 4, 4, steel, 1);
  carrier(g2);
}
function pedal(g2, t, near, ride) {
  const a = t + (near ? 0 : PI), rx = -14 + 22 * cos(a), ry = 243 + 22 * sin(a);
  const footDown = !ride && near, x = footDown ? -35 : rx - 4, y = footDown ? 292 : ry - 7;
  const dx = x + 23, dy = y - 161, l = Math.max(0.01, Math.hypot(dx, dy));
  const projection = (l * l + 62 * 62 - 70 * 70) / (2 * l);
  const bend = Math.sqrt(Math.max(0, 62 * 62 - projection * projection));
  const kx = -23 + (dx * projection + dy * bend) / l, ky = 161 + (dy * projection - dx * bend) / l;
  tube(g2, `M-14 243L${rx} ${ry}`, 3.3, steel);
  stroke(g2, `M${rx - 9} ${ry + 2}h18`, 4.5, navy);
  g2.save();
  g2.translate(x, y);
  g2.rotate(footDown ? 0 : -0.15 * cos(a));
  line(g2, "M-11 -13L8 -12L7 -4Q23 -1 20 5L-10 7Z", navy);
  stroke(g2, "M-8 4L18 3", 1.4, steel);
  g2.restore();
  const c = near ? slacks : "#303034";
  line(g2, `M-41 145 Q-46 161 -35 173 L${kx - 11} ${ky + 6} L${x - 11} ${y - 8}L${x + 9} ${y - 5} L${kx + 10} ${ky + 12} Q${kx + 20} ${ky - 4} ${kx + 7} ${ky - 10}L-7 138Z`, c);
  stroke(g2, `M${kx - 11} ${ky + 6}l9 -3m-9 3l8 4`, 1.05);
}
function cap(g2, front) {
  const grey = "#7ca6a0", mint = "#a6cfc5";
  if (front) {
    line(g2, "M-21 23 L-18 4Q-1 -4 22 4L23 24Z", grey);
    line(g2, "M-8 20Q-10 5 1 1Q21 1 23 4L23 20Z", mint, 1);
    line(g2, "M-20 23Q-7 16 23 19Q35 20 47 28Q29 23 -2 25Z", grey);
  } else {
    line(g2, "M-17 27L-18 9Q-7 1 11 0Q16 0 21 18Z", grey);
    line(g2, "M4 20Q1 4 12 2Q16 1 21 17Z", mint, 1);
    line(g2, "M-7 23Q13 14 47 13Q40 15 21 21Z", grey, 1.1);
  }
}
function hawker(g2, t, o, playing) {
  g2.save();
  g2.translate(12, o.walk ? 2 : 4);
  if (o.react || !o.walk) {
    g2.rotate(o.talk ? 0.064 * sin(t * 8) : 0.04 * sin(t * 2));
    line(g2, "M-19 52Q-27 44 -22 39Q-26 34 -22 32Q-27 28 -18 19L1 13L0 44Z", "#221910");
    line(g2, "M-16 36Q-22 27 -25 43Q-25 51 -16 47L-13 63Q1 81 9 75Q21 63 24 17L-13 19Z", man);
    stroke(g2, "M-12 34Q-3 25 0 34M8 34Q16 24 19 32M5 42L7 54L2 49M-10 56L-5 46", 1.05);
    stroke(g2, "M-12 31Q-8 23 -2 26M8 29Q16 21 18 26", 1.35);
    if (o.react && !blink(t + 0.2, 3.2)) {
      oval(g2, -4, 39, 2.1, 2.8, black);
      oval(g2, 12, 39, 2, 2.7, black);
    } else stroke(g2, "M-9 38Q-5 37 -2 39M9 39Q12 37 16 38", 1.7);
    stroke(g2, "M-2 56l-1 4M1 56l0 3M4 55v3M7 56l1 3M10 56l2 3", 1);
    if (o.talk || o.react) oval(g2, 4, 64, 5, o.react ? 6 : 2.6 + 1.6 * sin(t * 22), mouth, 1.1);
    else stroke(g2, "M0 62Q3 65 8 62", 1);
    cap(g2, true);
  } else {
    line(g2, "M-17 26Q-22 34 -17 35Q-20 42 -14 43Q-16 48 -8 49L-8 56Q-2 58 6 42L5 17Z", "#221910");
    line(g2, "M1 49Q-10 57 -7 41Q-5 34 1 40L1 31L5 20L22 18L23 38Q31 49 25 47L24 46Q26 69 18 76L8 70Z", man);
    stroke(g2, "M11 64Q13 54 18 49 M13 33Q17 25 20 37 M13 29Q16 19 21 27M11 25L10 30M20 51L19 55M23 51L22 56M25 52L25 55", 1.1);
    if (!blink(t + 0.25, 2.6)) oval(g2, 21, 39, 1.3, 1.8, black);
    stroke(g2, "M16 38L20 39", 1);
    if (playing) oval(g2, 24, 59, 2, 1.6, mouth, 0.9);
    else stroke(g2, "M20 60L24 59", 1);
    cap(g2, false);
  }
  g2.restore();
}
function brass(g2, x, y, angle) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(angle);
  line(g2, "M0 -2Q37 0 55 -15L57 12Q37 2 0 2Z", "#c29d44", 1.15);
  oval(g2, 56, -2, 3.5, 14, "#947037", 1.25, -0.12);
  oval(g2, 56, -2, 2, 11, "#8b542b", 0, -0.12);
  stroke(g2, "M23 -1Q36 -2 51 -10", 1.7, "#f9e99c");
  line(g2, "M0 -3H6L6 3H0Z", "#ede4af", 1);
  oval(g2, 28, -6, 3, 3, null, 1.7, 0, "#82611b");
  g2.restore();
}
function vendor(g2, t, o) {
  const ride = o.walk, theta = ride ? 7.1 * t : 1.28;
  const playing = ride && (o.horn ?? t % 3.6 < 2.2) && !o.react;
  pedal(g2, theta, false, ride);
  cycle(g2, ride ? 10.2 * t : 0, ride);
  pedal(g2, theta, true, ride);
  const lift2 = ride ? 1.5 * sin(2 * theta) : 1.2 * sin(t * 2.1);
  tube(g2, "M6 90L17 126L33 117", 10.7, man);
  hand(g2, 34, 117, man, -0.2);
  g2.save();
  g2.translate(0, lift2);
  line(g2, "M-39 142Q-34 109 -21 86Q-11 67 4 66L19 69Q25 78 9 122L-9 155Q-20 147 -39 142Z", jacket);
  line(g2, "M-4 67L10 47L23 47L18 88L13 76Z", man);
  stroke(g2, "M-3 68L13 76L18 92L23 82M-30 134l14 -10", 1.15);
  hawker(g2, t, o, playing);
  const hX = playing ? 53 : ride ? 51 : 70, hY = playing ? 56 : ride ? 91 : o.talk ? 96 + 3 * sin(t * 9) : 105;
  const ex = playing ? 15 : ride ? 9 : 21, ey = playing ? 99 : ride ? 119 : 117;
  tube(g2, `M-9 90L${ex} ${ey}L${hX - 3} ${hY + 1}`, 11.2, man);
  line(g2, playing ? "M0 74 Q-13 63 -25 86L-5 104L9 87" : "M2 74 Q-18 64 -24 98L1 103L6 86", jacket);
  if (ride) {
    brass(g2, playing ? 36 : 35, playing ? 61 : 99, playing ? -0.35 : -0.4);
    hand(g2, hX, hY, man, 0.73);
  } else hand(g2, hX, hY, man, 1.26, true);
  g2.restore();
}
var school = "#27315a";
var sweater = "#72c9ba";
var skin = "#e8bb9c";
var tan = "#ba8965";
var hair = "#40141c";
var dress = "#4742b1";
function kidLegs(g2, t, o, girl) {
  for (const side of [1, -1]) {
    const phase = t * 9.2 + (side === 1 ? 0 : PI);
    const x = side * 23 + (o.walk ? 33 * sin(phase) : 0), lift2 = o.walk ? 18 * Math.max(0, cos(phase)) : 0;
    const y = 296 - lift2;
    const xx = side * 24, dx = (x + xx) * 0.5 + lift2 * 0.6;
    line(g2, `M${xx - 14} 235L${xx + 14} 235 L${dx + 10} ${y - 26} L${x + 6} ${y - 8}L${x - 7} ${y - 8}L${dx - 8} ${y - 22}Z`, girl ? tan : skin, 1.5);
    g2.save();
    g2.translate(x, y);
    g2.rotate(lift2 * -0.024);
    line(g2, "M-8 -18Q-1 -17 7 -18L7 -5L0 1L-6 -5Z", pale, 1.4);
    line(g2, "M-8 -9L0 -1L10 -6Q23 -12 21 -7L-4 4L-12 4Z", school, 1.3);
    g2.restore();
  }
}
function bag(g2, x, y, girl, a) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(a);
  line(g2, "M-28 18L26 16L29 18L28 61L-29 62Z", girl ? "#df3f8e" : "#4565b7", 1.65);
  stroke(g2, "M-11 22L-6 0L5 0L11 21 M26 17L24 59L28 61", 1.6);
  oval(g2, -11, 21, 2, 2, ink);
  oval(g2, 11, 21, 2, 2, ink);
  g2.restore();
}
function boyFace(g2, t, o) {
  g2.save();
  g2.translate(0, 146);
  g2.rotate(o.react ? -0.14 : 0.035 * sin(t * 2.8));
  g2.translate(0, -146);
  line(g2, "M-77 102Q-98 69 -116 48L-42 38L-9 0Q10 -8 57 60L91 38L78 65L109 47Q82 101 67 95L-64 136Z", school, 1.7);
  line(g2, "M-64 126Q-83 95 -88 125L-92 147Q-95 164 -85 160L-64 152Q-12 157 52 171C89 179 94 111 62 111L66 94Q21 80 -41 50Q-56 74 -64 126Z", skin, 1.65);
  stroke(g2, o.react ? "M-53 65Q-42 36 -25 68L-11 76M9 69Q34 23 48 62" : "M-49 82Q-23 27 0 76 M15 70Q29 24 53 62", 1.45);
  stroke(g2, "M-55 104Q-30 44 -9 94M11 95Q34 48 53 89", 1.3);
  if (blink(t + 0.8, 3.25) || !o.react && t % 5 > 4.4) {
    stroke(g2, "M-48 108Q-29 82 -9 107M13 101Q31 73 50 99", 2.4);
  } else {
    line(g2, "M-45 118C-45 90 -10 76 -6 108Q-6 122 -35 125Q-46 128 -45 118Z", black, 1.1);
    line(g2, "M9 107C17 82 39 73 44 101Q43 117 18 118Q7 118 9 107Z", black, 1);
  }
  stroke(g2, "M21 127L34 133", 1.4);
  if (o.react) {
    oval(g2, 44, 149, 31, 20, mouth, 1.6, 0.34);
    drop(g2, -66, 55, 1.36);
    stroke(g2, "M-4 61L-5 76M1 65L1 79M7 62L5 75", 1.3, "#b67867");
  } else if (o.talk || t % 5 > 4.4) {
    g2.save();
    g2.translate(50, 151);
    g2.scale(1, o.talk ? 0.75 + 0.31 * sin(t * 24) : 1);
    line(g2, "M-15 -5Q-10 -12 1 -2Q14 -16 17 -8Q17 7 6 10Q-7 12 -15 -5Z", mouth, 1.3);
    g2.restore();
  } else stroke(g2, "M37 148Q53 168 65 143", 1.85);
  stroke(g2, "M-53 128l-7 6M-46 129l-8 6M-40 130l-6 5M58 122l-7 6M64 122l-7 6", 1.6, "#d98778");
  g2.restore();
}
function girlFace(g2, t, o) {
  g2.save();
  g2.translate(0, 140);
  g2.rotate(o.react ? 0.065 : 0.018 * cos(t * 3));
  g2.translate(0, -140);
  line(g2, "M-80 40L89 53L88 165L-91 172Z", hair, 1.6);
  line(g2, "M-61 28L73 27L91 128Q90 169 61 167L-56 164Q-84 165 -82 136Z", tan, 1.7);
  line(g2, "M-76 174L-87 151L-85 174L-92 159L-91 180L-101 161L-101 174L-107 99L-93 17Q-90 1 -78 2 Q-15 15 65 0Q84 -4 86 18L98 102L89 174L83 160L80 174L75 161L71 174L69 161L64 174L61 160L56 170L72 118L59 135L71 91L67 39L56 59L55 39L45 57L42 38L33 56L30 38L21 55L18 37L10 55L5 36L-1 50L-7 36L-16 55L-21 35L-28 53L-35 34L-43 53L-49 36L-56 54L-63 38L-69 94L-63 135L-76 119L-66 171L-75 157Z", hair, 1.5);
  stroke(g2, "M-57 70Q-34 23 -14 62M7 63Q32 18 54 66 M-55 89Q-34 49 -10 90M11 91Q40 47 56 90", 1.4);
  if (blink(t + 0.1, 3.8)) stroke(g2, "M-53 104Q-36 115 -12 104M13 104Q34 117 56 103", 2.8);
  else {
    line(g2, "M-58 105C-52 73 -17 69 -14 101Q-10 119 -34 119Q-58 119 -58 105Z", black, 1);
    line(g2, "M8 106C14 76 46 73 52 106Q54 122 30 122Q9 122 8 106Z", black, 1);
  }
  if (o.react || o.talk) oval(g2, 28, 148, 7, o.react ? 8 : 7 + 4 * sin(23 * t), mouth, 1.3, -0.42);
  else stroke(g2, "M13 149Q21 167 35 144", 1.55);
  if (o.react) drop(g2, -87, 83, 1.5);
  g2.restore();
}
function pumpkin(g2, t, o) {
  g2.save();
  g2.translate(56, 178);
  g2.rotate(o.react ? -0.12 : 0.032 * sin(t * 2.8));
  line(g2, "M-9 -46L-14 -68L-4 -71L4 -65L1 -48Z", "#a3a15a");
  for (let k = -2; k <= 2; k++) {
    const c = k === 0 ? "#627e40" : k % 2 ? "#3e623a" : "#537543";
    oval(g2, k * 17, 0, 24 - Math.abs(k), 52 - Math.abs(k) * 4, c, 1.5, -k * 0.12);
    stroke(g2, `M${k * 17 - 7} -22l3 -8l4 1l2 11 M${k * 17 + 2} 14l6 -3l-2 13`, 4, "#a2ac59");
  }
  g2.restore();
  tube(g2, "M-60 194L-48 223L26 201", 10, skin);
  line(g2, "M-69 164L-75 206L-41 205L-41 181", sweater, 1.5);
  hand(g2, 29, 199, skin, 0.71, true);
  hand(g2, 105, 188, skin, -0.55, true);
}
function child(g2, t, o, girl) {
  const colour = girl ? dress : sweater, flesh2 = girl ? tan : skin;
  const step = o.walk ? sin(t * 9.2) : 0;
  kidLegs(g2, t, o, girl);
  g2.save();
  g2.translate(0, o.walk ? -4 * Math.abs(step) : 1.1 * sin(3 * t));
  const palm2 = 61 + step * 23;
  if (girl || !o.pumpkin) {
    tube(g2, `M47 176L55 206L${palm2} 230`, 10, flesh2);
    hand(g2, palm2, 230, flesh2, PI, o.react);
  }
  if (!girl) line(g2, "M-62 222L64 222L65 261Q18 258 4 265L-62 262Z", "#df9f55", 1.6);
  line(g2, girl ? "M-62 156L51 151L64 198L57 200L66 256L-67 256L-57 203L-71 203Z" : "M-53 130L59 142L65 194L58 193L64 233Q15 231 -61 235L-61 191L-70 194Z", colour, 1.55);
  line(g2, "M-19 150L4 181L23 163L37 182L50 155Z", pale, 1.35);
  if (!o.pumpkin) {
    const swing = -step * 19 + sin(t * 2) * 2, handX = -61 + swing;
    tube(g2, `M-58 186Q-57 207 ${handX} 232`, 10, flesh2);
    line(g2, "M-69 155L-73 198L-37 199L-37 177", colour, 1.55);
    bag(g2, handX, 233, girl, -0.035 - 0.18 * step + 0.025 * sin(t * 3));
    hand(g2, handX, 232, flesh2);
  }
  if (girl) girlFace(g2, t, o);
  else boyFace(g2, t, o);
  if (!girl && o.pumpkin) pumpkin(g2, t, o);
  g2.restore();
}
function adultFace(g2, t, o, aunt) {
  const flesh2 = aunt ? "#e7c1a5" : "#e9ceae", colour = aunt ? "#301a24" : "#643828";
  g2.save();
  g2.translate(5, 59);
  g2.rotate(o.react ? -0.08 : 0.035 * sin(t * 3.7));
  g2.translate(-5, -59);
  if (aunt) {
    line(g2, "M-23 48Q-46 34 -33 21Q-36 4 -15 8Q-10 -3 3 4Q18 -3 26 13Q35 15 31 31L18 43L-8 63Z", colour);
    line(g2, "M-6 44C-21 26 -27 54 -10 56Q11 77 27 56Q33 46 22 34L21 22Q4 21 -3 34Z", flesh2);
    stroke(g2, "M-13 45Q-17 42 -14 49 M1 33Q5 27 10 30 M15 29Q20 24 22 29M16 42L20 46L15 46", 1.1);
    if (blink(t + 0.3, 3.4)) stroke(g2, "M3 39q4 3 8 0M16 39q4 3 7 0", 1.4);
    else for (const x of [7, 19]) {
      oval(g2, x, 38, 4, 4.7, black);
      oval(g2, x + 1, 38, 1.6, 2, pale);
    }
    if (o.talk || o.react) oval(g2, 12, 55, 5, 4 + 2.7 * sin(t * 21), mouth, 1.2);
    else stroke(g2, "M4 51Q11 58 19 51", 1.2);
  } else {
    line(g2, "M-13 42Q-29 29 -23 15Q-31 10 -25 4C-21 -1 -13 -1 -12 7Q16 -6 24 26L18 42Z", colour);
    line(g2, "M-23 14Q-54 52 -37 94L-30 86L-33 97Q-11 91 -21 58Q-28 34 -23 14Z", colour);
    line(g2, "M-8 39Q-21 29 -18 47Q-17 53 -10 50L12 68Q18 69 21 50L28 47L20 41L18 22L6 32L9 19L-4 31L-5 24Z", flesh2);
    stroke(g2, "M-14 40L-12 46M-2 34Q4 29 8 34M13 32Q17 29 19 32", 1);
    if (blink(t + 0.9, 3.1)) stroke(g2, "M0 42Q6 45 9 40M13 40Q16 44 20 39", 1.3);
    else for (const x of [5, 17]) {
      oval(g2, x, 40, 3.6, 5, black);
      oval(g2, x + 0.8, 40, 1.6, 2, pale);
    }
    if (o.talk || o.react) oval(g2, 13, 55, 3, 4 + 1.7 * sin(t * 24), mouth, 1.2);
    else stroke(g2, "M6 52Q14 59 18 53", 1.2);
  }
  if (o.react) drop(g2, -20, 24, 0.6);
  g2.restore();
}
function women(g2, t, o, aunt) {
  if (aunt) t += 0.69;
  const flesh2 = aunt ? "#e7c1a5" : "#e9ceae", top2 = aunt ? "#f0e78c" : "#b2d67c", skirt2 = aunt ? "#d29bbd" : "#a8e3ca", shoe = aunt ? "#8c3035" : "#e8a046";
  for (const side of [1, -1]) {
    const a = t * 6.8 + (side === 1 ? PI : 0);
    const x = side * 12 + (o.walk ? 32 * sin(a) : 0), y = 296 - (o.walk ? 15 * Math.max(0, cos(a)) : 0);
    line(g2, `M${side * 13 - 10} 176H${side * 13 + 12}L${x + 3} ${y - 8}L${x + 4} ${y - 2}L${x - 4} ${y}Z`, flesh2);
    g2.save();
    g2.translate(x, y);
    g2.rotate((y - 296) * 0.021);
    line(g2, "M-5 -8Q0 -1 5 -4L16 0Q18 3 14 3L-6 3Z", shoe);
    g2.restore();
  }
  const swing = o.walk ? sin(6.8 * t) * 18 : 0;
  g2.save();
  g2.translate(0, o.walk ? -Math.abs(swing) * 0.2 : 1.4 * sin(2.2 * t));
  tube(g2, aunt ? "M21 91L37 139L24 164" : "M15 94L31 135L58 121", 10, flesh2);
  hand(g2, aunt ? 24 : 59, aunt ? 163 : 120, flesh2);
  line(g2, aunt ? "M-31 141L26 138Q43 159 41 215L-40 217Q-51 181 -31 141Z" : "M-19 136L23 130Q39 157 36 206L-32 210Q-32 160 -19 136Z", skirt2);
  stroke(g2, "M-18 151L-22 198M17 150L21 168", 0.9, "#765d71");
  line(g2, aunt ? "M-31 142L-30 106L-37 107L-35 78Q-32 70 -14 68L8 69Q29 71 33 87L36 101L29 104Q41 116 29 129L32 148Q-5 154 -35 148Z" : "M-24 142L-19 107L-32 106L-30 80Q-26 68 -9 68L6 67L24 72L33 96L24 101Q34 113 24 123L27 148L-27 150Z", top2);
  line(g2, "M-10 47L7 45L8 66L17 72L10 85L-15 69L-9 65Z", flesh2);
  stroke(g2, "M-6 143L-14 139M24 101L21 92", 1);
  adultFace(g2, t, o, aunt);
  if (aunt) {
    const x = -31 + swing;
    tube(g2, `M-27 97L-37 133L${x} 168`, 10, flesh2);
    g2.save();
    g2.translate(x, 164);
    g2.rotate(0.05 + sin(t * 2) * 0.05 - swing * 9e-3);
    line(g2, "M-21 27L19 26L22 62Q3 67 -20 62Z", "#bf5957");
    stroke(g2, "M-13 31Q1 -19 13 31", 2.1, "#753834");
    line(g2, "M-4 48Q-1 39 6 42L4 47L9 51L4 56L-3 55L-7 50Z", "#edd6a3", 0);
    g2.restore();
    hand(g2, x, 168, flesh2);
  } else {
    const p2 = sin(t * 3) * 2;
    g2.save();
    g2.translate(0, p2);
    line(g2, "M8 114Q13 140 34 142Q59 142 64 114Z", "#ee9141");
    oval(g2, 36, 114, 28, 6, "#ffd48b", 1.35);
    oval(g2, 46, 127, 6, 3, "#fbebc9", 0, -0.48);
    tube(g2, "M-21 99L-15 138L21 128", 10.4, flesh2);
    hand(g2, 19, 127, flesh2, 0.92);
    g2.restore();
  }
  line(g2, aunt ? "M-35 81L-41 111L-18 115L-12 94" : "M-30 83L-32 107L-10 106L-9 90", top2);
  g2.restore();
}
function dog(g2, t, o) {
  const fur2 = "#f8f6e7";
  g2.save();
  g2.translate(-112, 187);
  g2.rotate(0.52 * sin(t * (o.react ? 26 : 14)));
  line(g2, "M-2 15C-66 11 -77 -33 -52 -42C-32 -50 -46 -23 11 -18Z", fur2, 3.6);
  g2.restore();
  for (const s of [-1, 1]) for (const k of [-1, 1]) {
    const a = t * 13.4 + (s === k ? PI : 0);
    const x = s * 68 + k * 23 + (o.walk ? 32 * sin(a) : 0), y = 296 - (o.walk ? 26 * Math.max(0, cos(a)) : 0);
    line(g2, `M${s * 68 + k * 23 - 12} 202L${x - 14} ${y - 19}Q${x - 17} ${y} ${x} ${y}L${x + 21} ${y}Q${x + 30} ${y - 14} ${x + 12} ${y - 20}L${s * 68 + k * 23 + 10} 207Z`, k === 1 ? "#d0d2cb" : fur2, 3.4);
  }
  g2.save();
  g2.translate(0, o.walk ? -7 * Math.abs(sin(t * 13.4)) : 3 * sin(3 * t));
  line(g2, "M-105 239C-176 201 -124 136 -56 141L55 135L127 157Q143 215 71 241Q7 269 -105 239Z", fur2, 3.6);
  line(g2, "M27 153Q74 212 137 159L125 190Q60 230 21 166Z", "#42649d", 3.2);
  g2.translate(82, 126);
  g2.rotate(o.react ? -0.19 : 0.06 * sin(t * 3));
  line(g2, "M-20 -69C22 -142 116 -107 119 -52C179 -8 126 77 27 64Q-73 72 -88 17Q-106 -58 -20 -69Z", fur2, 3.7);
  g2.save();
  g2.translate(-49, -47);
  g2.rotate(0.12 * sin(t * 6));
  line(g2, "M7 0C-4 -28 -46 -32 -55 -9Q-95 22 -74 47Q-41 74 -21 26Q-5 13 0 3", fur2, 3.6);
  g2.restore();
  line(g2, "M82 -73C112 -82 145 -64 149 -34Q166 8 141 13Q118 23 117 -9Q104 -34 90 -42", fur2, 3.4);
  stroke(g2, "M0 -52Q8 -81 24 -62M62 -62Q77 -81 85 -61", 3.5);
  if (o.react || o.talk) oval(g2, 63, 22, 15, o.talk ? 14 + 6 * sin(t * 20) : 17, mouth, 3);
  else stroke(g2, "M45 18Q62 31 72 16", 3.4);
  if (blink(t + 0.5, 2.4)) stroke(g2, "M3 -31Q15 -19 25 -31M69 -32Q77 -23 87 -31", 3.5);
  else {
    oval(g2, 14, -29, 6, 11, black);
    oval(g2, 78, -31, 5, 10, black);
  }
  oval(g2, 57, 0, 22, 12, black, 0, -0.22);
  g2.restore();
}
function dateHead(g2, t, o, isMan, flesh2) {
  const colour = isMan ? "#452b33" : "#701825";
  g2.save();
  g2.translate(-3, 55);
  g2.rotate(o.react ? -0.18 : 0.024 * sin(t * 2.4));
  g2.translate(3, -55);
  if (isMan) {
    line(g2, "M-23 40Q-40 26 -36 19L-11 1Q-7 -1 6 7L25 10L33 36L18 37L-16 52Z", colour);
    line(g2, "M-9 45Q-17 51 -18 44Q-20 35 -11 34L-9 38L7 22L6 31L18 15L28 29L23 37L24 53L22 54L25 73L2 57L1 50", flesh2);
    stroke(g2, "M7 32Q15 28 18 31M15 34L13 36 M9 39Q14 39 21 38M21 62L23 63", 1.1);
    if (o.react) oval(g2, 16, 37, 2.3, 3.4, black);
  } else {
    line(g2, "M-14 52L-35 48L-31 11Q-30 5 -4 7Q2 -3 21 1L30 31Q34 47 33 52L18 49Z", colour);
    line(g2, "M-12 40Q-11 30 -6 34L-4 38L8 17L6 10L24 12Q17 19 22 27L14 39L24 51L20 52L23 65L-1 49Q-10 51 -12 40Z", flesh2);
    stroke(g2, "M3 26Q9 17 16 30M4 33Q11 24 14 35M3 32L14 36M17 56L20 55", 1.1);
    if (o.react) oval(g2, 11, 34, 3.2, 4.5, black);
    else stroke(g2, "M10 34L10 37", 2.5);
  }
  if (o.react || o.talk) oval(g2, 18, isMan ? 61 : 56, 3, o.react ? 4.1 : 2 + 1.5 * sin(21 * t), mouth, 1.1);
  else {
    oval(g2, 7, 44, 8, 3, "#e39484");
    stroke(g2, "M3 42l-2 4M8 42l-2 4M13 42l-2 4", 0.8, "#bd6c66");
  }
  if (o.react) drop(g2, -18, 19, 0.73);
  g2.restore();
}
function date(g2, t, o, isMan) {
  const flesh2 = isMan ? "#e6b799" : "#e6d3b4", base3 = isMan ? "#e2e9bb" : "#537ec2", lime = "#a2df65";
  if (isMan) t += 0.63;
  const seated = o.seated, lean = seated && !o.react ? 1 : 0;
  if (seated) {
    if (o.chair !== false) {
      tube(g2, "M-37 137L-36 198L-48 298M28 200L35 298", 4, pale);
      line(g2, "M-54 130Q-40 109 -26 128L-23 161Q-36 170 -49 160Z M-50 198L33 198Q39 200 36 206L-49 207Z", "#d4efe3");
    }
    if (o.table) {
      line(g2, "M135 162L148 162L150 286L179 289Q194 301 142 300Q82 300 104 289L133 285Z", "#83989e");
      line(g2, "M36 158Q138 145 246 158L246 167Q151 191 36 167Z", "#bac5a9");
      oval(g2, 141, 158, 106, 14, "#e9e7c8", 1.45);
      oval(g2, 141, 152, 15, 3, "#838780", 1.2);
      line(g2, "M129 121H153L148 147Q142 154 134 147Z", "#9c5946");
      line(g2, "M129 121H153L152 127H130Z", "#dca067");
      stroke(g2, "M134 125L119 100L112 100 M148 125L163 100L170 100", 2.3, "#443236");
      stroke(g2, "M132 129L134 138", 1.8, pale);
    }
    for (const offset of [11, -3]) {
      g2.save();
      g2.translate(offset, 0);
      line(g2, "M-18 159 Q19 161 76 176Q90 179 85 196L74 289L61 291L61 201L-5 199Q-27 198 -18 159Z", isMan ? base3 : flesh2);
      line(g2, "M62 286L74 286Q92 292 92 299L59 299Z", isMan ? "#65413d" : "#a43455");
      g2.restore();
    }
    line(g2, "M-23 150L21 151L20 167L41 169L39 202L-18 201Q-31 198 -23 150Z", base3);
    stroke(g2, "M15 187L19 168L25 180", 1);
  } else {
    for (const side of [1, -1]) {
      g2.save();
      g2.translate(side * 13, 0);
      line(g2, "M-13 176L13 171L8 289L-6 290Z", isMan ? base3 : flesh2);
      line(g2, "M-6 286L8 285Q25 294 24 299L-8 299Z", "#64433c");
      g2.restore();
    }
    line(g2, "M-24 141H22L31 206L-31 206Z", base3);
  }
  g2.save();
  g2.translate(0, 1.4 * sin(t * 1.8));
  g2.translate(0, 144);
  g2.rotate(lean * 0.24);
  g2.translate(0, -144);
  tube(g2, "M19 92L32 123L15 141", 11, flesh2);
  line(g2, "M-29 161 Q-34 100 -18 73 Q-4 58 18 72L31 103L22 105Q24 117 17 123L26 165 Q-14 174 -29 161Z", lime);
  line(g2, "M-11 45L5 42L13 68L5 79L-13 68Z", flesh2);
  dateHead(g2, t, o, isMan, flesh2);
  g2.restore();
  if (seated) {
    const x = lean ? 15 : -8, y = lean ? 162 : 151;
    line(g2, `M${x - 6} 105L${x + 9} 103L46 ${y - 5}L132 155L136 162L42 ${y + 10}Q39 ${y + 10} 36 ${y + 6}Z`, flesh2);
    hand(g2, 137, 158, flesh2, 1.2);
  } else {
    tube(g2, "M-16 101L-31 142L-22 169", 11, flesh2);
    hand(g2, -22, 169, flesh2);
  }
  g2.save();
  g2.translate(0, 1.4 * sin(t * 1.8));
  g2.translate(0, 144);
  g2.rotate(lean * 0.24);
  g2.translate(0, -144);
  line(g2, "M-7 71Q-14 69 -22 87L-29 112L11 116L5 91", lime);
  g2.restore();
}
function runner(g2, t, o) {
  const v = (o.variant || 0) % 3;
  const colour = ["#231921", "#663728", "#4a2620"][v], flesh2 = "#e9d3ac", gym = "#d5f4dd", stripe = "#6fb588";
  const a = o.walk ? t * 11.4 + v * 2.13 : 0;
  const move = o.walk ? 1 : 0, hop = move * 6 * sin(a) ** 2;
  function arm3(side) {
    const x = -10 + side * 9, y = 94 - hop;
    const swing = move * side * sin(a);
    const ex = x - 10 + swing * 29, ey = y + 40 - Math.abs(swing) * 5, wx = ex + 29 + 6 * cos(swing), wy = ey - 7 - swing * 28;
    tube(g2, `M${x} ${y}L${ex} ${ey}L${wx} ${wy}`, 10.5, flesh2);
    hand(g2, wx, wy, flesh2, 1.3);
  }
  for (const s of [1, -1]) {
    const theta = a + (s > 0 ? PI : 0), swing = move * sin(theta), lift2 = move * Math.max(0, cos(theta));
    const hx = 9 * s - 6, hy = 158 - hop;
    const kx = hx + swing * 40 + 14 + lift2 * 9, ky = hy + 60 - 23 * Math.max(0, swing);
    const x = hx + swing * 50 - lift2 * 67, y = 290 - lift2 * 44 - Math.abs(swing) * 12;
    line(g2, `M${hx - 11} ${hy}L${hx + 14} ${hy}L${kx + 8} ${ky}Q${kx + 9} ${ky + 4} ${kx + 6} ${ky + 7}L${x + 5} ${y}L${x - 5} ${y}L${kx - 9} ${ky + 3}Z`, flesh2);
    g2.save();
    g2.translate(x, y);
    g2.rotate(lift2 * 1.24 - swing * 0.32);
    line(g2, "M-6 -28L5 -28L5 2L-6 3Z", pale, 1.1);
    stroke(g2, "M-5 -24H4M-5 -21H4", 1.3, stripe);
    line(g2, "M-8 -2L5 -5L20 4 Q25 11 9 9L-11 9Z", "#a5c0b4", 1.2);
    stroke(g2, "M-9 6L17 7", 1.2, pale);
    g2.restore();
  }
  arm3(1);
  g2.save();
  g2.translate(0, -hop);
  line(g2, "M-27 143L13 140L21 170Q8 164 -4 177L-31 172Z", school);
  stroke(g2, "M-17 146L-21 173", 3, stripe);
  line(g2, "M-26 143Q-18 80 -8 72L10 67Q22 70 21 101Q27 111 16 118L16 148Z", gym);
  line(g2, "M-2 50L13 43L13 72L6 75L-4 70Z", flesh2);
  if (v === 2) line(g2, `M-11 25Q-29 5 -48 ${30 + 4 * sin(a)}Q-24 21 -23 44Z`, colour);
  line(g2, "M-3 57Q-27 60 -21 25Q-16 2 4 6Q21 -2 33 15Q46 15 44 21Q42 27 25 31L17 53Z", colour);
  line(g2, "M6 44Q-4 41 -3 54Q-2 61 9 56L31 72L31 53L35 51L29 35L27 21L18 27L17 24Z", flesh2);
  stroke(g2, "M18 32Q23 27 27 29M22 36L26 35 M30 62L27 62", 1.15);
  if (o.react || o.talk) oval(g2, 29, 63, 3, 4 + 1.8 * sin(20 * t), mouth, 1.15);
  if (v === 1) drop(g2, -9, 37, 0.64);
  g2.restore();
  arm3(-1);
  g2.save();
  g2.translate(-8, 84 - hop);
  g2.rotate(-sin(a) * 0.58 * move);
  line(g2, "M6 -7Q-12 -13 -19 13L-19 25L8 28L11 9", gym);
  stroke(g2, "M-17 21L8 24", 3, stripe);
  g2.restore();
}
var actors = {
  vendor,
  dog,
  runner,
  kazama: (g2, t, o) => child(g2, t, o, false),
  girl: (g2, t, o) => child(g2, t, o, true),
  aunt: (g2, t, o) => women(g2, t, o, true),
  lady: (g2, t, o) => women(g2, t, o, false),
  man: (g2, t, o) => date(g2, t, o, true),
  date: (g2, t, o) => date(g2, t, o, false)
};
function neighbour(g2, kind, x, y, h, t, opts = {}) {
  const draw3 = actors[kind];
  if (!draw3 || !(h > 0)) return;
  g2.save();
  g2.lineJoin = "round";
  g2.lineCap = "round";
  g2.translate(x, y);
  g2.scale((opts.face < 0 ? -1 : 1) * h / 300, h / 300);
  g2.translate(0, -300);
  draw3(g2, t, opts);
  g2.restore();
}

// basin.js
var fixed = /* @__PURE__ */ new Map();
function line2(g2, d, paint4 = null, size = 2.75, ink19 = shinPaint.ink) {
  let p2 = fixed.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    fixed.set(d, p2);
  }
  if (paint4) {
    g2.fillStyle = paint4;
    g2.fill(p2);
  }
  if (size) {
    g2.strokeStyle = ink19;
    g2.lineWidth = size;
    g2.stroke(p2);
  }
}
function position(g2, x, y, width) {
  g2.save();
  g2.translate(x, y);
  g2.scale(width / 200, width / 200);
  g2.lineJoin = "round";
  g2.lineCap = "round";
}
var turquoise = "#70c8bf";
var inside = "#2f8b88";
var glint = "#c1eee0";
var lip = "M-100 -23 C-100 -40 -51 -55 -1 -55 C55 -55 100 -41 100 -23 C100 -5 53 11 0 11 C-55 11 -100 -5 -100 -23Z";
var pool = "M-94 -23 C-94 -38 -45 -50 0 -50 C51 -50 94 -37 94 -23 C94 -8 49 5 0 5 C-53 5 -94 -8 -94 -23Z";
function profile(g2, slosh, danger, t) {
  line2(g2, "M-98 -29 Q-91 26 -48 42 C-23 52 21 53 49 43 Q90 28 99 -29Z", turquoise, 3);
  line2(g2, "M36 26 C25 15 40 4 47 10 C57 17 44 31 36 26Z M55 9 C39 -3 64 -24 74 -12 C84 -1 67 17 55 9Z", glint, 0);
  line2(g2, "M-97 -31 Q-25 -39 97 -32 L99 -28 Q10 -24 -97 -28Z", "#a0e5d5", 2.45);
  g2.save();
  if (slosh < 0) g2.scale(-1, 1);
  const strength = Math.abs(slosh);
  const k = 0.145 + strength * 1.06;
  g2.translate(0, -31);
  g2.scale(1, k);
  line2(g2, "M-80 0 Q-57 -7 -34 -4 Q-9 -7 1 -3 Q19 -2 27 -15 Q39 -44 57 -18 Q67 -20 69 -9 Q82 -4 87 0", "#a6eee0", 2.5, "#397b7a");
  line2(g2, "M24 -10 Q32 -33 43 -24 M60 -16 Q67 -18 67 -11", null, 3.8, "#effff6");
  const crest = Math.max(0, strength - 0.54 + danger * 0.08);
  if (crest > 0) {
    for (let i = 0; i < 2; i++) {
      const p2 = (t * 2.48 + i * 0.52) % 1;
      g2.save();
      g2.translate(50 + 46 * p2, -22 - (i ? 55 : 35) * Math.sin(p2 * Math.PI) + p2 * 19);
      g2.rotate(0.9 + 1.5 * p2);
      const m = Math.min(1, crest * 3.1, Math.sin(p2 * Math.PI) * 2);
      g2.scale(m, m);
      line2(g2, "M0 -11 C-4 -4 -13 8 -1 10 C10 11 6 0 0 -11Z", "#acf3e2", 2.4, "#357682");
      g2.restore();
    }
  }
  g2.restore();
}
function drawBasin(g2, x, y, w, options = {}) {
  const { full = false, t = 0 } = options;
  const slosh = Math.min(1, Math.max(-1, options.slosh || 0));
  const curd2 = Number.isFinite(options.curd) ? Math.min(1, Math.max(-1, options.curd)) : slosh;
  const danger = Math.min(1, Math.max(0, options.danger || 0));
  position(g2, x, y, w);
  if (full && options.profile) {
    profile(g2, slosh, danger, t);
    g2.restore();
    return;
  }
  line2(g2, "M-100 -23 C-99 10 -84 34 -50 47 C-22 58 27 56 51 47 Q99 29 100 -23Z", turquoise, 3);
  line2(g2, "M-99 -20 Q-95 28 -48 46 Q-22 55 6 54 C-49 48 -75 34 -77 -15Z", "#60bbb3", 0);
  line2(g2, "M64 12 Q73 9 74 18 Q74 25 65 30 Q53 34 53 25 Q54 16 64 12Z M34 35 C38 31 47 31 45 36 C43 41 29 42 34 35Z", glint, 0);
  line2(g2, lip, "#89d4c9", 2.8);
  line2(g2, pool, full ? inside : turquoise, 2, "#294c49");
  g2.save();
  g2.clip(fixed.get(pool));
  if (!full) {
    line2(g2, "M-54 14 Q-53 -5 -26 -10 Q9 -17 32 -8 Q55 -3 56 13", null, 2.1, "#387974");
  } else {
    const amp = Math.abs(slosh);
    g2.save();
    if (slosh < 0) g2.scale(-1, 1);
    g2.beginPath();
    g2.moveTo(-105, -12 + 23 * amp);
    g2.bezierCurveTo(-93, -31 + 32 * amp, -53, -39 + 16 * amp, -5, -39);
    g2.bezierCurveTo(45, -39 - 18 * amp, 94, -35 - 20 * amp, 105, -12 - 26 * amp);
    g2.lineTo(105, 9);
    g2.lineTo(-105, 9);
    g2.closePath();
    g2.fillStyle = "#93e0d1";
    g2.fill();
    g2.lineWidth = 2;
    g2.strokeStyle = "#419890";
    g2.stroke();
    g2.restore();
    g2.save();
    g2.translate(curd2 * 25, -17 - 5 * slosh * slosh);
    g2.rotate(-curd2 * 0.21);
    line2(g2, "M-51 -2 L-48 13 L-7 30 L52 11 L53 -3Z", "#c7e9cf", 2.25, "#558e88");
    line2(g2, "M-51 -2 L-48 13 L-7 30 L-7 14Z", "#b0dacc", 1.6, "#669f93");
    line2(g2, "M-51 -2 L6 -20 L53 -3 L-7 15Z", "#fffee1", 2.3, "#78a996");
    line2(g2, "M-37 -3 L3 -15 M-26 -2 L-24 -2 M-15 -5 L-14 -5", null, 2.4, "#e7edce");
    g2.restore();
    const wake = slosh - curd2;
    if (Math.abs(wake) > 0.04) {
      g2.save();
      g2.translate(curd2 * 25, -10);
      if (wake < 0) g2.scale(-1, 1);
      g2.globalAlpha *= Math.min(1, (Math.abs(wake) - 0.04) * 3.7);
      line2(g2, "M-52 -8 Q-63 -5 -55 2 M-63 -12 Q-72 -8 -68 -3", null, 3.1, "#effff6");
      g2.restore();
    }
    g2.save();
    g2.translate(0, -slosh * 9);
    line2(g2, "M40 -32 Q69 -29 77 -23 M61 -12 L77 -15", null, 3.1, "#d7fcf0");
    g2.translate(0, slosh * 21);
    line2(g2, "M-81 -16 Q-76 -11 -60 -10", null, 3.1, "#d7fcf0");
    if (amp > 0.4) {
      g2.translate(0, -slosh * 21);
      g2.globalAlpha *= Math.min(1, (amp - 0.4) * 5);
      line2(g2, "M-44 -4 Q-35 -10 -23 -7 L-6 -4 M78 -30 Q85 -28 86 -23", null, 2.5, "#f0fff0");
    }
    g2.restore();
  }
  g2.restore();
  if (full && danger > 0.55 && Math.abs(slosh) > 0.24) {
    g2.save();
    if (slosh < 0) g2.scale(-1, 1);
    const strength = Math.min(1, (danger - 0.55) * 4, (Math.abs(slosh) - 0.24) * 3.6);
    for (let i = 0; i < 2; i++) {
      const phase = (t * 2.3 + i * 0.49) % 1;
      g2.save();
      g2.translate(76 + (i ? 28 : 46) * phase, -33 - (i ? 27 : 40) * Math.sin(phase * Math.PI) + phase * 12);
      g2.rotate(0.65 + phase * 1.14);
      const k = (i ? 0.77 : 1) * strength * Math.min(1, Math.sin(phase * Math.PI) * 2);
      g2.scale(k, k);
      line2(g2, "M0 -11 C-3 -4 -13 8 -1 10 C11 11 7 0 0 -11Z", "#acf3e2", 2.6, "#357682");
      g2.restore();
    }
    g2.restore();
  }
  g2.restore();
}
function drawComic(g2, x, y, w) {
  position(g2, x, y, w);
  line2(g2, "M-100 -50 L-12 -43 L0 -39 L9 -44 L99 -52 L90 41 L8 54 L-7 54 L-94 43Z", "#f7a637");
  line2(g2, "M-97 -44 Q-51 -52 -4 -30 Q27 -54 95 -48 L87 39 L-4 51 L-91 39Z", "#fff4d3", 2.5);
  line2(g2, "M-100 -47 L-5 -32 L0 51 L-93 43Z", "#f0c561");
  line2(g2, "M-5 -32 L100 -46 L91 42 L0 51Z", "#4075b3");
  line2(g2, "M-6 -30 L3 -30 L7 49 L-2 51Z", "#ef6d4c", 2);
  line2(g2, "M-88 -31 L-19 -22 L-18 0 L-87 -7Z", "#fcf5d3", 1.8);
  line2(g2, "M-82 6 L-26 11 M-81 16 L-35 19 M-79 25 L-57 27", null, 4.2, "#ad533d");
  line2(g2, "M16 -16 L86 -25 M28 -6 L77 -12", null, 5.5, "#fff1a5");
  line2(g2, "M22 45 L31 37 L18 30 L35 28 L29 13 L47 18 L54 3 L60 17 L80 6 L75 25 L88 25 L75 41Z", "#f6c03a", 1.8);
  line2(g2, "M37 34 Q31 9 53 9 Q73 9 69 33 Q57 57 37 34Z", "#d8e1d7", 2.5);
  line2(g2, "M37 18 L45 25 L51 24 L59 23 L68 15 L69 30 L50 34 L36 30Z", "#a82827", 1.9);
  line2(g2, "M39 25 L47 28 M58 27 L65 21", null, 3, "#fff7bc");
  g2.restore();
}

// table.js
function brush(g2) {
  g2.lineCap = "round";
  g2.lineJoin = "round";
  const ink19 = "#2e221f";
  function path6(d, fill, stroke2 = ink19, w = 1.12) {
    const p2 = new Path2D(d);
    if (fill) {
      g2.fillStyle = fill;
      g2.fill(p2);
    }
    if (stroke2) {
      g2.strokeStyle = stroke2;
      g2.lineWidth = w;
      g2.stroke(p2);
    }
  }
  function line8(d, c = ink19, w = 0.86) {
    path6(d, null, c, w);
  }
  function oval18(x, y, a, b, color2, outline2 = false, w = 0.94, r = 0) {
    g2.beginPath();
    g2.ellipse(x, y, a, b, r, 0, Math.PI * 2);
    g2.fillStyle = color2;
    g2.fill();
    if (outline2) {
      g2.strokeStyle = ink19;
      g2.lineWidth = w;
      g2.stroke();
    }
  }
  return { path: path6, line: line8, oval: oval18 };
}
function cushion(g2) {
  const { path: path6, line: line8 } = brush(g2);
  path6("M247 414L269 386L356 381L352 418Q329 425 305 421L248 421Z", "#18392162", null);
  path6("M246 415Q250 407 252 398Q257 388 270 377Q282 379 295 377Q329 375 362 379Q360 389 358 397Q355 405 349 419Q320 418 303 420Q277 420 246 418Z", "#edb9c9");
  path6("M247 416 Q276 417 308 416L345 414L359 387Q356 405 348 418Q305 419 247 417Z", "#be839a", null);
  line8("M247 415Q271 417 305 416L347 415M349 418L341 411M359 381L353 390M271 378L277 383M247 415L259 409M300 395L308 399M307 394L300 399", "#744b5a", 0.75);
}
function blocks(g2) {
  const { path: path6 } = brush(g2);
  function cube(x, y, w, h, pal) {
    g2.save();
    g2.translate(x, y);
    path6("M0 0L-6 -4v-" + h + "l6 4Z", pal[1]);
    path6("M0 0H" + w + "v-" + h + "H0Z", pal[0]);
    path6("M0 -" + h + "l-6 -4h" + w + "l6 4Z", pal[2]);
    g2.restore();
  }
  path6("M610 413L634 392H692L710 414H686L676 403H641L634 414Z", "#2540264f", null);
  const blue2 = ["#4c80cb", "#365295", "#77b4dc"], green3 = ["#50b391", "#337662", "#aad996"];
  cube(637, 400, 14, 20, ["#f8df65", "#c08134", "#fff3a0"]);
  cube(669, 400, 14, 20, blue2);
  cube(635, 380, 50, 9, green3);
  path6("M639 370L659 353L678 370Z", "#d74247");
  path6("M639 370L633 366L653 349L659 353Z", "#aa2537");
  cube(619, 414, 15, 14, blue2);
  cube(687, 414, 16, 14, ["#e74b4c", "#b72c3b", "#fa9791"]);
}
function tabletop(g2) {
  const { path: path6, line: line8 } = brush(g2);
  const dark3 = "#2a130e";
  const top2 = wood.middle;
  const under = "#123e3292";
  path6("M213 496L406 362L608 362L548 504Z", under, null);
  path6("M224 494L410 385L602 376L542 499Z", "#2833183d", null);
  path6("M588 326L610 326L609 375L594 376L586 375Z", "#8b410d", dark3, 1.8);
  path6("M592 340L596 337L595 375L584 375Z", "#51220b", dark3, 1.3);
  path6("M534 446L604 328L604 351L544 474Z", "#75370c", dark3, 1.5);
  path6("M238 435L548 438L544 460L232 452Z", "#4a1d0c", dark3, 1.9);
  path6("M242 438L543 443L539 454L239 449Z", "#682d0d", null);
  path6("M216 432L238 432L237 496L215 495Z", "#652c0e", dark3, 1.9);
  path6("M237 496L246 487L247 451L238 451Z", "#371509", dark3, 1.6);
  path6("M530 438L554 438L553 505L529 504Z", "#5e280b", dark3, 1.9);
  path6("M553 504L559 495L560 435L554 441Z", "#843a10", dark3, 1.55);
  line8("M218 437L217 493 M532 444L531 502", "#863d15", 1.5);
  path6("M207 424L558 431L557 442L207 435Z", "#55200c", dark3, 1.9);
  path6("M557 432L615 325L615 332L557 442Z", "#974010", dark3, 1.65);
  line8("M209 428L555 435", "#a84c22", 2.2);
  line8("M558 434L613 330", "#c0a16b", 1.51);
  path6("M207 425L420 325L615 325L558 433Z", top2, dark3, 1.72);
  path6("M212 423L420 326H475L264 425Z", wood.far, null);
  path6("M211 424L421 325.5L614 325.5L570 333L454 329L332 376Z", "#d9bc811e", null);
  path6("M220 420L384 348L260 424L210 424Z", "#61433615", null);
  line8("M210 424L420 325.1L614 325.2", "#cfb37e", 1.1);
  line8("M212 423L557 431L613 327", "#e3cb90", 1.7);
  line8("M420 324.8L615 324.9L612 331", "#9e4a0e", 1.25);
}
function tea(g2) {
  const { path: path6, line: line8, oval: oval18 } = brush(g2);
  const ink19 = "#3c2b20";
  g2.save();
  g2.translate(491, 364);
  oval18(-5, 15, 15, 2.8, "#76340a81");
  path6("M-12 -13L-11 13Q-11 17 0 17Q12 17 12 13V-13Z", "#609442", ink19, 1.25);
  path6("M-11 -12L-6 -12L-6 15L-10 14Z", "#385b2e", null);
  path6("M10 -12L7 -12V13L10 13Z", "#c8de6e", null);
  path6("M-11 -10L11 -10L11 3L-11 4Z", "#ece493", null);
  line8("M-8 -5H7 M-7 -2H6 M-8 -8V-4 M4 -8V-4 M-3 -2L-9 2 M2 -2L7 2", "#477732", 1.4);
  path6("M-6 8L-3 4L-3 6Q0 5 3 6L4 4L6 10Q0 16 -6 10Z", "#fff3df", "#235b36", 0.9);
  oval18(-3, 9, 0.85, 1.1, ink19);
  oval18(2, 9, 0.85, 1.1, ink19);
  line8("M-11 13Q0 16 11 13", "#e9edcc", 1.9);
  oval18(0, -13, 12.1, 2.8, "#f5eed1", true, 1.27);
  oval18(0, -13, 9.3, 1.5, "#91a78d");
  oval18(3, -13, 2.5, 1, "#f6f2e1");
  g2.restore();
}
function bowl(g2) {
  const { path: path6, oval: oval18, line: line8 } = brush(g2);
  g2.save();
  g2.translate(-71, 32);
  oval18(480, 342, 21, 3.2, "#603e2c");
  oval18(483, 340, 14, 3, "#95b7b8", true);
  oval18(483, 331, 27, 7, "#b5d4c9", true);
  for (const [x, y] of [[479, 324], [497, 326], [469, 330], [488, 332]]) {
    oval18(x, y, 9.5, 9, "#f59218", true);
    oval18(x - 2, y - 6, 1.4, 0.8, "#758329");
  }
  path6("M456 331Q481 340 510 331Q507 342 484 342Q462 342 456 331Z", "#ebeeda");
  line8("M460 335Q483 342 506 335", "#599a99", 1.5);
  g2.restore();
}
function orange(g2) {
  g2.save();
  g2.translate(-71, 32);
  const { path: path6, oval: oval18 } = brush(g2);
  oval18(486, 315, 10.1, 9.5, "#f69216", true);
  path6("M478 320Q485 324 495 314Q495 323 486 324Q481 324 478 320Z", "#ce531f", null);
  path6("M485 306Q483 300 475 303Q479 307 485 306Z", "#69993f", "#372618", 0.87);
  oval18(481, 310, 2.1, 1, "#ffdc7a", false, 0, -0.43);
  g2.restore();
}
function remote(g2) {
  const { path: path6, oval: oval18 } = brush(g2);
  g2.save();
  g2.translate(332, 401);
  g2.transform(1.05, 0.044, -0.9, 0.6, 0, 0);
  path6("M-10 -18H7V18L4 20H-10Z", "#663c27", null);
  path6("M-7 -18L7 -18L7 18L5 20H-6L-7 18Z", "#292532");
  path6("M-7 -19Q-7 -21 -5 -21H5Q7 -21 7 -19V14Q7 16 5 16H-6L-7 15Z", "#434452");
  oval18(-3.4, -17, 1.9, 2, "#fa5f48");
  for (const x of [-3, 3]) {
    for (let y = -10; y <= 0; y += 5) oval18(x, y, 1.52, 1.7, "#e6e2d1");
    oval18(x, 8, 1.84, 4.1, "#23202b");
  }
  g2.restore();
}
function newspaper(g2) {
  const { path: path6, line: line8 } = brush(g2);
  g2.save();
  g2.translate(518, 389);
  g2.transform(1.02, 0.022, -0.41, 0.435, 0, 0);
  path6("M-41 -18L37 -21L41 24L-2 28L-42 24Z", "#613f30", null);
  path6("M-39 -19L0 -16L39 -22L40 23L1 26L-39 22Z", "#c4beb4");
  path6("M-39 -23L0 -19Q20 -24 39 -24L40 19Q20 19 1 23L-39 19Z", "#fffdf4");
  line8("M0 -18L1 22M-2 -18L-1 20M-35 -17L-5 -14M5 -14L35 -18M-35 15L-5 17", "#80786f", 1);
  path6("M-34 -12L-19 -11L-19 2L-34 1Z", "#aaa69a", "#81796a", 0.66);
  path6("M-33 0L-29 -7L-26 -3L-22 -8L-20 1Z", "#807b73", null);
  for (let j = 0; j < 3; j++) {
    line8("M-16 " + (-11 + j) + "m" + 4 * j + " 0v13M-34 " + (5 + 4 * j) + "l" + (j === 2 ? 18 : 28) + " 1", "#a09a90", 1.28);
  }
  for (let j = 0; j < 8; j++) line8("M" + (5 + j * 4) + " " + (-10 - j * 0.6) + "v" + (j === 5 ? 17 : 22) + "m0 3v3", "#9b9283", 1.05);
  path6("M9 -11L19 -12V13L9 14Z", "#736c62", null);
  for (let j = 0; j < 3; j++) line8("M12 " + (-7 + 7 * j) + "l5 -.6m-4 3l3 -.4", "#e5dcc9", 1.28);
  g2.restore();
}
function snack(g2) {
  const { path: path6, line: line8, oval: oval18 } = brush(g2);
  g2.save();
  g2.translate(155, 461);
  g2.rotate(-0.18);
  oval18(-2, 3, 19, 8, "#862f265e");
  path6("M-18 -12L14 -11L18 8L-14 8Z", "#f4dd63");
  path6("M-16 -11H13L16 5H-13Z", "#a04023");
  path6("M-18 -12L15 -11L15 -8L-17 -9Z", "#ffcd58");
  line8("M-12 5L14 6", "#823c26", 1.3);
  oval18(-1, -1, 8, 5, "#ffd593", true, 0.8);
  for (const [x, y] of [[-5, -2], [-3, 1], [0, -4], [3, 0]]) oval18(x, y, 1.2, 0.7, "#582f23");
  g2.restore();
}
var scale = 3;
var layers = {
  cushion: [90, 433, 128, 60, 2, (g2) => {
    g2.translate(-150, 64);
    cushion(g2);
  }],
  snack: [127, 436, 52, 47, 134, snack],
  blocks: [651, 405, 113, 77, 190, (g2) => {
    g2.translate(48, 63);
    blocks(g2);
  }],
  tea: [467, 344, 44, 43, 307, tea],
  paper: [462, 373, 111, 34, 355, newspaper],
  orange: [398, 330, 34, 32, 470, orange],
  remote: [299, 380, 68, 41, 508, remote],
  bowl: [377, 340, 70, 44, 580, bowl]
};
function accents(g2) {
  for (const [x, y, , , u, paint4] of Object.values(layers)) {
    g2.save();
    g2.translate(u - x, 2 - y);
    paint4(g2);
    g2.restore();
  }
}
var props;
var floor;
async function loadProps(decode2 = async (src) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}) {
  try {
    const [top2, ground2] = await Promise.all(["chabudai.png", "zabuton.png"].map(decode2));
    props = top2;
    floor = ground2;
  } catch {
  }
}
function atlas(x, y, w, h, render) {
  let image;
  if (typeof OffscreenCanvas === "function") image = new OffscreenCanvas(w * scale, h * scale);
  else if (typeof document !== "undefined") image = document.createElement("canvas");
  else return null;
  image.width = w * scale;
  image.height = h * scale;
  const c = image.getContext("2d");
  if (!c) return null;
  c.scale(scale, scale);
  c.translate(-x, -y);
  render(c);
  return image;
}
var makeProps = () => atlas(199, 316, 424, 196, tabletop);
var makeFloor = () => atlas(0, 0, 654, 82, accents);
function drawLayer(g2, cel6) {
  const [x, y, w, h, u, paint4] = cel6;
  floor ??= makeFloor();
  if (floor) g2.drawImage(floor, u * scale, 2 * scale, w * scale, h * scale, x, y, w, h);
  else {
    g2.save();
    paint4(g2);
    g2.restore();
  }
}
function drawRug(g2, t = 0, toys2 = false, { withoutSnack = false, tucked = false, lift: lift2 = 0, reveal = 0 } = {}) {
  if (toys2) {
    drawLayer(g2, layers.blocks);
    return;
  }
  if (tucked) {
    const { oval: oval18 } = brush(g2);
    oval18(161, 479, 44, 6, "#6b3a2c52");
    if (reveal > 0) placeProp(g2, "snack", 160 + 5 * reveal, 464 + 11 * reveal, 1.08);
  }
  if (lift2 > 0) {
    g2.save();
    g2.translate(97, 443);
    g2.transform(1, -0.087 * lift2, 0, 1 - 0.15 * lift2, 0, 0);
    g2.translate(-97, -443);
    drawLayer(g2, layers.cushion);
    g2.restore();
  } else drawLayer(g2, layers.cushion);
  if (!withoutSnack) drawLayer(g2, layers.snack);
}
function drawTable(g2, t = 0, { extras: extras2 = false, tvOn = false, withoutPaper = false, withoutTea = false, withoutOrange = false, withoutRemote = false } = {}) {
  props ??= makeProps();
  if (props) g2.drawImage(props, 199, 316, 424, 196);
  else {
    g2.save();
    tabletop(g2);
    g2.restore();
  }
  if (!withoutPaper) drawLayer(g2, layers.paper);
  if (!withoutTea) drawLayer(g2, layers.tea);
  if (!extras2) return;
  g2.save();
  if (typeof extras2 === "number") g2.globalAlpha *= extras2;
  drawLayer(g2, layers.bowl);
  if (!withoutOrange) drawLayer(g2, layers.orange);
  if (!withoutRemote) {
    drawLayer(g2, layers.remote);
    if (tvOn) {
      g2.save();
      g2.fillStyle = "#fff49e";
      g2.beginPath();
      g2.arc(344, 390.65, 1.06, 0, Math.PI * 2);
      g2.fill();
      g2.restore();
    }
  }
  g2.restore();
}
function placeProp(g2, name, x, y, k, skew = 0, rise2 = 1) {
  const offsets = { snack: [155, 461], tea: [491, 380], paper: [518, 389], bowl: [411, 372], orange: [411, 372], remote: [332, 401] };
  g2.save();
  g2.transform(k, 0, skew, k * rise2, x, y);
  const [cx, cy] = offsets[name];
  g2.translate(-cx, -cy);
  drawLayer(g2, layers[name]);
  g2.restore();
}

// propsC.js
var ink2 = "#3d2921";
var paths = /* @__PURE__ */ new Map();
function brush2(g2, scale2 = 1) {
  g2.lineJoin = "round";
  g2.lineCap = "round";
  function paint4(p2, colour, weight, pen2) {
    if (colour) {
      g2.fillStyle = colour;
      g2.fill(p2);
    }
    if (weight) {
      g2.lineWidth = weight * scale2;
      g2.strokeStyle = pen2;
      g2.stroke(p2);
    }
  }
  function cel6(d, c, w = 2.2, pen2 = ink2) {
    let p2 = paths.get(d);
    if (!p2) {
      p2 = new Path2D(d);
      if (paths.size < 256) paths.set(d, p2);
    }
    paint4(p2, c, w, pen2);
  }
  function oval18(x, y, a, b, col2, w = 0, r = 0, pen2 = ink2) {
    g2.beginPath();
    g2.ellipse(x, y, a, b, r, 0, Math.PI * 2);
    if (col2) {
      g2.fillStyle = col2;
      g2.fill();
    }
    if (w) {
      g2.lineWidth = w * scale2;
      g2.strokeStyle = pen2;
      g2.stroke();
    }
  }
  return { cel: cel6, oval: oval18, line: (d, c = ink2, w = 1.55) => cel6(d, null, w, c) };
}
function crate(g2, { cel: cel6, oval: oval18, line: line8 }) {
  cel6("M-49 -43L-35 -58L49 -54L40 -39Z", "#ad5623");
  cel6("M-43 -44L-34 -54L42 -51L35 -43Z", "#653728", 1.4);
  for (let i = 0; i < 3; i++) {
    g2.save();
    g2.translate(-28 + i * 20, -44);
    g2.rotate(-0.36 + i * 0.32);
    cel6("M0 -4Q-20 -14 -12 -24Q-10 -26 -6 -23Q-6 -37 1 -33Q6 -31 6 -23Q13 -30 14 -23Q16 -14 0 -4Z", i === 1 ? "#75ac40" : "#44995c", 1.9);
    line8("M0 -7L1 -27 M1 -13L9 -20M0 -15L-8 -21", "#275634", 1.3);
    cel6("M-6 -12Q-1 -15 5 -13Q12 -7 3 8L-1 15Q-14 -2 -6 -12Z", "#ff922e", 1.8);
    line8("M-5 -6H-1 M2 -3H5", "#a54026", 1);
    g2.restore();
  }
  for (const [x, y] of [[31, -49], [15, -42], [33, -38], [-23, -36], [-4, -37]]) {
    oval18(x, y, 10, 10, "#e64532", 1.7);
    oval18(x - 4, y - 4, 2.5, 1.6, "#ffcec0", 0, -0.5);
    g2.save();
    g2.translate(x, y);
    cel6("M-6 -10L0 -10L1 -14L3 -10L7 -9L3 -8L1 -5L-1 -8Z", "#4a8729", 1.15);
    g2.restore();
  }
  cel6("M35 -32L47 -45L46 -12L34 -1Z", "#c46728");
  cel6("M-47 -34L35 -32L34 -1L-46 -4Z", "#e58932");
  line8("M-42 -33V-7M-33 -31V-8M-24 -31V-7M15 -30V-6M25 -31V-5M31 -30V-5 M40 -29V-9", "#ae5227", 1.65);
  cel6("M-16 -26L9 -25L8 -18L-16 -19Z", "#723b22", 1.4);
  cel6("M-49 -42L36 -39L49 -54L49 -45L36 -31L-49 -34Z", "#ffae3d");
  line8("M-46 -40L34 -37M36 -37V-32", "#ffe292", 1.9);
  line8("M-44 -7L32 -4", "#f5aa38");
}
function cone(g2, { cel: cel6, line: line8, oval: oval18 }) {
  cel6("M-49 -19L-31 -34L36 -32L49 -17L48 -5L-48 -1Z", "#323342", 2.6);
  cel6("M-49 -19L-33 -34L36 -32L49 -17L36 -12L-42 -9Z", "#4f4c5c", 2.2);
  cel6("M-34 -24L-6 -131Q-5 -136 0 -136Q6 -136 7 -131L33 -24C33 -12 -34 -12 -34 -24Z", "#ed452d", 2.9);
  cel6("M0 -134Q5 -135 6 -130L32 -25Q34 -20 15 -18L4 -114Z", "#b32c2a", 0);
  cel6("M-17 -89Q0 -84 17 -89L22 -68Q0 -62 -22 -68Z", "#fff7dd", 1.8);
  cel6("M10 -87L16 -88L21 -69L12 -67Z", "#d6d8d5", 0);
  cel6("M-25 -55Q0 -49 25 -55L30 -36Q2 -29 -30 -36Z", "#fff7dd", 1.8);
  cel6("M14 -52L24 -54L29 -37L16 -35Z", "#d6d8d5", 0);
  line8("M-5 -119L-11 -95 M-18 -61L-17 -63", "#ffb470", 3.5);
  oval18(0, -132, 5, 2, "#903124", 1.2);
}
function pot(g2, { cel: cel6, line: line8, oval: oval18 }) {
  cel6("M-33 -48L34 -47L24 -6Q1 4 -24 -6Z", "#cc7447");
  cel6("M-33 -48L30 -46L29 -41L-16 -39L-11 -4Q-22 -5 -24 -7Z", "#a54c38", 0);
  line8("M22 -34L18 -14", "#e89955", 4);
  cel6("M-38 -59Q0 -68 38 -59L36 -46Q-2 -37 -36 -45Z", "#e3904f");
  oval18(0, -58, 38, 7, "#f6b16c", 1.8);
  oval18(0, -58, 32, 4.5, "#573625");
  line8("M-3 -57L-8 -97M-2 -58L22 -87M-3 -57L-22 -84", "#36442d", 3.4);
  for (const [x, y, a, s] of [[-3, -74, -0.38, 0.96], [-8, -83, -1.09, 0.86], [0, -80, 0.78, 1], [13, -71, 1.25, 0.94], [-19, -70, -1.02, 1.1], [5, -66, 1.83, 1.05], [-1, -58, -1.65, 0.95], [1, -61, 0.25, 0.9]]) {
    g2.save();
    g2.translate(x, y);
    g2.rotate(a);
    g2.scale(s, s);
    cel6("M0 0Q-14 -1 -12 -15Q-12 -24 0 -29Q14 -23 12 -10Q10 0 0 0", a > 0.1 ? "#4aa766" : "#388f55", 1.8);
    line8("M0 1L0 -21M0 -5L-6 -13M0 -10L6 -16", "#306239", 1.65);
    g2.restore();
  }
  for (const [x, y] of [[-8, -101], [22, -88], [-28, -82]]) {
    g2.save();
    g2.translate(x, y);
    cel6("M-4 -9Q-3 -19 5 -15Q9 -14 9 -9Q18 -10 16 -2Q15 2 11 3Q16 13 7 14Q3 15 0 11Q-6 17 -11 11Q-14 8 -11 4Q-20 1 -15 -7Q-10 -13 -4 -9Z", "#f68a96", 1.85);
    line8("M-11 -5L-6 -4 M-7 7L-4 4M6 -5L8 -7", "#ffdaba", 2.6);
    oval18(1, -1, 4.6, 4.3, "#ffd65c", 1);
    g2.restore();
  }
}
function stump(g2, { cel: cel6, line: line8, oval: oval18 }) {
  cel6("M-46 -61Q-44 -40 -49 -14Q-42 -4 -17 -3L4 -1L32 -5L48 -14Q42 -42 45 -65Z", "#b16f3a", 2.3);
  cel6("M-45 -58Q-44 -29 -47 -14L-34 -8L-34 -18L-26 -15L-24 -6L-13 -5L-15 -49L-27 -54Z", "#885036", 0);
  cel6("M27 -54L31 -7L38 -10L37 -57Z", "#d5954f", 0);
  line8("M-30 -48L-32 -33L-29 -29 M-9 -39L-10 -13M-7 -17L-9 -21M3 -5L1 -10L5 -22M13 -47L15 -38M39 -42L38 -25", "#693c2d");
  oval18(21, -23, 5.5, 7, "#875437", 1.5, -0.32);
  line8("M22 -26L20 -23L22 -19", "#6b412c");
  cel6("M-46 -62C-50 -75 -34 -82 -8 -82C19 -84 46 -79 46 -65Q50 -50 24 -47Q-9 -39 -36 -50Q-46 -54 -46 -62Z", "#fed78b");
  oval18(-1, -63, 36, 13.5, null, 1.4, 0.025, "#b97746");
  oval18(-2, -63, 23, 8.5, null, 1.5, 0.045, "#c9844d");
  oval18(-2, -63, 10, 4, "#e8af68", 1.3, 0, "#c9844d");
  line8("M-40 -72L-22 -66L-28 -66L-20 -61M26 -46L22 -55L21 -51L13 -57M13 -81L9 -75", "#65422c", 1.6);
}
function shoes(g2, { cel: cel6, line: line8, oval: oval18 }) {
  for (const [x, y, a] of [[-46, -21, -0.12], [-25, -3, -0.04]]) {
    g2.save();
    g2.translate(x, y);
    g2.rotate(a);
    cel6("M1 -15Q-1 -6 3 -2Q31 3 56 1Q68 1 70 -6L69 -12Z", "#fff1c5", 2);
    cel6("M0 -23Q1 -32 7 -32L22 -29L30 -35Q35 -35 38 -26Q42 -18 56 -18Q69 -18 70 -9Q68 -3 52 -4L7 -7Q-5 -7 0 -23Z", "#f2b92b", 2.15);
    cel6("M2 -22Q8 -18 13 -21L10 -7L5 -8Q-1 -9 2 -22", "#df8332", 0);
    oval18(14, -28, 11, 4, "#814736", 1.6, 0.1);
    cel6("M22 -25L30 -32L46 -22L38 -16Z", "#ffe984", 1.8);
    line8("M51 -14Q59 -16 64 -12", "#fff6b4", 2.1);
    line8("M2 -13L10 -13M16 -9L23 -18L27 -14L34 -17", "#b76626", 1.5);
    g2.restore();
  }
}
function beach(g2, { cel: cel6, line: line8, oval: oval18 }) {
  oval18(0, 0, 49, 49, "#fff8d9", 2.2);
  cel6("M-39 -29Q-10 -38 9 -3Q27 -24 19 -45Q-12 -58 -39 -29Z", "#ed5044", 1.7);
  cel6("M-48 9Q-43 39 -13 47Q-7 26 9 -3Q-20 -14 -48 9Z", "#478bd4", 1.7);
  cel6("M9 -3Q34 -14 43 -23Q59 6 33 36Q34 12 9 -3Z", "#4b90d3", 1.7);
  cel6("M9 -3Q7 29 12 47Q21 46 32 37Q31 17 9 -3Z", "#e9574d", 1.5);
  oval18(9, -3, 9, 9, "#f6c44e", 1.9);
  oval18(-23, -29, 8, 4, "#fff6e6", 0, -0.68);
  oval18(-32, -18, 2, 3, "#fff6e6");
}
function squash(g2, { cel: cel6, line: line8, oval: oval18 }) {
  cel6("M-8 -31L-13 -47L-6 -50L2 -44L0 -31Z", "#b8ab56", 2.2);
  for (const [x, a, col2] of [[-29, -0.18, "#526e39"], [29, 0.18, "#537543"], [-16, -0.08, "#45653d"], [16, 0.08, "#45653d"], [0, 0, "#648348"]]) {
    g2.save();
    g2.translate(x, 4);
    g2.rotate(a);
    const h = 42 - Math.abs(x) * 0.16;
    oval18(0, 0, 19, h, col2, 1.9);
    cel6("M-6 -27L-1 -32L1 -27L4 -29L3 -19L1 -21L-1 -14Z", "#a4b560", 0);
    line8("M0 14L6 11L1 26M-5 3L-7 -3", "#a6b15d", 3.6);
    g2.restore();
  }
}
var objects = { crate, cone, pot, post: stump, shoes, ball: beach, pumpkin: squash };
function prop(g2, kind, x, y, width, t = 0) {
  const fn = objects[kind];
  if (!fn || width <= 0) return;
  g2.save();
  g2.translate(x, y);
  g2.scale(width / 100, width / 100);
  if (kind === "ball" || kind === "pumpkin") {
    g2.translate(0, kind === "ball" ? -50 : -47);
    g2.rotate(t);
  }
  fn(g2, brush2(g2, Math.max(0.85, Math.min(1.48, Math.sqrt(57 / width)))));
  g2.restore();
}
function bridge(g2, t = 0, shaking = false) {
  g2.save();
  const { cel: cel6, line: line8, oval: oval18 } = brush2(g2, 0.52);
  cel6("M254 326L292 321L304 324L446 321L458 325L510 323L595 325L664 322L700 325L711 401L692 408L652 406L606 410L521 405L476 411L355 409L323 411L294 406L249 406Z", "#45404a", 2.2);
  cel6("M270 325L300 323L302 327L405 324L415 327L560 325L657 326L686 324L692 336L273 339Z", "#85634e", 1);
  for (const x of [268, 388, 491, 581, 686]) {
    g2.save();
    g2.translate(x, 404);
    cel6("M-10 -82L7 -83L10 2L9 5L-9 5L-11 1Z", "#81543c", 1.7);
    g2.restore();
  }
  g2.save();
  if (shaking) g2.translate(1.3 * Math.sin(44 * t), 1.35 * Math.cos(55 * t));
  for (let i = 0; i < 4; i++) {
    g2.save();
    g2.translate(244 - i, 330 + i * 17);
    g2.scale(1 + i * 5e-3, 1);
    cel6("M0 10L469 12L469 18L370 20L207 19L94 20L0 19Z", "#7f5034", 1.7);
    cel6("M1 0L139 1L227 0L386 1L470 0L469 15L436 16L342 15L208 16L111 15L-1 16Z", ["#c8925b", "#edbd7a", "#dfac69", "#e7b76f"][i], 2.1);
    line8("M4 2L200 2 M210 2L372 3 M380 2L466 2", "#ffe0a1", 1.85);
    if (i % 2) line8("M0 7L43 9L28 9 M43 6L94 7L119 5L134 6 M193 12L217 10L237 12L247 11 M298 7L327 6M369 12L410 9L453 11 M470 5L455 6L464 8L447 9", "#a46847", 1.34);
    else line8("M18 12L75 10M78 6L157 8L172 6L191 7M124 13L170 11M241 8L270 7L289 9L306 8M359 12L427 10M405 6L434 6M470 7L451 7L459 9L428 12", "#a46847", 1.55);
    for (const x of [24, 145, 247, 335, 442]) oval18(x, 8.5, 2.6, 1.75, "#676061", 1.25);
    g2.save();
    g2.translate([214, 355, 96, 172][i], 8);
    oval18(0, 0, 14, 3.4, null, 1.15, 9e-3, "#a36943");
    oval18(-0.3, -0.3, 7, 1.9, "#a36943");
    g2.restore();
    g2.restore();
  }
  g2.restore();
  for (const x of [263, 480]) {
    g2.save();
    g2.translate(x, 383);
    const rope = "M0 0 Q98 32 217 0";
    line8(rope, "#44332a", 7);
    line8(rope, "#ffce45", 4);
    g2.save();
    g2.setLineDash([4.2, 7.5]);
    line8(rope, "#6c4833", 3.2);
    g2.restore();
    g2.restore();
  }
  for (const x of [263, 480, 697]) prop(g2, "cone", x, 414, 26);
  if (shaking) {
    const stroke2 = t * 18 % 2 < 1;
    line8(stroke2 ? "M234 346L230 353L234 362M229 341L224 353L228 364 M724 337L730 348L726 356 M730 335L735 348L732 358" : "M233 362L228 371L232 378 M227 360L223 372L226 381M728 355L731 366L728 377 M734 353L737 365L734 375", "#756252", 2.7);
    for (let j = 0; j < 6; j++) {
      const u = (t * 2.4 + j * 0.31) % 1, x = [275, 301, 425, 509, 608, 687][j];
      g2.save();
      g2.globalAlpha *= 1 - u;
      g2.translate(x + Math.sin(j * 4) * u * 15, 328 - 26 * u);
      g2.scale(0.54 + u, 0.54 + u);
      cel6("M-6 1Q-13 -5 -4 -6Q0 -14 5 -6Q11 -5 9 0Q9 4 3 3Q0 7 -6 1Z", "#fff3c8", 1.3, "#bb9268");
      g2.restore();
    }
  }
  g2.restore();
}

// steps.js
var Z = 0.55;
var lerp = (a, b, q) => a + (b - a) * q;
var clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var ease = (v) => v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v);
function exposure(keys, p2) {
  const x = clamp(p2) * 6, i = Math.min(5, Math.floor(x)), t = x - i;
  const a = keys[i], b = keys[i + 1];
  const u = (b - keys[i ? i - 1 : 5]) * 0.5, v = (keys[i === 5 ? 1 : i + 2] - a) * 0.5;
  return a + t * (u + t * (3 * (b - a) - 2 * u - v + t * (u + v - 2 * (b - a))));
}
var rise = [0, -0.41, -0.12, 0.62, 1, 0.69, 0];
var fold = [0, 0.5, 0.92, 1, 0.75, 0.29, 0];
var strideFor = (speed, v, z) => (147 + 52 * clamp((speed / z - 380) / 830)) * (1 - 0.16 * Math.abs(v)) * z;
function foot(s, x, y, lift2 = 0) {
  return { s, x, y, lift: lift2 };
}
var restFeet = () => [foot(-1, -52, 0), foot(1, 55, 0)];
var absolute = (f, w, z) => foot(f.s, w.x + z * f.x, w.y + z * f.y, z * f.lift);
var local = (f, w, z) => foot(f.s, (f.x - w.x) / z, (f.y - w.y) / z, f.lift / z);
var Acting = class {
  constructor(face2 = 1) {
    this.face = face2;
    this.sector = this.shown = face2 > 0 ? 2 : -2;
    this.clock = 0;
    this.rest = 1;
    this.step = this.stride = this.phase = this.bob = this.swing = this.lean = this.shift = 0;
    this.walk = this.running = false;
    this.u = face2;
    this.v = 0;
    this.hips = 50;
    this.pace = this.reach = 0;
    this.feet = restFeet();
  }
  turn(dt, go, faceWhenIdle) {
    let dir2 = this.sector;
    if (go) {
      const angle = Math.atan2(this.u, this.v) * 4 / Math.PI;
      const diff = (angle - dir2 + 12) % 8 - 4;
      if (Math.abs(diff) > 0.655) dir2 = Math.round(angle);
      if (Math.abs(this.u) > Math.abs(this.v) * 0.28) this.face = Math.sign(this.u);
    } else if (faceWhenIdle) {
      this.face = faceWhenIdle;
      dir2 = faceWhenIdle * 2;
    }
    if (dir2 !== this.sector) {
      this.sector = dir2;
      if (this.clock >= (this.next ?? 0)) this.next = this.clock;
    }
    const d = (dir2 - this.shown + 12) % 8 - 4;
    if (!d) {
      this.shown = dir2;
      return;
    }
    if (this.clock + 1e-7 < (this.next || 0)) return;
    const sign2 = Math.abs(d) === 4 && Math.abs(this.shown) === 2 ? -Math.sign(this.shown) : Math.sign(d);
    this.shown += sign2;
    if (this.shown > 4) this.shown -= 8;
    if (this.shown < -4) this.shown += 8;
    this.next = this.clock + (go ? 0.041 : 0.055);
  }
  // Resolve the last contact from the last drawing. The floor position
  // stops on release, while the ankle, shoulders and head settle in turn.
  stop(dt, w, z) {
    if (this.walk) {
      this.landing = this.absoluteFeet.map((f) => local(f, w, z)).sort((a, b) => a.x - b.x);
      const [l, r] = this.landing;
      this.firstDown = l.lift === r.lift ? Number(Math.abs(l.x + 52) < Math.abs(r.x - 55)) : Number(l.lift < r.lift);
      this.end = { hips: this.hips, bob: this.bob, lean: this.lean, swing: this.swing, shift: this.shift, pace: this.pace, reach: this.reach, phase: this.phase };
      this.rest = 0;
    }
    this.walk = false;
    this.running = false;
    this.phase = this.stride = 0;
    this.rest += dt;
    if (this.end) {
      const q = ease(this.rest / 0.168);
      this.feet = this.landing.map((f, i) => {
        const s = i ? 1 : -1;
        const k = i === this.firstDown ? ease(this.rest / 0.092) : ease((this.rest - 0.092) / 0.076);
        const target = s > 0 ? 55 : -52;
        const rise2 = Math.min(7, Math.hypot(f.x - target, f.y) * 0.13);
        return foot(s, lerp(f.x, target, k), f.y * (1 - k), f.lift * (1 - k) + rise2 * Math.sin(k * Math.PI));
      });
      this.hips = lerp(this.end.hips, 50, q);
      this.bob = this.end.bob * (1 - q) - 4.8 * Math.sin(q * Math.PI);
      this.pace = this.end.pace * (1 - q);
      this.reach = this.end.reach * (1 - q);
      this.lean = this.end.lean * (1 - q);
      this.swing = this.end.swing * (1 - q);
      this.shift = this.end.shift * (1 - q);
      if (q === 1) {
        this.feet = restFeet();
        this.bob = 0;
        this.end = null;
      }
    }
    return false;
  }
  begin(w, z, sign2, standing2, swinging, first) {
    this.left = sign2 < 0;
    this.phase = 0;
    this.step++;
    this.plantedX = standing2.x;
    this.plantedY = standing2.y;
    this.from = swinging;
    this.anchor = { u: this.u, v: this.v };
    this.width = 10 + 38 * Math.abs(this.v);
    const speed = clamp((w.speed / z - 380) / 830);
    this.stride = strideFor(w.speed, this.v, z);
    if (first) this.stride *= 0.74;
    this.lift = 26 + 16 * speed;
  }
  update(dt, w, travel2, h, faceWhenIdle) {
    this.clock += dt;
    const z = h / 452;
    const dx = w.vx, dy = w.vy / Z, norm = Math.hypot(dx, dy);
    const go = travel2 > 1e-5 && norm > Math.min(18, w.drive * 0.35);
    if (go) {
      this.u = dx / norm;
      this.v = dy / norm;
    }
    this.turn(dt, go, faceWhenIdle);
    if (!go) return this.stop(dt, w, z);
    const start2 = !this.walk;
    if (start2) {
      const sign3 = this.u < 0 ? -1 : 1;
      const base3 = { x: w.x - travel2 * this.u, y: w.y - Z * travel2 * this.v };
      const feet = this.feet.map((f) => absolute(f, base3, z));
      this.begin(w, z, sign3, feet.find((f) => f.s === sign3), feet.find((f) => f.s !== sign3), true);
      this.striding = 0;
    }
    this.rest = 0;
    this.walk = true;
    this.end = null;
    this.striding += dt;
    this.running = w.speed > 295;
    const q = ease(this.striding / 0.087);
    this.pace = lerp(this.pace, ease((w.speed - 186) / 166) * q, 1 - Math.exp(-dt * 28));
    let contact2 = false;
    const dot = this.u * this.anchor.u + this.v * this.anchor.v;
    const excessX = Math.abs(w.x - this.plantedX) > 123 * z;
    const excessY = Math.abs(w.y - this.plantedY) > 57 * z;
    const premature = (excessX || excessY) && this.phase + travel2 / this.stride < 0.8;
    if (!start2 && (premature || dot < -0.38) && this.phase > 0.04) {
      const support = { ...this.absoluteFeet.find((f) => f.s === (this.left ? 1 : -1)) };
      support.y -= Math.min(support.lift * 0.42, 8 * z);
      const old = foot(-support.s, this.plantedX, this.plantedY);
      this.begin(w, z, support.s, support, old, true);
      contact2 = true;
    }
    this.phase += travel2 / this.stride;
    const aim = 1 - Math.exp(-dt * 25 * (1 - ease(this.phase)));
    this.anchor.u = lerp(this.anchor.u, this.u, aim);
    this.anchor.v = lerp(this.anchor.v, this.v, aim);
    const x = w.x, y = w.y, u = this.anchor.u, v = this.anchor.v;
    const lead = strideFor(w.speed, this.v, z) * 0.46;
    if (this.phase >= 1) {
      const over = (this.phase - 1) * this.stride;
      const sign3 = this.left ? 1 : -1;
      const plant2 = foot(sign3, x + sign3 * this.width * z + u * (lead - over), y + v * (lead - over) * Z);
      const old = foot(-sign3, this.plantedX, this.plantedY);
      this.begin(w, z, sign3, plant2, old, false);
      this.phase = over / this.stride;
      contact2 = true;
    }
    const p2 = clamp(this.phase), sign2 = this.left ? -1 : 1;
    const dist2 = this.stride * (1 - p2) + lead;
    const flight = ease(p2);
    const lift2 = lerp(Math.sin(Math.PI * p2), Math.max(0, exposure(fold, p2)), this.pace);
    const reach = 1 - 0.24 * Math.abs(v);
    const landX = x - sign2 * this.width * z + u * dist2;
    const landY = y + v * dist2 * Z;
    const shoe = foot(
      -sign2,
      lerp(this.from.x, landX, flight),
      lerp(this.from.y, landY, flight),
      (this.from.lift || 0) * (1 - flight) + lift2 * reach * this.lift * z
    );
    this.absoluteFeet = [foot(sign2, this.plantedX, this.plantedY), shoe];
    this.feet = this.absoluteFeet.map((f) => local(f, w, z));
    const response = 1 - Math.exp(-dt * 37);
    const speed = clamp((w.speed - 60) / 315);
    this.reach = exposure(rise, p2) * this.pace;
    this.hips = lerp(this.hips, 10 + 36 * v * v, response);
    this.lean = lerp(this.lean, (4 + 15 * speed) * u, response);
    const spring2 = lerp((4.5 + 5 * speed) * (lift2 * lift2 - 0.24), 14 * exposure(rise, p2), this.pace);
    this.bob = lerp(this.bob, spring2 * q, response);
    this.shift = lerp(this.shift, sign2 * (3 + 6 * Math.abs(v)) * lift2 * q, response);
    this.swing = lerp(this.swing, -sign2 * Math.cos(p2 * Math.PI) * (0.58 + 0.42 * speed) * q, response);
    return contact2;
  }
};

// shin.js
var { ink: ink3, black: black2, skin: skin2, red, shorts, sock } = shinPaint;
var shapes = /* @__PURE__ */ new Map();
function path(g2, d, fill = null, w = 3, c = ink3) {
  let p2 = shapes.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    if (shapes.size < 380 && !/\.\d{3}/.test(d)) shapes.set(d, p2);
  }
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = c;
    g2.stroke(p2);
  }
}
function oval2(g2, x, y, a, b, f, w = 0, t = 0) {
  g2.beginPath();
  g2.ellipse(x, y, a, b, t, 0, 2 * Math.PI);
  g2.fillStyle = f;
  g2.fill();
  if (w) {
    g2.strokeStyle = ink3;
    g2.lineWidth = w;
    g2.stroke();
  }
}
var mask = [
  // Turn from the family photograph's three-quarter view into the doorway pose.
  // Register the eyelids, cheek and mouth together through the turns.
  [
    "M48 135 Q53 104 86 68 C124 20 172 2 222 11 C253 14 270 33 277 68 Q278 84 287 89 C323 104 353 137 343 174 C334 210 308 233 267 233 C188 234 106 224 56 204 Q47 201 24 212 C9 220 -1 205 1 190 C3 171 19 135 31 131 Q37 128 48 135Z",
    "M48 145 Q44 137 36 130 C54 68 131 -3 221 10 Q253 12 271 47 Q248 24 222 23 Q158 19 115 57 Q94 74 80 93 L69 91 Q51 119 48 145Z",
    "M81 141 Q131 65 171 123 M195 112 Q240 53 269 110",
    139,
    151,
    227,
    135,
    261,
    214
  ],
  // Front stance, looking up. The ear sits below the black hair wedge.
  // One temple notch leads into the projecting cheek, never a second ear.
  [
    "M44 173 C40 123 45 104 59 77 C81 35 136 8 184 8 Q226 5 249 34 C268 56 259 84 261 96 Q261 101 272 104 C315 119 340 142 340 181 C340 215 321 236 274 237 Q229 231 190 230 Q103 226 51 223 Q27 236 10 232 Q-3 230 1 206 C7 170 11 156 23 155 Q35 155 44 173Z",
    "M44 173 Q36 159 27 155 Q33 96 60 68 C88 28 145 6 182 7 Q214 6 239 26 Q198 15 164 28 Q119 40 93 58 L75 72 L70 71 Q50 94 44 173Z",
    "M66 124 Q78 57 103 74 Q129 86 140 96 M175 75 Q176 18 245 69",
    121,
    137,
    214,
    109,
    284,
    224
  ],
  // Slight turn. Register the eyes and mouth between the other two drawings.
  [
    "M46 152 C55 105 75 69 121 38 Q164 4 207 11 C265 15 278 58 275 93 Q272 106 287 112 C325 130 348 154 341 188 C336 219 314 237 272 236 C197 234 95 221 51 211 Q30 223 14 220 C-8 218 4 180 14 158 Q25 130 46 152Z",
    "M46 157 Q40 149 32 145 C48 81 111 12 195 9 Q239 6 262 43 Q224 21 181 34 C144 41 107 64 85 92 L75 89 Q53 118 46 157Z",
    "M74 137 Q107 62 164 111 M188 97 Q225 40 264 97",
    130,
    145,
    222,
    124,
    275,
    220
  ]
];
function brows(g2, v, mood2, x, y, i) {
  g2.save();
  g2.translate(x, y);
  const far = v === 0 && i;
  const sync = mood2 === "sneak" ? i ? -14 : 4 : mood2 === "impish" ? i ? 2 : -8 : mood2 === "wow" ? -5 : mood2 === "sheepish" ? i ? -5 : 3 : 0;
  g2.translate(0, sync);
  if (mood2 === "annoyed") {
    g2.translate(i ? 5 : -6, i ? 11 : 0);
    g2.rotate(i ? -0.23 : 0.19);
    path(g2, "M-30 -67 Q-20 -68 3 -64 L26 -66 Q29 -63 26 -53 L3 -48 Q-19 -47 -31 -53Z", black2, 2, black2);
  } else {
    if (mood2 === "smile" || mood2 === "proud") g2.translate(0, 5);
    if (!["wow", "sneak", "sheepish"].includes(mood2)) {
      if (i) g2.scale(-1, 1);
      const jaunty = mood2 === "impish" || mood2 === "grin";
      g2.translate(i ? 3 : v ? 4 : -7, (v === 1 ? 17 : v === 2 ? 13 : 9) + (jaunty ? i ? -2 : 3 : 0));
      g2.rotate((i ? 0.06 : 0.13) + (jaunty ? i ? -0.14 : 0.08 : 0));
      if (v) g2.scale(0.86, 1);
      path(g2, "M-43 -64 Q-39 -84 -22 -97 C-11 -106 4 -100 15 -93 L29 -83 C35 -77 28 -69 22 -70 Q0 -83 -11 -82 Q-20 -81 -30 -59 C-36 -53 -46 -57 -43 -64Z", black2, 1.8, black2);
    } else if (v === 0) {
      path(g2, far ? "M-42 -75 L-19 -103 Q-12 -115 1 -115 Q13 -116 24 -91 Q30 -82 22 -81 L1 -97 L-29 -66 Q-33 -62 -42 -75Z" : "M-57 -62 Q-43 -93 -20 -107 Q-16 -111 -11 -106 L8 -80 Q11 -73 5 -69 Q1 -67 -4 -71 L-20 -88 L-45 -59 Q-50 -57 -57 -62Z", black2, 1.5, black2);
    } else if (v === 1) {
      path(g2, i ? "M-52 -74 C-58 -98 -41 -102 -20 -99 Q7 -94 24 -71 Q28 -62 20 -62 Q15 -60 4 -70 Q-10 -83 -23 -84 C-39 -86 -29 -63 -43 -64 Q-49 -65 -52 -74Z" : "M-62 -51 C-61 -76 -52 -99 -31 -99 Q-13 -99 5 -82 Q13 -72 3 -70 C-10 -72 -24 -87 -33 -80 C-42 -75 -45 -59 -51 -50 Q-58 -44 -62 -51Z", black2, 1.7, black2);
    } else {
      g2.translate(-5, 0);
      if (i) g2.scale(-1, 1);
      path(g2, "M-36 -70 Q-21 -94 2 -104 Q8 -106 13 -98 L29 -76 Q33 -70 27 -68 Q21 -65 18 -69 L4 -84 Q-14 -79 -24 -61 Q-34 -60 -36 -70Z", black2, 1.8, black2);
    }
  }
  g2.restore();
}
function profileLaugh(g2, wide, m) {
  g2.save();
  g2.translate(wide ? -74 : -67, wide ? -19 : -8);
  g2.scale(wide ? 0.865 : 0.835, wide ? 0.91 : 0.885);
  const open2 = m > 0.68, mid3 = m > 0.31;
  path(g2, "M155 207 Q130 90 265 54 Q334 36 350 77 C361 106 366 104 397 102 C441 95 469 118 469 158 C470 189 449 222 406 244 Q373 261 339 263 Q293 254 256 261 L175 249Z", skin2, 3.5);
  path(g2, "M350 77 Q337 112 313 134 L286 150 L266 198 L282 238 L276 260 C217 271 148 265 109 247 C90 230 88 156 123 108 C166 45 228 19 291 25 C325 28 335 44 350 77Z", black2, 3, black2);
  path(g2, "M283 237 C257 231 236 231 246 197 Q257 170 284 153 Q296 121 304 121 Q314 121 319 139 L302 175 Q297 181 309 187 L333 202 Q337 213 327 224 C315 234 300 215 290 198", skin2, 3);
  path(g2, "M284 154 Q268 164 258 191 Q245 221 300 215 M284 154 L281 171", null, 1.65, "#aa6258");
  const blush2 = wide ? "#dc7767" : "#e18772";
  oval2(g2, 388, 133, 59, 20, "rgba(233,110,93,0.14)", 0, -0.2);
  path(g2, "M337 142 L357 116 M345 157 L375 120 M365 149 L384 128 M391 144 L412 121 M409 139 L427 121 M428 142 L438 129 M292 165 L312 141 M302 166 L315 151 M303 200 L309 193 M314 212 L324 201", null, 2.5, blush2);
  path(g2, "M363 170 Q371 146 385 153", null, 2.3);
  if (wide) {
    path(g2, open2 ? "M373 255 C364 222 367 159 387 160 C409 160 400 201 424 233 Q398 250 373 255Z" : mid3 ? "M379 253 C371 223 378 179 390 181 Q405 183 414 239 Q399 248 379 253Z" : "M386 249 Q374 205 389 209 Q400 211 407 243 L386 249Z", shinPaint.mouth, 3.2);
  } else if (mid3) {
    path(g2, open2 ? "M406 244 Q364 222 371 184 C376 160 389 161 398 180 Q410 223 454 201 Q438 226 406 244Z" : "M410 241 Q374 228 376 196 Q381 170 395 195 Q409 224 447 211 Q433 231 410 241Z", shinPaint.mouth, 3);
  } else path(g2, "M377 205 Q395 230 429 219", null, 3.2);
  g2.restore();
}
function heads(g2, v, mood2, blink2, m, gaze, down2 = 0) {
  if (v < 3 && (mood2 === "laugh" || mood2 === "chuckle")) return profileLaugh(g2, mood2 === "laugh", m);
  if (v === 3 || v === 4) {
    if (v === 3) {
      path(g2, "M53 122 Q37 99 19 139 Q2 196 46 189 L80 158 M284 120 Q303 96 321 138 Q342 194 295 188 L276 152", skin2);
      path(g2, "M37 139 Q27 151 34 169 M304 138 Q315 149 308 167", null, 2.4);
      path(g2, "M39 135 C42 76 106 15 170 11 C241 8 303 80 301 142 C301 205 245 232 172 232 C95 233 32 197 39 135Z", black2, 2, black2);
    } else {
      path(g2, "M104 96 Q139 20 229 46 Q267 59 283 112 C359 125 347 220 279 229 Q245 235 177 222 L99 186Z", skin2);
      path(g2, "M55 193 C-16 148 21 36 129 15 Q207 -2 258 56 Q239 43 228 62 L206 79 L190 127 L182 169 L178 222 Q101 224 55 193Z", black2, 2, black2);
      path(g2, "M212 128 C194 74 130 114 158 167 Q175 191 202 175", skin2);
      path(g2, "M184 134 Q163 142 181 161", null, 2, shinPaint.lid);
      path(g2, "M218 77 Q238 30 254 55 Q268 70 261 78 L246 65 Q235 79 225 86Z", black2, 1.8, black2);
      if (blink2) path(g2, "M228 122 Q242 132 269 121", null, 3);
      else {
        path(g2, "M220 112 Q245 81 267 107", null, 2.5);
        oval2(g2, 249, 128, 19, 24, black2, 0, 0.33);
        oval2(g2, 255, 122, 6, 8, shinPaint.glint, 0, 0.34);
      }
      path(g2, "M311 205 L303 206", null, 2.8);
    }
    return;
  }
  const [contour2, hair4, arc2, lx, ly, rx, ry, mx, my] = mask[v];
  path(g2, contour2, skin2, 3.15);
  path(g2, hair4, black2, 1.5, black2);
  const proud = mood2 === "proud", impish = mood2 === "impish", angry = mood2 === "annoyed", happy = mood2 === "smile", wow = mood2 === "wow", caught = mood2 === "sheepish";
  const grin = mood2 === "grin";
  const glance = caught ? -1 : gaze || 0;
  brows(g2, v, mood2, lx, ly, 0);
  brows(g2, v, mood2, rx, ry, 1);
  if (!blink2 && !angry && !happy) {
    const lid = !v ? arc2 : v === 1 ? "M76 121 Q100 84 150 104 M177 84 Q204 54 245 77" : "M85 130 Q113 87 159 110 M190 98 Q221 68 259 93";
    path(g2, lid, null, 2.05, shinPaint.lid);
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? rx : lx, y = i ? ry : ly, far = i && v === 0;
    const slant = v === 0 ? i ? -0.61 : -0.46 : v === 1 ? i ? -0.4 : -0.59 : -0.34;
    g2.save();
    g2.translate(x, y);
    if (happy) {
      g2.rotate(i ? 0.02 : -0.18);
      path(g2, "M-31 4 Q-5 -18 30 0", null, 3.35);
    } else if (blink2) {
      g2.rotate(slant * 0.32);
      path(g2, "M-34 0 Q0 16 32 1", null, 3.4);
    } else if (angry) {
      g2.rotate(i ? -0.19 : 0.16);
      path(g2, "M-21 -4 Q-17 23 8 17 L24 -4Z", black2, 2);
      path(g2, "M-34 -3 L34 -5", null, 2.6);
    } else {
      const r = v === 1 ? i ? 37 : 39 : far ? 34 : 38, h = v === 1 ? i ? 27 : 28 : far ? 25 : 28;
      g2.translate(glance * 4.8, (grin ? -3 : 0) + down2 * 7);
      g2.rotate(slant);
      g2.scale(r / 38, (h + (wow || caught ? 2 : 0)) / 28);
      path(g2, "M-38 0 C-38 -18 -20 -29 0 -28 C23 -28 40 -15 38 2 C36 19 22 27 -2 28 Q-22 29 -30 20 Q-38 13 -38 0Z", black2, 0);
      g2.translate(glance * 6 + 1, (wow ? -3 : proud ? -1 : 1) - Math.abs(glance) * 2 + down2 * 5);
      if (wow) g2.scale(0.9, 0.9);
      path(g2, "M-14 -5 C-8 -12 3 -14 11 -10 Q19 -5 13 6 C8 12 -8 12 -14 7 Q-19 3 -14 -5Z", shinPaint.glint, 0);
    }
    g2.restore();
  }
  g2.save();
  g2.translate(mx, my);
  if (m > 0.18 || wow) {
    const a = m > 0.6 ? 1 : m > 0.33 ? 0.77 : 0.55;
    g2.translate(-2, -(wow ? 14 : 5) * a + (v === 1 ? 4 : 0));
    g2.rotate(v === 1 ? -0.52 : -0.33);
    oval2(g2, -3, 0, (wow ? 22 : 16) * a, (wow ? 25 : 13) * a, shinPaint.mouth, 2.15);
  } else if (grin) {
    g2.translate(-6, -3);
    path(g2, "M-40 -9 Q-26 2 -9 -5 Q2 -8 10 -19 Q4 1 -12 6 Q-28 9 -40 -9Z", shinPaint.mouth, 2.6);
    path(g2, "M6 -19 Q12 -20 14 -15", null, 2.4);
  } else if (impish || proud || caught) {
    path(g2, caught ? "M-27 -2 Q-14 6 -2 -1 Q2 -4 3 -8" : "M-28 -4 Q-10 11 8 -7", null, 3.1);
  } else if (happy) {
    if (v) g2.translate(-6, -8);
    g2.rotate(0.23);
    path(g2, "M-37 -7 Q-14 -28 14 -23 Q35 -14 23 6 Q-23 17 -37 -7Z", shinPaint.mouth, 2.9);
  } else if (mood2 === "sneak") path(g2, "M-16 -4 Q-10 -2 2 -4", null, 3.1);
  else oval2(g2, 0, -1, 4.35, 2.8, ink3, 0, -0.46);
  g2.restore();
  if (happy || impish || grin) {
    for (let i = 0; i < 3; i++) path(g2, "M" + (lx - 38 + i * 10) + " " + (ly + 40) + "l-4 10", null, 2.4, shinPaint.blush);
  }
  if (caught) path(g2, "M67 148 Q58 171 60 179 Q65 190 72 181 Q75 173 67 148Z", "#fff5d9", 1.9, "#a06f60");
}
function hand2(g2, x, y, pose3, mirror = false) {
  g2.save();
  g2.translate(x, y);
  if (mirror) g2.scale(-1, 1);
  if (pose3 === "orange") {
    oval2(g2, 8, -29, 31, 29, "#f69216", 3.2);
    path(g2, "M-17 -12 Q4 2 32 -33 Q38 2 2 -1Z", "#ce531f", 0);
    path(g2, "M2 -55 Q-4 -74 -23 -63 Q-12 -54 2 -55Z", "#69993f", 2.4);
    oval2(g2, -8, -45, 7, 3, "#ffdc7a", 0, -0.42);
    path(g2, "M-14 8 Q-25 1 -18 -14 Q-14 -23 -7 -15 L4 -7 L15 -10 Q30 -11 22 0 Q6 24 -14 8Z", skin2, 3.4);
  } else if (pose3 === "cracker") {
    path(g2, "M-12 -4 Q-19 -21 -5 -21 L10 -15 Q29 -19 17 0 L18 10 Q9 25 -7 16Z", skin2);
    path(g2, "M-10 -16 L-16 -29 Q-20 -38 -5 -44 L2 -40 L11 -48 Q37 -40 26 -13 Q14 -3 -1 -5Z", "#884b28", 3.5);
    path(g2, "M-12 -31 L-3 -27 L1 -33 L10 -26 L17 -34 L25 -31", null, 4, "#ffc25b");
    oval2(g2, 11, -19, 3.4, 3.4, "#431e23");
  } else if (pose3 === "point") {
    path(g2, "M-7 -16 Q10 -22 51 -21 C67 -20 66 -6 48 -7 L25 -5 Q34 2 24 8 Q28 20 14 21 Q2 32 -12 13", skin2, 3.5);
  } else if (pose3 === "unfurl") {
    path(g2, "M-11 -13 Q-3 -20 15 -19 L31 -21 Q39 -21 37 -13 Q35 -9 23 -8 Q31 -2 23 6 Q23 16 13 16 Q-1 26 -13 11", skin2, 3.45);
  } else if (pose3 === "loose") {
    path(g2, "M-10 -12 Q-17 -22 -10 -22 L-1 -14 Q4 -27 10 -24 L11 -14 Q25 -25 26 -17 L21 -7 Q35 -10 32 -3 L24 4 Q30 8 23 12 Q2 25 -12 11", skin2, 3.4);
  } else if (pose3 === "open") {
    path(g2, "M-15 -3 Q-26 -17 -21 -21 Q-18 -26 -9 -13 L-11 -32 Q-10 -41 -1 -35 L6 -18 L13 -36 Q19 -40 22 -34 L20 -16 L35 -28 Q44 -29 44 -18 L30 -6 L45 -9 Q55 -3 44 4 L21 15 Q16 24 -11 13", skin2, 3.4);
  } else if (pose3 === "remote") {
    g2.save();
    g2.rotate(0.23);
    path(g2, "M-16 17 V-55 Q-15 -61 -9 -61 H10 Q17 -61 17 -55 L14 17Z", "#434452", 3);
    oval2(g2, -7, -51, 4, 4, "#fa5f48");
    for (let i = 0; i < 6; i++) oval2(g2, i % 2 ? 6 : -6, -38 + 8 * (i >> 1), 3, 2.8, "#e6e2d1");
    g2.restore();
    path(g2, "M-14 10 Q-19 -13 -12 -19 Q-6 -22 -2 -12 Q19 -18 18 -6 Q23 3 16 6 Q22 16 11 18 Q-4 25 -14 10", skin2, 3.5);
  } else path(g2, "M-13 -12 Q-3 -20 9 -13 Q20 -11 17 0 Q22 9 11 13 Q7 25 -7 16 Q-20 17 -15 3Z", skin2, 3.6);
  g2.restore();
}
function arm(g2, x, y, ex, ey, hx, hy, p2, mirror = false, turn = 0) {
  g2.save();
  g2.translate(x, y);
  const f = Math.atan2(hy - ey, hx - ex), L = Math.hypot(hy - ey, hx - ex);
  g2.save();
  g2.translate(ex - x, ey - y);
  g2.rotate(f);
  path(g2, `M0 -13 Q${L * 0.66} -14 ${L + 1} -11 L${L + 1} 11 Q${L * 0.64} 13 0 13 C-15 13 -16 -12 0 -13Z`, skin2, 3.3);
  g2.restore();
  const d = Math.hypot(ex - x, ey - y);
  g2.save();
  g2.rotate(Math.atan2(ey - y, ex - x));
  path(g2, `M-6 -23 Q15 -28 ${d + 5} -23 L${d + 9} 21 Q17 24 -7 22`, red, 3.65);
  g2.restore();
  if (p2) {
    g2.translate(hx - x, hy - y);
    g2.rotate(turn);
    hand2(g2, 0, 0, p2, mirror);
  }
  g2.restore();
}
function amount(t) {
  return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
}
function offer(g2, side, value, beat, pointing = false) {
  const q = value, s = side, a = 1.27 - 1.07 * q + 0.07 * beat * q;
  const reach = amount((q - 0.05) / 0.95);
  const b = 1.47 - (pointing ? 2.07 : 2.17) * reach + 0.14 * beat * q;
  const sx = s > 0 ? 244 : 88, sy = 222;
  const ex = sx + s * (62 + q * 7) * Math.cos(a), ey = sy + (62 + q * 7) * Math.sin(a);
  const hx = ex + s * (47 + q * 11) * Math.cos(b), hy = ey + (47 + q * 11) * Math.sin(b);
  const palm2 = q < 0.24 ? "fist" : pointing ? q < 0.61 ? "unfurl" : "point" : q < 0.68 ? "loose" : "open";
  arm(g2, sx, sy, ex, ey, hx, hy, palm2, s < 0, s * ((1 - reach) * 1.3 + 0.085 * beat * q));
}
function leg(g2, hip, foot2, fy, bend, rev, curl, shoes2 = false, back2 = false, run = 0) {
  g2.save();
  const ax = foot2, ay = fy - 34;
  const kx = (hip + ax) * 0.5 + bend, ky = (ay + 346) * 0.5 - 5;
  if (run > 0.045) {
    const x = kx + run * 8, y = ky + run * 4;
    path(g2, `M${hip - 21} 334 L${x - 15} ${y + 10} L${ax - 10} ${ay + 8} L${ax + 10} ${ay + 7} L${x + 17} ${y + 10} Q${x + 22} ${y} ${x + 14} ${y - 10} L${hip + 20} 333Z`, skin2, 3.25);
  } else path(g2, `M${hip - 24} 345 Q${kx - 24} ${ky} ${ax - 12} ${ay + 7} L${ax + 10} ${ay + 7} Q${kx + 14} ${ky + 11} ${hip + 23} 345Z`, skin2, 3.5);
  g2.translate(ax, ay);
  g2.scale(rev ? -1 : 1, 1);
  g2.rotate(curl);
  if (shoes2) {
    path(g2, "M-12 -5 L11 -6 Q10 10 16 17 L16 24 L-11 25Z", sock, 2.8);
    if (back2) {
      path(g2, "M-13 9 Q-3 16 9 12 L15 7 L20 16 Q35 22 31 29 Q17 36 -16 33Z", "#f5db65", 3.2);
      path(g2, "M-13 28 Q3 31 18 29", null, 1.5, "#ae7834");
    } else {
      path(g2, "M-14 9 L-2 15 Q5 13 12 6 Q18 8 19 17 L38 23 Q49 29 42 33 Q23 36 -16 31Z", "#f5db65", 3.2);
      path(g2, "M-14 26 Q21 31 42 29", null, 1.7, "#b28142");
    }
  } else path(g2, "M-12 -5 L11 -6 Q10 13 18 20 L29 30 Q33 34 27 34 Q5 30 -9 27 Q-14 24 -12 17Z", sock, 2.8);
  g2.restore();
}
function newspaper2(g2) {
  g2.save();
  g2.translate(177, 288);
  g2.rotate(-0.046);
  path(g2, "M-107 -38 L-1 -34 L103 -40 L87 48 L6 54 L-94 50Z", "#c4beb4", 2.9);
  path(g2, "M-110 -44 L0 -38 L104 -46 L94 42 L2 50 L-98 45Z", "#eee9d9", 3.4);
  path(g2, "M0 -38 L2 48 M-6 -34 L-4 45", null, 2, "#9a8e82");
  path(g2, "M-96 -31 L-13 -26 M-90 35 L-12 38 M13 -27 L92 -33", null, 2.5, "#80786f");
  path(g2, "M-91 -22 L-54 -20 L-51 5 L-89 3Z", "#aaa69a", 1.8, "#81796a");
  path(g2, "M-89 2 L-79 -12 L-70 -4 L-63 -16 L-52 4Z", "#807b73", 0);
  for (let i = 0; i < 4; i++) {
    path(g2, `M${-45 + i * 9} -18 l1 ${19 + i % 2 * 4}`, null, 3.5, "#998f85");
    path(g2, `M-85 ${10 + 6 * i} l${i === 3 ? 42 : 70} 3`, null, 2.1, "#a99f93");
  }
  for (let i = 0; i < 7; i++) {
    const x = 15 + 11 * i;
    path(g2, `M${x} ${-18 - i * 0.6} l-1 ${i === 5 ? 21 : 41} m0 6 l0 5`, null, 2.6, "#9e9589");
  }
  path(g2, "M23 -18 L50 -21 L49 31 L22 34Z", "#736c62", 0);
  for (let j = 0; j < 3; j++) path(g2, `M31 ${-10 + 15 * j}l12 -1 m-10 6 l9 -1`, null, 3.7, "#e5dcc9");
  for (const side of [-1, 1]) {
    g2.save();
    g2.scale(side, 1);
    path(g2, "M104 17 Q117 9 108 -9 Q106 -15 99 -13 L86 -14 Q72 -12 82 -4 L89 -2 L80 0 Q74 4 82 9 L92 10 Q86 14 92 18 Q99 22 104 17Z", skin2, 3.4);
    g2.restore();
  }
  g2.restore();
}
function grip(g2, x, y, s, comic) {
  g2.save();
  g2.translate(x, y);
  g2.scale(-s, 1);
  if (comic) {
    path(g2, "M-10 -15 Q-4 -19 9 -13 L17 -10 Q22 -6 12 -3 Q22 1 17 7 L13 8 Q13 17 2 16 L-7 16 Q-18 9 -16 1 Q-17 -11 -10 -15Z", skin2, 3.4);
    path(g2, "M9 -3 L1 -4 M12 7 L1 5", null, 1.9, shinPaint.lid);
  } else {
    path(g2, "M-14 5 Q-21 -14 -7 -17 L5 -19 Q20 -17 19 -7 L16 4 Q11 9 8 2 L5 -6 L4 12 Q4 24 -3 21 L-5 24 Q-10 26 -14 15Z", skin2, 3.4);
    path(g2, "M-3 21 L-5 11", null, 1.85, shinPaint.lid);
  }
  g2.restore();
}
function change(g2, hx, hy, s, face2) {
  g2.save();
  g2.translate(hx, hy);
  g2.scale(s, 1);
  path(g2, "M-12 7 Q-16 -8 -12 -15 Q-7 -21 -2 -12 L19 -13 Q30 -6 26 9 L20 23 L6 17 L-6 19", skin2, 3.2);
  g2.save();
  g2.translate(12, -12);
  g2.rotate(0.35);
  g2.scale(s * face2, 1);
  oval2(g2, 0, 0, 18.5, 18.5, "#bdc9b7", 2.8);
  path(g2, "M-14 -2 Q-14 12 -1 14 M-13 -4 L-10 -7 L-10 6", null, 2.2, "#586761");
  for (const x of [-2, 7]) oval2(g2, x, 0, 3.25, 6.5, "#cad3c1", 1.85);
  g2.restore();
  path(g2, "M-11 -12 L14 -9 Q21 -5 13 -2 L3 -1 L6 5", skin2, 2.85);
  g2.restore();
}
function tender(g2, side, face2, t, step, tuck = 0) {
  const back2 = side > 2;
  const s = back2 ? -face2 : face2;
  const reach = side !== 0 && side !== 4;
  const sx = 171 + s * 77 + (s < 0 && reach ? 27 : 0);
  const forward = s === 1 || !reach || back2;
  const ex = forward ? sx + s * (45 - 13 * tuck) : sx + 57;
  const ey = 276 + s * step * 8 + 7 * tuck;
  const hx = forward ? ex + s * (47 + step * 5 - 17 * tuck) : ex + 58;
  const hy = (forward ? 264 : 280) + Math.sin(t * 4) * 3 + s * step * 4 - 14 * tuck;
  arm(g2, sx, 225, ex, ey, hx, hy, null);
  if (back2) hand2(g2, hx, hy, "fist");
  else change(g2, hx, hy, forward ? s : 1, face2);
}
function puff(g2, rush, brace, blink2, speaking, t, beat, proud = false) {
  path(g2, "M60 176 Q36 61 144 29 Q186 5 225 15 C266 18 248 73 263 97 C271 110 290 89 311 113 C329 131 331 161 335 177 Q341 194 323 211 Q300 225 236 222 L103 198Z", skin2, 3.2);
  path(g2, "M106 193 Q63 188 32 192 C-4 185 1 136 29 91 Q85 -6 187 8 Q217 11 238 21 Q197 19 173 30 L171 141 L122 145Z", black2, 2.2, black2);
  path(g2, "M130 132 L166 110 L173 126 L182 124 L175 181 L125 164Z", skin2, 0);
  path(g2, "M172 125 C157 84 139 70 118 95 Q94 126 105 152 Q109 165 134 165", skin2, 3);
  const exert = !proud && rush > 0.78 && !brace && t % 2.75 < 0.19;
  if (exert || blink2) {
    path(g2, "M192 76 Q219 84 257 105 M193 84 Q224 92 255 108 M233 26 Q240 45 247 58", null, 2.1, shinPaint.lid);
    path(g2, "M198 39 Q197 29 210 30 Q214 31 218 43 Q232 79 240 82 L250 64 Q262 55 262 72 Q263 99 249 100 Q229 102 214 80Z", black2, 2, black2);
  } else {
    path(g2, "M187 48 Q201 2 224 16 L244 31 Q249 45 238 45 L220 34 Q208 31 201 54 Q198 65 188 59Z", black2, 2, black2);
    path(g2, "M204 100 Q206 47 223 54 Q238 63 243 89", null, 2.3, shinPaint.lid);
    oval2(g2, 231, 100, 19, 24, black2, 0, -0.31);
    oval2(g2, proud ? 226 : 236, brace && !proud ? 105 : 96, 7, 8, shinPaint.glint, 0, -0.18);
  }
  if (exert || brace) {
    oval2(g2, 276, 127, 49, 14, "rgba(216,91,86,.21)", 0, 0.23);
    path(g2, "M239 119 L255 122 M241 113 L269 123 M255 113 L275 122 M285 119 L311 126 M291 127 L313 136 M295 136 L309 143", null, 2.55, shinPaint.blush);
  }
  const open2 = speaking > 0.25 || brace || beat > 0.22;
  if (proud) {
    path(g2, "M265 179 Q282 198 316 177 C304 206 275 211 265 179Z", shinPaint.mouth, 2.9);
  } else if (rush > 0.36 && !brace) {
    path(g2, open2 ? "M319 167 Q337 168 348 196 Q358 213 347 215 Q339 214 333 206" : "M320 170 Q338 175 343 198 Q347 208 340 207 L333 204", skin2, 2.9);
    if (open2) path(g2, "M328 172 Q336 171 347 194 Q346 200 338 194Z", shinPaint.mouth, 2.25);
  } else if (open2) oval2(g2, 305, 192, 20, brace ? 21 : 11, shinPaint.mouth, 2.75, 0.5);
  else path(g2, "M280 189 Q292 200 313 186", null, 3.1);
  if (brace || rush > 0.38 && t % 2.75 < 0.85) {
    g2.save();
    g2.translate(176, 70 + Math.round(t % 0.9 * 9) * 3);
    path(g2, "M6 0 Q-9 31 -6 44 Q-3 52 4 48 Q12 46 6 0Z", "#edf5e4", 1.45, "#be9983");
    g2.restore();
  }
}
function sideBasin(g2, op, t, face2, step, rush, brace, blink2, bob, beat, turn) {
  const flow = Math.max(-1, Math.min(1, (op.slosh || 0) * face2));
  const tilt = flow * (0.052 + 0.04 * brace) + 0.019 * step;
  const reach = 28 * rush - 12 * brace - 20 * (1 - turn);
  const dx = 201 + reach, dy = 214 + 6 * step - 6 * brace;
  const x = 355 + reach + 11 * rush + flow * 6 - 32 * (1 - turn), y = 302 - 12 * rush - 18 * brace + bob * 0.63 + step * 3;
  const u = -53, v = -29;
  const hx = x + u * Math.cos(tilt) - v * Math.sin(tilt), hy = y + v * Math.cos(tilt) + u * Math.sin(tilt);
  g2.save();
  g2.translate(170, 337);
  g2.rotate(0.054 + 0.19 * rush - 0.09 * brace);
  g2.translate(-170, -337);
  path(g2, "M75 289 Q175 271 265 299 L261 362 L185 369 L177 364 L171 369 L76 377Z", shorts, 3);
  path(g2, "M204 328 L229 337", null, 2.2);
  g2.restore();
  path(g2, `M73 301 Q78 282 ${dx - 93} 209 Q${dx - 90} 179 ${dx - 54} 167 L${dx + 69} 173 Q${dx + 87} 197 ${dx + 73} 252 L254 ${321 + rush * 9} Q149 320 73 ${318 - rush * 17}Z`, red, 3.3);
  path(g2, `M${dx + 11} 235 L${x - 19} ${y - 36} L${x - 12} ${y - 23} L${dx + 10} 252Z`, skin2, 3.25);
  g2.save();
  g2.translate(x, y);
  g2.rotate(tilt);
  drawBasin(g2, 0, 0, 200, { profile: true, full: true, slosh: flow, curd: op.curd == null ? void 0 : face2 * op.curd, danger: op.danger || 0, t });
  g2.restore();
  path(g2, `M${dx + 18} ${dy} Q${hx - 34} ${hy - 16} ${hx} ${hy - 9} L${hx} ${hy + 9} Q${hx - 52} ${hy + 7} ${dx + 17} ${dy + 29}Z`, skin2, 3.2);
  g2.save();
  g2.translate(hx, hy);
  g2.rotate(tilt);
  path(g2, "M-10 -9 Q-3 -15 9 -12 L13 -3 L13 16 L-6 16 Q-11 15 -10 8", skin2, 3.4);
  path(g2, "M6 15 L5 8", null, 1.85, shinPaint.lid);
  g2.restore();
  g2.save();
  g2.translate(dx - 151 + 30 * rush - 19 * brace, dy - 202 + 4 * step - 12 * brace);
  g2.translate(165, 181);
  g2.rotate(-0.086 - 0.06 * brace + step * 0.026 + 0.038 * beat);
  g2.translate(-165, -181);
  puff(g2, rush, brace > 0.39, blink2, op.speaking || 0, t, beat, op.proudCatch);
  g2.restore();
  g2.save();
  g2.translate(dx, dy);
  g2.rotate(Math.atan2(hy - dy, hx - dx) * 0.79);
  path(g2, "M-88 6 Q-63 -23 -8 -32 L69 -28 L71 39 L14 44", red, 3.2);
  g2.restore();
}
function parcel(g2, opts, side, face2, t, step, bend, bob, pace3 = 0, brace = 0, turn = 0, tuck = 0, place = null) {
  const { carry } = opts, back2 = side > 2, empty = carry === "empty", comic = carry === "comic";
  const full = carry === "full";
  const slosh = full ? face2 * Math.max(-1, Math.min(1, opts.slosh || 0)) : 0;
  const danger = full ? Math.min(1, Math.max(0, opts.danger || 0)) : 0;
  const rise2 = Math.max(full ? brace : 0, amount((danger - 0.16) / 0.75));
  let k = (comic ? 190 : 206) / 200;
  const dirOffset = [0, 39, 73, 57, 0][side] + (full ? pace3 * [0, 60, 0, 55, 0][side] : 0) + (side === 2 && full ? turn * 57 : 0) - (side === 2 ? 20 * tuck : 0);
  const holding = (back2 ? 1 : -1) * face2;
  let x = 171 + dirOffset + (empty ? -holding * 12 + step * 7 : slosh * 4) + (full ? step * pace3 * 8 : 0);
  let y = (comic ? 293 : empty ? 315 : 312) + (back2 ? -12 : 0) + (empty ? Math.sin(t * 3) * 1.45 + step * 5 : Math.sin(t * 3.1) * 1.25 + bob * 0.56) - rise2 * 12 - (full ? pace3 * 9 : 0);
  let angle = (empty ? 0.065 * step - 0.035 * holding : comic ? -0.035 + 0.02 * Math.sin(t * 2) : 0.048 * slosh + 0.014 * step) - bend * 41e-4;
  const q = place?.q || 0, release3 = place?.release || 0;
  if (place) {
    const theta = bend * 41e-4, dx = place.x - 169, dy = place.y - 299;
    x += (169 + dx * Math.cos(theta) + dy * Math.sin(theta) - x) * q;
    y += (299 + dy * Math.cos(theta) - dx * Math.sin(theta) - y) * q - 13 * Math.sin(Math.PI * q);
    angle += (-theta - angle) * q;
    k += (place.width / 200 - k) * q;
  }
  const co = Math.cos(angle) * k, si = Math.sin(angle) * k;
  const anchors = [];
  for (const s of [1, -1]) {
    const near = s < 0, reach = dirOffset * (near ? 0.78 : 0.55);
    if (empty && s !== holding) {
      const x0 = 171 + s * 78;
      const ex2 = x0 + s * (43 - 7 * step - 14 * tuck), ey2 = 278 + s * step * 11 + 8 * tuck;
      const hx2 = ex2 + s * (48 - 6 * step - 17 * tuck), hy2 = ey2 - 8 + s * step * 7 - 23 * tuck;
      arm(g2, x0, 220, ex2, ey2, hx2, hy2, null);
      if (!back2) change(g2, hx2, hy2, s, face2);
      else hand2(g2, hx2, hy2, "fist");
      continue;
    }
    const u = s * (comic ? 90 : 94), v = comic ? 8 : -19;
    const d = amount((release3 - (near ? 0.08 : 0)) / (near ? 0.92 : 0.86));
    const rx = x + co * u - si * v, ry = y + si * u + co * v;
    const hx = rx + (171 + s * 108 - rx) * d + s * 23 * Math.sin(d * Math.PI);
    const hy = ry + ((near ? 321 : 281) - ry) * d - (near ? 23 : 42) * Math.sin(d * Math.PI);
    const sx = 171 + s * 75 + (near ? reach * 0.37 : reach * 0.14) + q * (1 - d) * 29;
    const joint = 171 + s * (116 - rise2 * 6) + reach + (empty ? step * 4 : 0) + q * ((hx - sx) * 0.35 + 34);
    const ex = joint + (171 + s * 95 - joint) * d;
    const ey = 278 + (comic ? 4 : 0) + (back2 ? -5 : 0) - rise2 * 4 + step * s * (empty ? 6 : 2) + q * (hy - 280) * 0.52 * (1 - d) - d * (near ? 0 : 14);
    arm(g2, sx, 222, ex, ey, hx, hy, null);
    if (d > 0.08 && !near) hand2(g2, hx, hy, d < 0.58 ? "loose" : "fist");
    else anchors.push({ u, v, s, d, hx, hy });
  }
  g2.save();
  g2.translate(x, y);
  g2.rotate(angle);
  g2.scale(k, k);
  if (comic) drawComic(g2, 0, 0, 200);
  else drawBasin(g2, 0, 0, 200, { full, t, slosh, danger, curd: opts.curd == null ? void 0 : face2 * opts.curd });
  for (const { u, v, s, d } of anchors) if (!d) grip(g2, u, v, s, comic);
  g2.restore();
  for (const { s, d, hx, hy } of anchors) if (d) {
    if (d < 0.18) grip(g2, hx, hy, s, false);
    else hand2(g2, hx, hy, d < 0.62 ? "loose" : "fist", s < 0);
  }
}
function drawKid(g2, w, a, h, t, op = {}) {
  const { mood: mood2 = "idle", speaking = 0, look = 0, lean = 0, carry } = op;
  const coinOnly = carry === "coin";
  const occupied = carry === "comic" || carry === "empty" || carry === "full" || coinOnly;
  const gesture = occupied ? "" : op.gesture || "";
  const z = h / 452, dir2 = a.shown, face2 = dir2 === 0 || Math.abs(dir2) === 4 ? 1 : Math.sign(dir2), side = Math.abs(dir2), back2 = side > 2;
  let view3 = side === 4 ? 3 : side === 3 ? 4 : side === 0 ? 1 : side === 1 ? 2 : 0;
  const moving = !!a.walk;
  const pace3 = op.rush != null ? amount(+op.rush) : op.shoes ? a.pace || 0 : 0;
  const carryFull = carry === "full";
  const brace = carryFull ? amount(op.steady != null ? +op.steady : ((op.danger || 0) - 0.38) / 0.5) : 0;
  const enter = moving ? amount((a.striding || 0.16) / 0.13) : 1 - amount((a.rest ?? 1) / 0.17);
  const courier = carryFull && side === 2 && (op.shoes || op.rush || op.steady);
  const street2 = op.shoes && w.bounds;
  const clear2 = street2 ? (face2 < 0 ? w.x : 960 - w.x) / z : Infinity;
  const gather = street2 ? amount((240 - Math.min(w.x, 960 - w.x) / z) / 47) : 0;
  const extend = amount((clear2 - 232) / 123);
  const turn = courier && !op.setDown ? op.profile ? 1 : Math.max(enter, brace, pace3) * extend : 0;
  const inward = street2 ? Math.max(-54, Math.min(54, Math.max(0, 199 - w.x / z) - Math.max(0, 199 - (960 - w.x) / z))) * face2 : 0;
  const blink2 = op.blink || [1.4, 3.16, 5.11, 7.6, 11, 13.4, 15, 18.5].some((v) => t % 20 >= v && t % 20 < v + 0.102);
  const actBeat = op.accent || 0;
  const reach = gesture === "point" && !moving && !back2;
  const spread = gesture === "spread" && !moving && !back2;
  const snack2 = gesture === "snack" || gesture === "bite" || gesture === "orange";
  const stash = gesture === "hide", paper5 = gesture === "paper", packet = gesture === "packet";
  const think = gesture === "thinking" && !moving && !back2;
  const setDown = carryFull && !back2 && op.setDown;
  const q = setDown ? amount(setDown.progress) : 0, release3 = setDown ? amount(setDown.release || 0) : 0;
  const stoop = q * (1 - release3);
  const b = (a.bob || 0) * (carryFull ? 0.66 : 1) - stoop * 9;
  const drift = (a.shift || 0) * face2;
  const scene = setDown?.table && g2.getTransform();
  g2.save();
  g2.translate(w.x, w.y);
  g2.scale(z * face2, z);
  g2.translate(-171, -453);
  g2.lineCap = "round";
  g2.lineJoin = "round";
  const feet = a.feet ? [...a.feet] : [{ x: -52, y: 0, s: -1, lift: 0 }, { x: 55, y: 0, s: 1, lift: 0 }];
  const settling = op.shoes && side === 2 && a.end && a.landing && a.rest < 0.168;
  const depth = moving || settling ? Math.abs(a.v) : 1;
  const separation = feet[0].x - feet[1].x;
  const hipSpan = Math.min(a.hips ?? 50, Math.abs(separation) * 0.5);
  const lateral = (moving || settling) && depth < 0.52;
  if (lateral) feet.sort((a2, b2) => (b2.s - a2.s) * face2);
  else feet.sort((a2, b2) => a2.y - b2.y);
  for (const f of feet) {
    const hip = 171 + drift + (f.x >= (feet[0].x + feet[1].x) * 0.5 ? 1 : -1) * face2 * hipSpan;
    const delta = 171 + f.x * face2 - hip, trail2 = f.x * (a.u || 0) < 0;
    const knee = (a.u || 0) * face2;
    const bend2 = moving || settling ? knee * (f.lift * 0.65 + 4) + Math.max(-9, Math.min(14, delta * 0.11)) : 0;
    const outward = !moving && !settling || depth > 0.82 || side === 0 || side === 4 ? f.s * face2 < 0 : knee < 0;
    const spring2 = lateral && op.shoes && side === 2 && knee > 0.55 ? pace3 * (carryFull ? 0.67 : 1) : 0;
    const phase = settling ? a.end.phase : a.phase;
    const p2 = Number.isFinite(phase) ? phase : 0;
    const raised = (settling ? a.landing[f.s > 0 ? 1 : 0].lift : f.lift) > 1e-3;
    const toe = spring2 * (raised ? 1 - amount(p2 / 0.39) : amount((p2 - 0.56) / 0.44));
    const roll2 = 1.09 * toe;
    const tx = 38 * (1 - Math.cos(roll2)) + 31 * Math.sin(roll2);
    const ty = 31 * (1 - Math.cos(roll2)) - 38 * Math.sin(roll2);
    const reach2 = raised ? amount((p2 - 0.48) / 0.23) * (1 - amount((p2 - 0.77) / 0.23)) * spring2 : 0;
    const curl = roll2 - 0.5 * reach2 + (lateral && trail2 ? f.lift * 8e-3 : 0);
    let ankle = f.x * face2 + tx;
    if (street2) {
      const near2 = (face2 > 0 ? w.x : 960 - w.x) / z;
      ankle = Math.max(-near2 + (outward ? 60 : 45), Math.min(clear2 - (outward ? 45 : 60), ankle));
    }
    leg(g2, hip, 171 + ankle, 453 + f.y - f.lift + ty, bend2, outward, curl, op.shoes, back2, spring2);
  }
  g2.save();
  const bend = (a.lean || 0) * face2 + lean + stoop * 33;
  g2.translate(drift + inward, -b + actBeat * 1.4);
  const step = (a.swing || 0) * face2;
  const swing = step, front = side === 0 || side === 4;
  if (turn > 0.43) {
    sideBasin(g2, op, t, face2, step, pace3 * extend, brace, blink2, b, a.reach || 0, amount((turn - 0.43) / 0.57));
    g2.restore();
    g2.restore();
    return;
  }
  const held2 = snack2 || paper5 || stash || packet;
  const boast = gesture === "boast" && !moving && !back2;
  const freeNear = !held2 && !think && !boast;
  function strideArm(near2) {
    const s = near2 ? -1 : 1;
    if (front) {
      const f = s * swing * (back2 ? -1 : 1);
      arm(g2, 171 + s * 76, 222, 171 + s * (96 - 12 * f), 282 - 11 * f, 171 + s * (102 - 21 * f), 315 - 25 * f, "fist");
    } else {
      const amt = near2 ? swing : -swing;
      const shoulder3 = near2 ? 92 : 243;
      const arc2 = amt * (0.91 + 0.33 * pace3) + s * 0.08;
      const fore = arc2 + 0.42 + Math.max(0, amt) * 0.27 + pace3 * (0.22 + Math.max(0, amt) * 0.37);
      const x = shoulder3 + 65 * Math.sin(arc2), y = 219 + 65 * Math.cos(arc2);
      arm(g2, shoulder3, 219, x, y, x + 48 * Math.sin(fore), y + 48 * Math.cos(fore), "fist");
    }
  }
  const tuck = op.hide ?? amount((t - 2.74) / 0.25);
  const pride = op.boast ?? 1;
  const hiddenFar = stash && !back2 && face2 < 0;
  function tuckArm() {
    const arc2 = Math.sin(Math.PI * tuck);
    const x = 80 - 40 * tuck - 18 * arc2, y = 285 - 18 * tuck - 3 * arc2;
    arm(g2, 82, 223, x, y, 79 + 20 * tuck - 65 * arc2, 337 - 47 * tuck - 8 * arc2, "cracker", false, -arc2 * 0.24);
  }
  function far() {
    if (packet) {
      arm(g2, 239, 225, 280, 267, 278, 301, "fist");
      return;
    }
    if (hiddenFar) {
      g2.save();
      g2.translate(342, 0);
      g2.scale(-1, 1);
      tuckArm();
      g2.restore();
    } else if (boast) {
      const elbow = 1.45 - 0.9 * pride, wrist2 = 1.56 - 0.56 * pride;
      const x = 90 - 63 * Math.cos(elbow), y = 219 + 64 * Math.sin(elbow);
      arm(g2, 90, 219, x, y, x + 43 * Math.cos(wrist2), y + 47 * Math.sin(wrist2), "fist", true);
    } else if (paper5) arm(g2, 239, 225, 300, 288, 274, 293, null);
    else if (reach) offer(g2, 1, op.reach ?? 1, actBeat, true);
    else if (spread) offer(g2, 1, op.open ?? 1, actBeat);
    else if (moving || a.rest < 0.115) strideArm(false);
    else if (back2) arm(g2, 241, 222, 284, 288, 295, 323, "fist");
    else {
      path(g2, "M235 204 Q280 193 284 226 L283 264 L247 267Z", red);
      path(g2, "M260 265 L279 264 L275 303 Q289 310 275 318 L257 327 L253 315 Q252 305 258 301Z", skin2);
    }
  }
  function near() {
    if (paper5) arm(g2, 99, 224, 51, 288, 81, 293, null);
    else if (stash && !hiddenFar) tuckArm();
    else if (snack2 && back2) arm(g2, 87, 226, 40, 280, 31, 292, gesture === "orange" ? "orange" : "cracker", true);
    else if (!freeNear && !hiddenFar) return;
    else if (spread) offer(g2, -1, op.open ?? 1, actBeat * 0.76);
    else if (moving || a.rest < 0.115) strideArm(true);
    else if (back2) arm(g2, 86, 205, 64, 279, 73, 316, "fist");
    else if (gesture === "shy") arm(g2, 79, 205, 23, 200, 52, 137, "fist");
    else {
      path(g2, "M71 274 L95 276 L91 332 Q99 345 90 352 L78 355 Q62 347 69 337 L75 332Z", skin2);
      path(g2, "M93 216 Q68 207 57 226 L54 278 Q81 283 106 279 L110 248", red);
    }
  }
  if (paper5 && back2) {
    path(g2, "M47 248 L289 244 L285 297 L57 298Z", "#eee9d9", 3.3);
    path(g2, "M50 257 L284 253 M53 269 L280 264", null, 2.2, "#877e76");
  }
  if (!occupied && (!front || paper5)) far();
  const behind = stash && !back2 && !hiddenFar && tuck > 0.52 || snack2 && back2 || paper5;
  if (behind) near();
  if (coinOnly) {
    if (back2) tender(g2, side, face2, t, step, gather);
    if ((back2 ? -face2 : face2) < 0) far();
  } else if (occupied && back2) parcel(g2, op, side, face2, t, step, 0, b, pace3 * extend, brace, 0, gather);
  path(g2, "M75 294 Q159 276 262 295 L263 355 L183 365 L178 357 L169 366 L76 378Z", shorts, 2.9);
  path(g2, "M173 358 L182 353", null, 3);
  g2.save();
  g2.translate(169, 299);
  g2.rotate(bend * 41e-4);
  g2.translate(-169, -299);
  path(g2, "M72 338 Q75 308 73 287 L68 213 Q62 184 82 176 L248 171 Q267 179 267 230 L263 275 L264 319 Q247 323 231 321 Q154 337 72 338Z", red);
  if (coinOnly) {
    if ((back2 ? -face2 : face2) > 0) near();
    if (!back2) tender(g2, side, face2, t, step, gather);
  } else if (occupied) {
    if (!back2) {
      if (scene) {
        g2.save();
        g2.setTransform(scene.a, scene.b, scene.c, scene.d, scene.e, scene.f);
        setDown.table(g2);
        g2.restore();
      }
      const place = setDown ? {
        q,
        release: release3,
        x: 171 + (setDown.x - w.x) * face2 / z - drift - inward,
        y: 453 + (setDown.y - w.y) / z + b - actBeat * 1.4,
        width: setDown.w / z
      } : null;
      parcel(g2, op, side, face2, t, step, bend, b, pace3 * extend, brace, Math.min(1, turn / 0.43), gather, place);
    }
  } else {
    if (front && !paper5) far();
    if (!behind) near();
  }
  g2.save();
  g2.translate(167, 196);
  if (op.chin && !back2) {
    const nod = amount(op.chin);
    g2.translate(-6 * nod, -5 * nod);
    g2.rotate(-0.139 * nod);
  }
  if (occupied && !back2) {
    const down2 = carry === "comic" ? 0.08 + 0.02 * Math.sin(t * 3) : carry === "full" ? 0.079 * amount(op.danger || 0) : 0;
    g2.rotate(down2);
  }
  g2.rotate((mood2 === "impish" ? -0.018 : mood2 === "wow" ? -0.062 : mood2 === "smile" ? -0.055 : 0) + step * 0.022 + (op.tilt || 0) * (mood2 === "laugh" || mood2 === "chuckle" ? 1 : 0.56) + actBeat * 0.035);
  g2.translate(-167, -196);
  if (side === 2 && pace3 * extend > 0.42 && (!occupied || carry === "empty") && !gesture) {
    puff(g2, pace3, brace > 0.4, blink2, speaking, t, a.reach || 0);
  } else {
    if (carryFull && pace3 > 0) g2.translate(step * 3 * pace3, -5 * pace3);
    const inspect = setDown ? 1 - amount(release3 * 1.8) : carryFull ? 0.49 * brace : 0;
    heads(g2, view3, brace > 0.47 && !back2 ? "wow" : mood2, blink2, speaking, look * face2, inspect);
    if (brace > 0.37 || carryFull && pace3 > 0.79 && back2) {
      g2.save();
      g2.translate(back2 ? 90 : 66, 112 + Math.round(t * 12 % 7) * 2);
      path(g2, "M0 -3 Q-17 33 -8 40 Q0 49 8 41 Q13 37 0 -3Z", "#edf5e4", 1.6, "#ac846c");
      g2.restore();
    }
  }
  g2.restore();
  if (boast) {
    g2.save();
    g2.translate(224, 227);
    g2.rotate((1 - pride) * 1.65 + actBeat * 0.073 * pride);
    g2.translate(-224, -227);
    path(g2, "M201 231 L278 184 Q284 179 290 184 L307 218 L261 252 Q238 276 221 252", red, 3.7);
    path(g2, "M289 186 Q313 177 318 162 L323 148 Q327 141 332 149 L330 162 L341 146 Q348 140 348 150 L342 164 Q359 149 358 160 L348 177 Q328 198 304 206Z", skin2, 3.3);
    g2.restore();
  } else if (packet) {
    const q2 = op.lift ?? 1, x = 257 - 39 * q2, y = 315 - 40 * q2 + 4 * (op.rustle || 0);
    arm(g2, 97, 226, 139 + q2 * 4, 295 - 6 * q2, x - 36, y + 10, null);
    g2.save();
    g2.translate(x, y);
    g2.rotate(-0.06 + 0.19 * q2);
    if (op.packetVisible !== false) placeProp(g2, "snack", 0, 0, 2.72, 0, 1.41);
    grip(g2, -37, 6, -1, true);
    g2.restore();
  } else if (paper5 && !back2) {
    g2.save();
    g2.translate(0, Math.round(Math.sin(t * 5) * 3));
    newspaper2(g2);
    g2.restore();
  } else if (snack2 && !back2) {
    const story = gesture === "bite" && t >= 1.02 && t < 2.74;
    const lift2 = op.raise ?? (story ? 1 - amount((t - 2.38) / 0.36) : 1);
    const bite = op.bite ?? (story ? amount((t - 1.02) / 0.21) * (1 - amount((t - 1.8) / 0.3)) : gesture === "bite" ? 1 : 0);
    const nibble = op.bite === void 0 && t > 1.24 && t < 1.79 ? Math.sin((t - 1.24) * Math.PI * 4 / 0.55) : 0;
    const orange2 = gesture === "orange";
    const hx = view3 === 1 ? 267 : view3 === 2 ? 252 : 246;
    const hy = view3 === 1 ? 250 : 249;
    const x = 79 + lift2 * (104 + bite * (hx - 183));
    const y = 337 + lift2 * ((orange2 ? -40 : -49) + bite * (hy - 288) + nibble * 4);
    const ex = 80 + lift2 * (52 + (hx - 183) * 0.61 * bite), ey = 285 + lift2 * (19 - 13 * bite + 13 * Math.sin(Math.PI * lift2));
    arm(g2, 81 + lift2 * (14 + 13 * bite), 222 + lift2 * 15, ex, ey, x, y, orange2 ? "orange" : "cracker", false, bite * 0.11);
  } else if (think) {
    const q2 = op.think ?? 1;
    const e2 = 80 + (view3 === 1 ? 73 : 63) * q2, f = 285 + 10 * q2 + 7 * Math.sin(q2 * Math.PI);
    const rotation = 1.55 - (view3 === 1 ? 2.22 : view3 === 2 ? 2.28 : 2.24) * q2;
    const l = 54 + (view3 === 1 ? 3 : view3 === 2 ? 9 : 16) * q2;
    arm(g2, 82 + 20 * q2, 222 + 17 * q2, e2, f, e2 + l * Math.cos(rotation), f + l * Math.sin(rotation), "fist");
  }
  g2.restore();
  g2.restore();
  g2.restore();
}

// mom.js
var { ink: INK, skin: skin3, hair: hair2, blouse, skirt, mouth: mouth2, detail: brown, black: pupil } = misaePaint;
var paths2 = /* @__PURE__ */ new Map();
var limit = (n, a, b) => Math.max(a, Math.min(n, b));
var actor = { t: -1, emotion: "idle", face: 0 };
function path2(d) {
  if (paths2.has(d)) return paths2.get(d);
  const p2 = new Path2D(d);
  if (!/\d\.\d{2}/.test(d) && paths2.size < 320) paths2.set(d, p2);
  return p2;
}
function paint(g2, d, f, w = 3.1, c = INK) {
  const p2 = path2(d);
  if (f) {
    g2.fillStyle = f;
    g2.fill(p2);
  }
  if (w) {
    g2.strokeStyle = c;
    g2.lineWidth = w;
    g2.stroke(p2);
  }
}
function pen(g2, d, w = 2.6, c = INK) {
  paint(g2, d, null, w, c);
}
function oval3(g2, x, y, w, h, f, sw = 0, angle = 0) {
  g2.fillStyle = f;
  g2.beginPath();
  g2.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
  g2.fill();
  if (sw) {
    g2.lineWidth = sw;
    g2.strokeStyle = INK;
    g2.stroke();
  }
}
var mix = (a, b, q) => a + (b - a) * q;
function timeBlend(t, d) {
  let q = limit(t / d, 0, 1);
  return q * q * (3 - 2 * q);
}
async function loadMom() {
  actor = { t: -1, emotion: "idle", face: 0 };
}
var marks = [
  { start: 3.3, length: 0.93, dx: -41, dy: 6, pairs: 2 },
  { start: 7.73, length: 0.91, dx: -48, dy: -26, pairs: 2 },
  { start: 16, length: 1.5, dx: 86, dy: 16, pairs: 3 },
  { start: Infinity, dx: -96, dy: 0, pairs: 2 }
];
function progress(m, t, makeSpace) {
  return m.length ? timeBlend(t - m.start, m.length) : timeBlend(makeSpace, 1);
}
function momPosition(t, makeSpace = 0) {
  let x = 738, y = 408;
  for (const m of marks) {
    const q = progress(m, t, makeSpace);
    x += m.dx * q;
    y += m.dy * q;
  }
  return { x, y };
}
function stance(t, x, height) {
  const m = marks.find((s) => s.start <= t && t < s.start + s.length) ?? (t >= 20 ? marks[3] : null);
  if (!m || height > 350) return null;
  if (m.length ? Math.abs(momPosition(t).x - x) > 0.1 : Math.abs(height - 274.76) > 0.1) return null;
  const p2 = m.length ? progress(m, t, 0) : limit((735 - x) / 96, 0, 1);
  if (p2 <= 0 || p2 >= 1) return null;
  const clock2 = m.length ? (t - m.start) / m.length : 0.5 - Math.sin(Math.asin(1 - 2 * p2) / 3);
  const frame2 = clock2 * m.pairs, cycle2 = Math.floor(frame2), within = (frame2 - cycle2) * 2;
  const leading = m.dx < 0 ? 1 : 0;
  const dir2 = m.dx < 0 ? -1 : 1;
  const wave = Math.sin(within * Math.PI), step = wave * wave;
  return {
    // The hips anticipate each transfer, while the heel under load stays
    // fixed in room coordinates until the other shoe has touched down.
    sway: -dir2 * wave * 5,
    step,
    foot(k) {
      const swing = limit(k === leading ? within : within - 1, 0, 1);
      const target = mix(timeBlend(cycle2 / m.pairs, 1), timeBlend((cycle2 + 1) / m.pairs, 1), timeBlend(swing, 1));
      const drift = target - p2;
      const lift2 = Math.sin(swing * Math.PI) ** 2;
      const scale2 = 765 / height;
      const j = m.dy * drift;
      const ratio = 1 + j * 0.84 / height;
      return {
        x: 228 + ((k ? 197 : 254) - 228) * ratio + m.dx * drift * scale2,
        y: 824 + j * scale2 - lift2 * 19,
        bend: lift2 * dir2 * 11,
        tilt: -dir2 * Math.sin(swing * 2 * Math.PI) * lift2 * 0.108
      };
    }
  };
}
function legs(g2, stance2) {
  for (const k of [1, 0]) {
    const h = k ? 197 : 254;
    const { x, y, bend, tilt } = stance2?.foot(k) ?? { x: h, y: 824, bend: 0, tilt: 0 };
    const knee = mix(h, x, 0.44) - 8 + bend;
    paint(g2, `M${h - 15} 629 L${h + 13} 629 Q${knee + 11} 709 ${x + 5} ${y - 17} L${x + 7} ${y + 8} L${x - 15} ${y + 9} Q${x - 5} ${y - 11} ${x - 5} ${y - 20} Q${knee - 9} 716 ${h - 15} 629 Z`, skin3);
    g2.save();
    g2.translate(x, y);
    g2.rotate(tilt);
    if (k) {
      paint(g2, "M-6 -18 Q-6 -10 -15 0 L-25 16 Q-28 22 -22 24 Q-12 26 1 25 Q8 24 7 14 L5 0 L4 -18", skin3, 2.8);
      pen(g2, "M-18 19L-19 23 M-13 20L-14 24", 1.3, brown);
    } else {
      paint(g2, "M-6 -18 Q-4 -8 -12 6 Q-16 13 -6 16 Q9 18 25 27 Q39 32 45 27 Q50 24 42 20 L10 -3 L5 -7 L4 -18", skin3, 2.8);
      pen(g2, "M34 21 L41 26", 1.3, brown);
    }
    g2.restore();
  }
}
function bottom(g2, sway) {
  paint(g2, `M191 405 C177 478 168 555 ${153 + sway} 639 Q215 666 ${297 + sway} 647 C310 578 299 476 278 407 Z`, skirt, 3.25);
  pen(g2, "M198 423 Q203 431 216 432 M272 427 Q281 439 281 454", 1.7, misaePaint.crease);
}
function torso(g2) {
  paint(g2, "M168 266 L203 258 L269 251 Q294 251 316 261 L307 318 L299 343 L285 419 L189 424 L181 354 L172 288 Z", blouse, 3.25);
  paint(g2, "M218 218 C219 242 221 254 201 258 L236 307 Q241 311 246 302 L282 255 Q268 252 263 225 Z", skin3, 2.6);
  paint(g2, "M218 228 L267 245 L266 254 L243 272 L218 250 Z", misaePaint.neck, 0);
  pen(g2, "M217 214 Q224 252 202 258 M262 225 L267 248", 2.4);
  pen(g2, "M181 356 L181 312 M299 314 L304 297", 2.2);
}
function cloth(g2, cx, cy, lift2, angle) {
  g2.save();
  g2.translate(cx, cy);
  g2.rotate(angle);
  paint(g2, "M-51 0 L51 0 C48 21 35 57 39 100 Q35 105 10 103 C-8 101 -49 109 -65 101 C-67 94 -53 38 -51 0 Z", misaePaint.towelBack, 2.9);
  paint(g2, `M-52 0 Q-12 ${lift2} 52 0 C53 17 39 60 41 90 Q30 97 6 93 C-16 90 -40 102 -61 92 Q-58 66 -52 0 Z`, misaePaint.towel, 3.1);
  pen(g2, "M-58 77 C-28 85 -9 74 8 78 Q27 81 40 76", 4.6, misaePaint.lightStripe);
  pen(g2, "M-59 85 C-35 92 -11 82 10 86 Q30 87 39 84", 2.2, misaePaint.stripe);
  pen(g2, "M-45 10 Q-32 22 -38 47 M39 10 C29 20 34 37 25 44", 1.9, misaePaint.shadow);
  g2.restore();
}
function arms(g2, cy, cx, tip, crease, point3, dir2, bob, packet) {
  const p2 = point3;
  g2.save();
  if (p2 > 0 && dir2 > 0) {
    g2.translate(490, 0);
    g2.scale(-1, 1);
    cx = 490 - cx;
    tip = -tip;
  }
  const radius = 52 * Math.cos(tip), rise2 = 52 * Math.sin(tip);
  const xa = cx - radius, xb = mix(cx + radius, 278, p2), ya = cy - rise2, yb = mix(cy + rise2, 391 + bob * 0.16, p2);
  const ex = 347 + (yb - 353) * 0.15, ey = 373 + (yb - 333) * 0.44;
  paint(g2, `M310 321 L331 312 L${ex + 10} ${ey - 8} Q${ex + 12} ${ey} ${ex + 6} ${ey + 6} L${ex - 5} ${ey + 14} Q${ex - 14} ${ey + 18} ${ex - 18} ${ey + 10} L${xb - 5} ${yb + 9} L${xb + 2} ${yb - 10} L${ex - 19} ${ey - 19} Z`, skin3);
  paint(g2, "M309 260 Q333 262 340 263 C353 263 352 278 354 286 Q358 306 358 326 Q336 326 311 338 L302 294", blouse, 3.3);
  pen(g2, "M301 295 L308 319 M313 330 L310 299", 1.7, brown);
  const arc2 = Math.sin(p2 * Math.PI);
  const elx = mix(145, 103, p2) - 14 * arc2, ely = mix(390 + (ya - 341) * 0.34, 352 + bob * 0.14, p2) + 6 * arc2;
  const sx = mix(151, 113, p2), sy = mix(343, 314, p2);
  const wristX = mix(xa - 3, 27, p2), wristY = mix(ya + 7, 373 + bob, p2) - 17 * arc2;
  function limb2(col2, w) {
    g2.lineWidth = w;
    g2.strokeStyle = col2;
    g2.beginPath();
    g2.moveTo(sx + 17 + 10 * p2, sy - 13 + 6 * p2);
    g2.lineTo(elx, ely);
    g2.lineTo(wristX, wristY);
    g2.stroke();
  }
  limb2(INK, 30);
  limb2(skin3, 24);
  paint(g2, `M179 265 Q164 262 ${156 - 11 * p2} 278 L${sx - 12} ${sy} Q${sx + 10} ${sy + 4} ${sx + 39} ${sy + 5 + 24 * p2} L202 309`, blouse, 3.3);
  pen(g2, `M202 294 L201 315 M193 327 L${183 - 6 * p2} ${303 + 9 * p2}`, 2, brown);
  g2.save();
  g2.translate(xb, yb);
  g2.rotate(tip * (1 - p2) - 0.83 * p2);
  g2.scale(1 - 0.38 * p2, 1 + 0.2 * p2);
  cloth(g2, -52, 0, crease, 0);
  g2.restore();
  g2.save();
  g2.translate(wristX, wristY);
  if (packet) {
    g2.rotate(-0.12);
    placeProp(g2, "snack", -25, -6, 2.65, 0, 1.36);
    paint(g2, "M10 8 Q3 18 -10 16 Q-19 23 -22 13 Q-31 11 -26 4 Q-32 -3 -21 -4 L-8 -4 L-19 -10 Q-24 -16 -16 -19 L2 -12 L9 -6", skin3, 3.05);
    pen(g2, "M-27 4L-14 5 M-22 12L-13 11", 1.9, brown);
  } else if (p2 > 0.42) {
    g2.rotate(mix(-0.32, -0.17 - bob * 0.012, p2));
    g2.scale(0.49 + 0.51 * timeBlend(p2 - 0.42, 0.41), 1);
    paint(g2, "M9 -8 Q-1 -17 -16 -14 Q-30 -12 -51 -10 Q-59 -9 -54 -2 Q-52 0 -28 -1 Q-32 5 -27 8 Q-29 15 -22 15 Q-22 21 -14 20 Q-4 18 11 9", skin3, 3.05);
    pen(g2, "M-28 -1 L-21 -3 M-27 8 Q-22 8 -17 5 M-22 15 L-15 12", 1.95, brown);
  } else if (p2 > 0.14) {
    g2.rotate(-0.18);
    paint(g2, "M11 -7 Q7 -17 -5 -18 Q-14 -18 -20 -11 Q-26 -7 -21 0 Q-24 6 -17 9 Q-18 15 -11 16 Q-6 20 0 16 L9 10", skin3, 3);
    pen(g2, "M-21 0 L-13 -1 M-17 9 L-11 6 M-11 16 L-6 11", 1.8, brown);
  } else {
    g2.rotate(tip);
    paint(g2, "M-10 -4 Q-8 -13 -1 -16 Q4 -20 9 -17 L23 -10 Q27 -6 22 -4 Q27 1 21 2 Q23 8 16 7 Q16 11 12 11 L4 10 L-4 17", skin3);
    pen(g2, "M23 -3 L9 -9 M21 3 L8 -3 M16 7 L8 3", 1.85, brown);
  }
  g2.restore();
  g2.save();
  g2.translate(xb, yb);
  g2.rotate(tip - 0.24 * p2);
  paint(g2, "M8 -3 Q6 -8 0 -10 L-12 -9 Q-16 -7 -23 -5 Q-28 -2 -22 1 L-12 2 Q-9 6 -12 10 L-17 18 Q-25 26 -28 34 Q-22 37 -17 32 Q-17 38 -8 33 C-4 35 2 28 5 23 L13 17", skin3, 2.9);
  pen(g2, "M-17 32 L-8 20 M-9 33 L-1 22", 1.8, brown);
  g2.restore();
  g2.restore();
}
function eyelids(g2, wink, mood2, glance) {
  const happy = mood2 === "happy", speaking = mood2 === "call", wide = mood2 === "surprised" || mood2 === "scold", watch = mood2 === "wait" || mood2 === "dry";
  if (mood2 === "dry") pen(g2, "M198 169 Q213 170 230 176 M251 173 Q269 162 281 165", 2.5);
  else if (mood2 === "scold") pen(g2, "M190 150 Q193 145 205 152 Q218 170 237 178 M249 174 Q268 165 279 146", 4.3);
  else if (wide) pen(g2, "M190 164 Q207 129 231 157 M257 151 Q269 133 286 156", 2.6);
  else if (happy) pen(g2, "M196 174 Q208 157 228 167 M257 161 Q278 147 284 164", 2.4);
  else if (speaking) pen(g2, "M196 168 Q210 157 232 173 M257 170 Q271 159 282 164", 2.5);
  else if (watch) pen(g2, "M200 168 Q216 169 229 177 M253 170 Q266 158 282 161", 2.7);
  else pen(g2, "M199 171 Q215 145 229 168 M255 165 Q270 142 284 160", 2.1);
  if (wink || happy) {
    pen(g2, happy ? "M206 197 Q217 172 238 193 M249 189 Q264 165 274 185" : "M204 191 Q218 206 234 192 M251 190 Q264 203 275 185", 3.1);
    return;
  }
  pen(g2, wide ? "M202 185 Q212 161 236 177 M248 175 Q261 150 282 174" : watch ? "M205 190 L237 186 M248 184 L274 180" : "M203 186 Q218 163 237 184 M249 179 Q264 157 278 178", 2.2);
  const r = wide ? 17 : 15, height = mood2 === "dry" ? 10 : watch ? 6 : r, shift = watch ? 3 : 0, base3 = 196 + shift;
  oval3(g2, 222, base3, r, height, pupil, 0, 0.1);
  oval3(g2, 261, base3 - 5, r - 2.3, height - 0.6, pupil, 0, 0.25);
  if (watch) {
    paint(g2, "M198 185 L240 180 L239 189 L205 191 Z M245 176 L278 173 L277 183 L243 188 Z", skin3, 0);
    pen(g2, "M204 191 L237 189 M246 188 L274 182 M213 209 L231 206 M258 201 L271 203", 1.9);
  }
  oval3(g2, 225 + glance, base3 + 3, wide ? 6.7 : 5.8, watch ? 3.4 : wide ? 7 : 6.2, misaePaint.glint, 0, 0.33);
  oval3(g2, 263 + glance, base3 - 2, wide ? 6.1 : 5.1, watch ? 3.1 : wide ? 6.5 : 5.9, misaePaint.glint, 0, 0.3);
}
function head(g2, dir2, t, ang, cue, blink2, level, lean, glance, mid3) {
  g2.save();
  g2.translate(240, 236 + lean);
  g2.rotate(mid3 ? 0 : dir2 * ang);
  g2.scale(mid3 ? 1 : dir2, 1);
  g2.translate(-240, -236);
  paint(g2, "M181 226 C158 246 137 240 132 213 Q127 182 155 169 Q168 166 167 155 Q165 140 185 148 Q189 150 193 143 L225 96 Q229 88 238 95 L275 127 Q287 127 301 123 Q316 118 314 134 Q313 145 322 143 Q338 141 333 155 Q328 166 339 168 C372 171 371 221 351 235 Q338 244 327 237 Q317 232 309 242 Q303 253 293 245 Q286 240 282 247 Q277 252 268 248 L220 243 Q206 250 202 242 Q199 237 193 244 Q184 250 181 239 Q180 235 176 235 Z", hair2, 3.5);
  if (mid3) {
    paint(g2, "M183 189 L237 123 L297 186 Q309 174 319 191 Q330 214 301 210 L241 265 L179 211 Q153 218 159 196 Q167 179 183 189Z", skin3, 3.3);
    paint(g2, "M184 187 L207 151 L204 172 L234 135 L255 173 L259 142 L277 166 L275 151 L299 186 L303 138 L235 109 L185 144Z", hair2, 0);
    pen(g2, "M184 187 L207 151 L204 172 L234 135 L255 173 L259 142 L277 166 L275 151 L299 186", 2.9);
    pen(g2, "M222 112 Q214 96 203 97 M236 117 L255 111", 2.05, brown);
  } else {
    pen(g2, "M273 126 Q295 91 297 104 M268 121 Q284 115 304 118", 2.05, brown);
    paint(g2, "M184 199 L192 178 L234 132 Q244 128 257 141 L301 176 Q278 197 279 216 L280 236 L256 266 L191 213 Q158 223 159 215 C161 201 179 173 184 199 Z", skin3, 3.45);
    paint(g2, "M186 184 L214 142 L208 170 Q220 166 235 136 L256 171 L258 139 L276 165 L271 143 L305 179 L304 149 L242 110 L209 117 Z", hair2, 0);
    pen(g2, "M194 183 L214 144 L209 172 L235 135 L256 171 L258 139 L275 164 L270 145 L305 179", 3);
    pen(g2, "M181 177 Q206 161 215 168 M256 162 Q278 148 299 168", 2.15);
  }
  g2.save();
  g2.translate(mid3 ? -2 : 0, 0);
  eyelids(g2, blink2 || mid3, cue, glance);
  if (mid3) g2.translate(-12, -2);
  pen(g2, "M251 219 Q256 222 255 227 Q252 225 251 219 Z", 2.2, brown);
  const a = level > 0.72 ? 3 : level > 0.38 ? 2 : level > 0.1 ? 1 : 0;
  if (cue === "dry") {
    if (a > 1) oval3(g2, 255, 243, a === 3 ? 10 : 8, a === 3 ? 7 : 4.5, misaePaint.mouth, 2.2, 0.05);
    else pen(g2, a ? "M245 244 Q254 246 265 242" : "M245 245 L264 241", 2.5);
  } else if (cue === "scold" && a >= 2) {
    paint(g2, "M229 233 Q234 220 249 224 Q266 218 274 230 C281 247 257 266 247 261 Q224 251 229 233Z", mouth2, 3.1, brown);
    paint(g2, "M230 234 Q232 223 247 226 Q262 219 272 230 L271 234 Q249 232 230 240Z", misaePaint.glint, 2.1);
    pen(g2, "M213 209 Q218 213 229 214 M263 205 L275 202", 2.2, brown);
  } else if (a === 3) paint(g2, "M245 238 C250 229 266 227 267 238 Q268 244 262 250 C254 259 245 252 244 248 Q239 244 245 238 Z", mouth2, 2.5, brown);
  else if (a === 2) oval3(g2, 256, 243, 9.6, 10.5, mouth2, 2.4, 0.24);
  else if (a === 1) oval3(g2, 256, 244, 6.4, 6.2, mouth2, 2.25, 0.2);
  else if (cue === "surprised") oval3(g2, 256, 245, 4.4, 6, mouth2, 2.1, -0.24);
  else if (cue === "happy") paint(g2, "M235 232 Q251 240 266 232 Q262 251 253 250 Q246 249 235 232 Z", mouth2, 2.4);
  else if (cue === "call" || cue === "scold") pen(g2, "M247 246 Q255 239 262 243", 2.9);
  else if (cue === "wait") pen(g2, "M249 244 L261 241", 2.7);
  else pen(g2, "M239 239 Q250 246 263 237", 2.45);
  g2.restore();
  g2.restore();
}
var actions = { dry: [0.041, 9, -2, -0.013], idle: [0, 0, 0, 0.02], call: [-0.035, -10, 3, -0.105], wait: [0.022, 14, -4, 0.067], happy: [0.016, 8, -4, 0.085], surprised: [-0.05, 37, 15, -0.118] };
function sample(t, keys) {
  for (let i = 1; i < keys.length; i++) {
    if (t < keys[i][0]) return mix(keys[i - 1][1], keys[i][1], timeBlend(t - keys[i - 1][0], keys[i][0] - keys[i - 1][0]));
  }
  return keys[keys.length - 1][1];
}
var fold2 = [[0, 0], [0.63, 0], [1, 1], [1.25, 1], [1.84, 0.44], [2.3, 0.38], [2.7, 0], [5.2, 0]];
function drawMom(g2, x, y, height, t, { look = -1, speaking = 0, emotion = "idle", dx = 0, packet = false, offering = false, glance, foldClock } = {}) {
  if (!actions[emotion]) emotion = "idle";
  const sign2 = look < 0 ? -1 : 1;
  if (actor.t < 0 || t < actor.t || t - actor.t > 0.6) {
    actor = { t, face: sign2, prev: sign2, pivot: t - 1, emotion, before: emotion, entered: t - 0.42, point: 0, arm: sign2, pointFrom: 0 };
  }
  if (actor.face !== sign2) {
    actor.prev = actor.face;
    actor.face = sign2;
    actor.pivot = t;
    actor.pointFrom = actor.point;
  }
  if (actor.emotion !== emotion) {
    actor.from = actor.pose ?? actions[actor.emotion];
    actor.before = actor.emotion;
    actor.entered = t;
    actor.emotion = emotion;
    actor.wasPointing = actor.point;
  }
  const current = t, age = Math.max(0, t - actor.entered), turn = t - actor.pivot;
  const dir2 = turn < 0.09 ? actor.prev : actor.face;
  const mid3 = turn >= 0.052 && turn < 0.148;
  const ext = actor.before;
  const p2 = actions[emotion].map((v, i) => mix((actor.from ?? actions[ext])[i], v, timeBlend(age, i === 1 ? 0.32 : 0.25)));
  actor.pose = p2;
  actor.t = t;
  const feet = stance(t, x, height), step = feet?.step || 0, sway = feet?.sway || 0;
  const breath = sample((current + 0.3) % 3.2, [[0, 0], [0.6, 0], [1.6, 1], [1.95, 1], [2.9, 0], [3.2, 0]]);
  const foldT = sample(((foldClock ?? current) + 0.22) % 5.2, fold2) * mix(ext === "idle" ? 1 : 0, emotion === "idle" ? 1 : 0, timeBlend(age, 0.3));
  const cue = emotion === "surprised" && age >= 0.24 ? "scold" : emotion === "happy" && age > 1.05 ? "idle" : emotion;
  const blink2 = [0.73, 3.2, 7.53, 7.91, 12.21, 17.41, 19.48].some((t0) => t % 20 >= t0 && t % 20 < t0 + 0.12);
  g2.save();
  g2.translate(x, y);
  g2.scale(height / 765, height / 765);
  g2.translate(-228, -855);
  g2.lineCap = "round";
  g2.lineJoin = "round";
  legs(g2, feet);
  g2.save();
  g2.translate(sway, -step * 5);
  bottom(g2, sway * 1.25);
  let point3 = emotion === "surprised" ? timeBlend(age - 0.075, 0.37) : ext === "surprised" ? (actor.wasPointing ?? 1) * (1 - timeBlend(age, 0.32)) : 0;
  if (turn < 0.18) point3 = Math.min(point3, actor.pointFrom * (1 - timeBlend(turn, 0.17)));
  else {
    actor.arm = sign2;
    point3 *= timeBlend(turn - 0.18, 0.23);
  }
  if (offering) {
    point3 = offering;
    actor.arm = -1;
  }
  actor.point = point3;
  const deadpan = emotion === "dry" ? sample(age, [[0, 0], [0.33, 1], [0.67, 0], [1.34, 0], [1.56, 0.5], [2.34, 0.15], [2.57, 1.1], [2.98, 0.82]]) : 0;
  const lean = mix(actor.prev, actor.face, timeBlend(turn, 0.25));
  const nod = Math.sin(Math.PI * limit(turn / 0.24, 0, 1)) ** 2;
  const finger = sample(age, [[0, 0], [0.21, -22], [0.34, 13], [0.54, 4], [0.9, -8], [1.04, 18], [1.3, 4], [1.9, 0], [2.3, 10], [2.6, 6]]);
  g2.translate(234, 435);
  g2.rotate((p2[0] + 7e-3 * breath) * lean + point3 * (0.165 + finger * 1e-3) * actor.arm);
  g2.translate(-234, -435);
  torso(g2);
  const beat = emotion === "call" ? sample(age, [[0, 0], [0.084, -4], [0.21, 7], [0.67, 0], [0.86, 4], [1.18, 0]]) : 0;
  arms(g2, 343 + p2[1] - breath * 3 - 24 * foldT + beat + step * 3, 228 + lean * (6 + foldT * 9), 0.056 * lean - foldT * 0.23, 18 + foldT * 19 + step * 5, point3, actor.arm, finger, packet);
  head(g2, dir2, current, (1 - nod) * (p2[3] - 0.065 * deadpan + foldT * 0.075 + point3 * (0.21 + finger * 2e-3) + beat * 4e-3), cue, blink2, speaking, -breath * 2.1 + beat + step * 1.8 + deadpan * 4 + nod * 7, glance ?? (emotion === "dry" ? 5 : foldT > 0.25 ? -3 : turn < 0.09 ? -5 : 0), mid3);
  g2.restore();
  g2.restore();
}

// endingC.js
var ink4 = shinPaint.ink;
var yellow = "#f2e66a";
var chestnut = "#bd6e35";
var hairline = "#743716";
var clamp2 = (x) => Math.max(0, Math.min(1, x));
var fade = (a, b, t) => {
  const q = clamp2((t - a) / (b - a));
  return q * q * (3 - 2 * q);
};
var mix2 = (a, b, q) => a + (b - a) * q;
var cache2 = /* @__PURE__ */ new Map();
function line3(g2, d, c, w = 2.35, stroke2 = ink4) {
  let p2 = cache2.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    if (cache2.size < 180 && !/\.\d\d/.test(d)) cache2.set(d, p2);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = stroke2;
    g2.stroke(p2);
  }
}
function oval4(g2, x, y, rx, ry, c, r = 0, w = 0) {
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, r, 0, 2 * Math.PI);
  g2.fillStyle = c;
  g2.fill();
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = ink4;
    g2.stroke();
  }
}
function pose(g2, x, y, z = 1, r = 0) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(r);
  g2.scale(z, z);
  g2.lineJoin = "round";
  g2.lineCap = "round";
}
function limb(g2, sx, sy, ex, ey, hx, hy, w, fill = shinPaint.skin) {
  g2.beginPath();
  g2.moveTo(sx, sy);
  g2.lineTo(ex, ey);
  g2.lineTo(hx, hy);
  g2.lineWidth = w + 4.4;
  g2.strokeStyle = ink4;
  g2.stroke();
  g2.lineWidth = w;
  g2.strokeStyle = fill;
  g2.stroke();
}
function hand3(g2, x, y, z = 1, r = 0, open2 = false) {
  pose(g2, x, y, z, r);
  line3(g2, open2 ? "M-6 -5 Q1 -10 8 -14 Q14 -16 11 -11 L8 -6 L21 -12 Q27 -13 24 -8 L17 -2 Q31 -6 30 -1 L17 4 Q25 7 22 10 L7 9 Q0 10 -6 5" : "M-6 -6 Q-3 -12 4 -11 Q7 -15 11 -11 Q19 -14 20 -6 L20 0 C21 5 18 7 15 6 Q15 10 9 9 Q7 13 2 9 L-6 6", shinPaint.skin, 2.1);
  if (!open2) line3(g2, "M15 6L13 1 M9 9L7 4", null, 1.5, shinPaint.detail);
  g2.restore();
}
function curls(g2) {
  line3(g2, "M-86 -16 Q-88 -71 -34 -86 Q18 -109 68 -80 L62 -50 Q45 -45 29 -63 Q20 -46 -6 -49 Q-31 -53 -35 -69 Q-39 -49 -69 -45 L-78 -12Z", chestnut, 2.1);
  line3(g2, "M-80 -50 L-70 -44 L-77 -38 L-72 -32 M-59 -68 L-64 -58 Q-47 -41 -35 -69 Q-44 -62 -43 -72 Q-42 -84 -32 -81 M-26 -57 Q-7 -76 1 -67 Q10 -59 -5 -55 M10 -64 Q17 -80 29 -63", null, 1.6, hairline);
}
function flower(g2, t, tilt, joy, blink2, focus2) {
  pose(g2, 0, 0, 1, tilt);
  line3(g2, "M-77 -13 Q-89 -66 -23 -82 Q26 -95 62 -68 Q66 -42 72 -36 C102 -31 114 -5 106 23 Q99 51 56 55 Q-4 56 -76 33 Q-108 48 -107 31 C-107 18 -93 -49 -77 -13Z", "#f3d6b7");
  curls(g2);
  pose(g2, 54, -74, 1, 0.08 * Math.sin(6 * t) + 0.12 * tilt);
  line3(g2, "M-17 9 Q-33 -13 -14 -14 Q-2 -16 3 -7 C12 -27 26 -42 40 -33 Q57 -22 49 -1 Q42 20 22 18 Q8 15 4 4 Q-3 17 -17 9", chestnut, 2.2);
  line3(g2, "M4 4 Q-2 -4 3 -7 M20 6 Q8 -7 20 -15 Q31 -20 34 -8 Q34 7 14 7 M-16 8 Q-6 6 -10 -3 L-21 0", null, 1.8, hairline);
  g2.restore();
  line3(g2, "M-50 -21 Q-22 -61 -3 -27 M13 -28 Q38 -65 56 -35", null, 1.7, shinPaint.detail);
  if (joy) {
    line3(g2, "M-43 2 Q-25 -21 -6 -4 M15 -6 Q30 -26 50 -13 M-45 3 L-52 1 M16 -6L9 -9", null, 3);
    line3(g2, "M17 23 Q37 17 51 18 Q59 22 48 35 Q38 46 29 42 Q20 38 17 23Z", shinPaint.mouth, 2);
    line3(g2, "M-53 17L-55 25 M-45 18L-47 26 M-37 20L-39 26", null, 2, shinPaint.blush);
  } else {
    for (const side of [-1, 1]) {
      pose(g2, side === 1 ? 33 : -24, side === 1 ? -6 : 0, 1, -0.29);
      if (blink2) line3(g2, "M-18 0 Q-1 13 19 0 M-14 4L-20 4", null, 2.4);
      else {
        line3(g2, "M-23 -3 C-15 -20 14 -22 20 -10 Q27 4 11 13 Q0 18 -17 14 Q-24 12 -23 -3Z", shinPaint.black, 0);
        line3(g2, "M-18 12L-24 9 M-15 15 L-20 14", null, 2);
        oval4(g2, 2 + 4 * focus2, 2, 7.5, 6.4, shinPaint.glint, -0.34);
      }
      g2.restore();
    }
    oval4(g2, 58, 44, focus2 > 0.72 ? 7.7 : 4.1, focus2 > 0.72 ? 4.4 : 2.9, shinPaint.mouth, -0.6, 1.7);
  }
  g2.restore();
}
function baby(g2, x, y, h, t, { reach = 0, walk = false, face: face2 = 1, joy = false, held: held2 = false, tilt = 0, grip: grip2 = false, up = 0 } = {}) {
  pose(g2, x, y, h / 240);
  if (face2 < 0) g2.scale(-1, 1);
  const reachK = clamp2(Number(reach) || 0), crawl = walk ? 1 : 0, step = walk ? Math.sin(t * 13) : 0;
  const bob = Math.sin(t * 3) * 1.55 + step * step * 5;
  const sway = held2 ? Math.sin(t * 10) * 0.21 : 0;
  const front = -6 + reachK * 4;
  if (walk) {
    for (const d of [-1, 1]) {
      const leg2 = step * d;
      pose(g2, -80 + leg2 * 13, -34 + Math.min(0, leg2) * 8, 1, -0.09 + leg2 * 0.16);
      line3(g2, "M-23 -12 L-41 2 Q-48 1 -50 -8 Q-57 -14 -60 -4 Q-61 5 -55 13 Q-50 21 -42 18 L-14 11Z", shinPaint.skin, 2);
      line3(g2, "M24 -21 Q-18 -30 -38 -11 L-28 15 Q-2 20 17 9Z", yellow, 2);
      g2.restore();
    }
    line3(g2, "M26 -83 C-20 -130 -97 -111 -101 -70 Q-121 -24 -56 -23 L17 -20 L48 -77Z", yellow);
  } else {
    for (const d of [-1, 1]) {
      pose(g2, front + 37 * d, -35, 1, held2 ? d * 0.25 + sway : 0.47 * d);
      line3(g2, "M-11 3 L-10 16 Q-14 22 -3 25 Q12 29 17 24 Q21 19 13 16 L8 6Z", shinPaint.skin, 2.1);
      line3(g2, "M-16 -13 Q-13 -19 13 -15 L14 8 L-16 12Z", yellow, 2);
      g2.restore();
    }
    line3(g2, "M-48 -94 Q-100 -70 -75 -31 Q-50 -1 35 -18 Q81 -30 57 -79 L47 -95Z", yellow);
    line3(g2, "M-58 -34L-50 -38 M54 -38 L49 -45", null, 1.5, hairline);
  }
  for (const d of [1, -1]) {
    if (d < 0 && reachK > 0) continue;
    const stepK = step * d;
    const ex = d * 61 + reachK * 17 + 11 * crawl + up * 27, ey = -41 + reachK * 5 + stepK * 8 - up * 6;
    const hx = d * 46 + 62 * reachK + stepK * 19 + 24 * crawl + up * 40;
    const hy = -13 - 37 * reachK - Math.max(0, stepK) * 13 - (held2 ? 20 : 0) - up * 55;
    limb(g2, d * 42, -72 - bob, ex, ey, hx, hy, 11);
    pose(g2, d * 47, -67 - bob, 1, d * -0.33 + reachK * 0.33);
    line3(g2, "M-20 -23 C-26 -4 -19 11 -12 17 Q-2 13 15 15 C23 -14 14 -30 -20 -23Z", yellow, 2.2);
    line3(g2, "M8 4L12 1 M-11 -2 L-10 -6", null, 1.3, hairline);
    g2.restore();
    hand3(g2, hx, hy, 0.68, 1.27 - reachK * 1.48 + d * 0.09 - up * 0.39, reachK > 0.4);
  }
  line3(g2, "M-40 -81 L38 -83 Q52 -74 44 -61 Q51 -43 28 -40 Q21 -26 9 -34 Q-5 -24 -14 -36 Q-32 -30 -36 -45 Q-54 -45 -46 -62 Q-55 -73 -40 -81Z", "#f8f7de", 2.1);
  line3(g2, "M-1 -56 Q9 -65 20 -54 L15 -45 Q10 -40 4 -45Z", "#b6d3a9", 1.2, "#738268");
  const blink2 = (t + 0.45) % 3.5 < 0.096;
  g2.save();
  g2.translate(3 + reachK * 12 + step * 3 + crawl * 9, -125 + reachK * 7 + crawl * 22 - bob);
  flower(g2, t, tilt + Math.sin(3 * t) * 0.019 + step * 0.053 + reachK * 0.24, joy, blink2, reachK);
  g2.restore();
  if (reachK > 0) {
    const ex = mix2(-65, -24, reachK) + up * 12, ey = mix2(-41, grip2 ? -52 : -48, reachK) + up * 11;
    const hx = mix2(-48, grip2 ? 54 : 36, reachK) + up * 39, hy = mix2(-13, grip2 ? -48 : -43, reachK) - up * 5;
    limb(g2, -52, -64, ex, ey, hx, hy, 10);
    line3(g2, "M-65 -45Q-82 -58 -63 -76Q-51 -87 -36 -67L-44 -51 Q-56 -47 -65 -45Z", yellow, 2);
    if (!grip2) hand3(g2, hx, hy, 0.66, 1.24 - reachK * 1.37 - up * 0.45, reachK > 0.42);
  }
  g2.restore();
}
function back(g2, assets2, k = 1, x = 0, y = 0) {
  let plate = assets2?.partition || assets2?.bg || assets2;
  if (plate?.width) g2.drawImage(plate, x, y, 960 * k, 540 * k);
  else {
    g2.fillStyle = "#87d3aa";
    g2.fillRect(0, 0, 960, 540);
  }
}
function table(g2, y) {
  line3(g2, `M-20 ${y} L994 ${y + 16} L994 596 H-20Z`, wood.middle, 2.5);
  line3(g2, `M0 ${y + 5} L965 ${y + 21}`, null, 2, wood.rim);
  line3(g2, `M60 ${y + 63}l6 2 M82 ${y + 67}l1 -1`, null, 3, "#654f30");
}
function shoulder(g2, sx, sy, ex, ey, hx, hy, open2 = false) {
  const r = Math.atan2(ey - sy, ex - sx);
  limb(g2, sx + Math.cos(r) * 25, sy + Math.sin(r) * 25, ex, ey, hx, hy, 19);
  pose(g2, sx, sy, 1, r);
  line3(g2, "M-6 -27 Q21 -30 54 -24 L57 23 Q26 25 -7 24", shinPaint.red, 2.6);
  g2.restore();
  hand3(g2, hx, hy, 1, Math.atan2(hy - ey, hx - ex), open2);
}
function head2(g2, x, y, z, angle, mood2, say2, blink2 = false, face2 = -1, side = 0) {
  pose(g2, x, y, z, angle);
  g2.scale(face2, 1);
  g2.translate(-171, -128);
  heads(g2, side, mood2, blink2, say2, 0.59);
  if (mood2 === "wow" || mood2 === "idle") {
    line3(g2, "M63 109Q41 146 61 146Q76 147 63 109Z", "#fcf7e3", 1.6, "#955e47");
  }
  g2.restore();
}
function halfBody(g2, x, y, z) {
  pose(g2, x, y, z);
  line3(g2, "M-82 74 Q-102 84 -100 126 L-95 258 L92 251 Q111 101 76 64Z", shinPaint.red, 2.7);
  line3(g2, "M-98 252 Q-45 255 92 244 L91 284 L-92 285Z", shinPaint.shorts, 2.7);
  g2.restore();
}
function launch(g2, assets2, t) {
  back(g2, assets2, 1.35, -20, -96);
  const swoop = fade(0.14, 0.57, t), pull = fade(0.68, 0.99, t);
  const x = 645 - 146 * swoop + 12 * pull, y = 180 + 54 * swoop - 59 * pull;
  const bx = 343 + 10 * swoop + 311 * pull, by = 416 - 5 * swoop - 30 * pull;
  const roll2 = 0.08 * swoop - 0.54 * pull;
  const rx = bx + 109 * Math.cos(roll2) + 25 * Math.sin(roll2);
  const ry = by + 109 * Math.sin(roll2) - 25 * Math.cos(roll2);
  const reach = fade(0.15, 0.44, t);
  const gripX = mix2(x - 188, bx - 95, reach);
  const gripY = mix2(203, by - 18, reach);
  shoulder(g2, x - 42, y + 118, x - 137 + 20 * pull, y + 112 - 76 * (1 - reach), gripX, gripY, reach < 0.92);
  halfBody(g2, x + 32, y, 0.93);
  baby(g2, 165 - 14 * pull, 441 + 18 * pull, 262, t, { reach: 1 - pull, tilt: -0.09 * pull, grip: t < 0.61 });
  table(g2, 400);
  oval4(g2, bx, 470, 113 - pull * 35, 13, "#563c2738");
  pose(g2, bx, by, 1, roll2);
  drawBasin(g2, 0, 0, 242, { full: t < 0.876, t, slosh: 0.94 * pull - 0.24 * swoop });
  g2.restore();
  if (t < 0.61) hand3(g2, 225, 389, 0.76, 0.16);
  shoulder(g2, x + 75, y + 113, x + 51 + 86 * pull, y + 182 - 29 * (1 - reach), mix2(x - 88, rx, reach), mix2(y + 88, ry, reach), reach < 0.79);
  head2(g2, x, y, 1, -0.36 + 0.49 * swoop - 0.56 * pull, "wow", t < 0.44 ? 0.9 : 0.19, t > 0.54 && t < 0.63);
  if (t >= 0.876) {
    const f = clamp2((t - 0.876) / 0.37);
    missile(g2, 629 + 355 * f, 352 - 310 * f - 195 * f * (1 - f), 1.1, -0.2 + f * 2);
  }
}
function missile(g2, x, y, z, ang) {
  pose(g2, x, y, z, ang);
  line3(g2, "M-57 -27 L-4 -41 L55 -22 L55 24 L-2 40 L-60 22Z", "#d2e9cb", 2.2, "#557d66");
  line3(g2, "M-57 -27L-4 -41L55 -22L-3 -8Z", "#fffdeb", 2.1, "#7a9e82");
  line3(g2, "M-57 -27L-3 -8L-2 40L-60 22Z", "#e6f6db", 1.8, "#81a889");
  line3(g2, "M-38 -24L-21 -27 M-12 -30L-5 -31", null, 2.7, "#d1dbba");
  oval4(g2, 23, 7, 3, 2, "#afcbb2");
  oval4(g2, 17, 12, 1.6, 1.6, "#afcbb2");
  for (const [a, b, c] of [[-84, 23, 0.77], [-48, 56, 0.56], [-72, 61, 1], [-83, -11, 0.63], [39, 53, 0.52]]) {
    oval4(g2, a, b, 6 * c, 10 * c, "#b2efdf", 0.8, 1);
  }
  g2.restore();
}
function cream(g2, t) {
  const age = t - 1.66;
  if (age < 0) return;
  const rise2 = 0.65 + 0.35 * fade(0, 0.08, age);
  const kick = 1 + Math.sin(Math.PI * fade(0.01, 0.22, age)) * 0.18;
  const drop3 = clamp2((t - 5.29) / 1.31);
  const y = 40 * drop3 + 245 * drop3 * drop3 * drop3;
  const spread = (0.35 + 0.65 * rise2) * kick;
  if (t < 6.6) {
    pose(g2, 0, y, spread, -drop3 * 0.25);
    line3(g2, "M-48 -32 Q-58 -48 -36 -42 Q-41 -64 -25 -58 Q-21 -75 -12 -54 Q-4 -66 5 -53 Q15 -62 18 -52 Q29 -48 30 -34 Q56 -47 47 -27 Q65 -24 41 -14 Q59 -11 51 -3 Q57 11 32 11 Q54 25 36 29 Q37 46 23 41 Q14 62 3 47 Q-11 52 -16 39 Q-28 57 -34 42 Q-54 54 -51 34 Q-67 30 -49 13 Q-75 2 -47 -4 Q-58 -11 -47 -17 Q-69 -30 -48 -32Z", "#eef7d9", 0.8, "#ccdcbf");
    line3(g2, "M-37 -29Q-33 -38 -26 -34 M-19 22Q-30 20 -30 15 M29 -8Q35 -7 31 2 M-6 -40L-2 -37", null, 3, "#fcffec");
    g2.restore();
  }
  const specks = [[-43, -68, 5], [-26, -66, 3], [40, -32, 6], [44, 8, 6], [19, 42, 5], [-58, -19, 3], [1, 63, 4], [-2, 80, 3], [8, -68, 3]];
  for (const [x, y2, r] of specks) {
    if (age > 0.08) oval4(g2, x, y2, r, r * 0.65, "#eef5de", x);
  }
  if (age > 0.6 && age < 3.8) {
    for (const [x, start2] of [[-17, 0.63], [14, 1.34], [-26, 2.23]]) {
      const q = clamp2((age - start2) / 1.25), stretch = fade(0, 0.45, q);
      if (q > 0 && q < 1) {
        const y2 = 39 + 19 * stretch + 122 * fade(0.46, 1, q);
        oval4(g2, x, y2, 3.6 + 1.5 * stretch, 3.6 + 5 * stretch, "#edf6da");
        if (q < 0.46) oval4(g2, x, 39 + 9 * stretch, 3, 9 + 5 * stretch, "#edf6da");
      }
    }
  }
  const spray = clamp2(age / 0.39);
  if (spray < 1) {
    for (let i = 0; i < 18; i++) {
      const a = i * 2.41, dist2 = (52 + 56 * spray) * (i % 3 === 0 ? 1.4 : 1);
      const px = Math.cos(a) * dist2, py = Math.sin(a) * dist2 + spray * spray * 37;
      oval4(g2, px, py, (7 + i % 5) * (1 - spray), 5 * (1 - spray), "#eef6dd", a);
    }
  }
}
function stillMom(g2, t) {
  const jolt = Math.sin(Math.PI * fade(1.64, 1.94, t));
  const shake = t >= 6.6 ? 5 * Math.sin((t - 6.6) * 40) * Math.exp(-11 * (t - 6.6)) : 0;
  line3(g2, "M-55 184Q-67 276 -66 412L76 418Q75 257 51 182Z", misaePaint.skirt, 2.1);
  for (const d of [-1, 1]) {
    pose(g2, d * 68, 132);
    line3(g2, "M-13 -25 Q-16 47 -13 84 L-13 125 L-18 131 Q-22 143 -11 146 Q-7 154 3 150 Q12 149 14 139 L9 119 Q7 56 16 -27Z", misaePaint.skin, 2);
    line3(g2, "M-12 146L-9 140 M-6 150L-3 144", null, 1.3, shinPaint.detail);
    g2.restore();
  }
  line3(g2, "M-100 51Q-95 43 -64 46 L-14 52 L49 48 Q100 36 106 48 L99 112 L66 114 L57 193 L-57 193 L-65 110 L-96 112Z", misaePaint.blouse, 2.2);
  line3(g2, "M-66 68 L-65 110 M66 114 L75 73", null, 1.8);
  line3(g2, "M-17 22 L-18 50 L-39 48 L-20 90 Q-17 94 -13 91 L27 50 L14 48 L14 10Z", misaePaint.skin, 2);
  pose(g2, jolt * 13 + shake, -4 * jolt, 1, jolt * 0.06);
  line3(g2, "M-67 -32Q-80 -43 -114 -30 Q-86 -52 -49 -45 L-25 -89 Q-23 -94 -17 -86 L20 -63 Q45 -45 62 -71 Q68 -68 59 -55 Q89 -69 94 -65 L90 -53 Q140 -75 154 -21 Q167 57 119 44 Q109 27 99 38 Q87 52 77 41 Q70 27 55 45 Q46 51 39 39 L19 41 L-54 0 L-88 -16 L-123 -14 Q-131 -19 -120 -23Z", misaePaint.hair, 2.1);
  line3(g2, "M-55 -20 L-31 -61 L-38 -30 L-17 -61 L-3 -30 L2 -55 L32 -19 Q61 -30 62 -17 Q65 1 32 2 L-29 49 L-50 21 Q-41 0 -57 -5 Q-72 -10 -55 -20Z", misaePaint.skin, 2);
  line3(g2, "M-55 -24 L-81 -13 M-49 -27L-40 -16 M-2 -32L12 -44", null, 1.8);
  line3(g2, "M-41 -1Q-25 -24 -11 -4 M-6 -5Q7 -26 19 -7 M-24 9L-32 22", null, 1.95);
  if (t < 1.66) oval4(g2, -29, 32, 6, 3.6, shinPaint.mouth, -0.56, 1.3);
  else {
    line3(g2, "M-44 -1L-15 8 M-11 6L17 -5 M-38 6Q-30 8 -24 6 M-3 10L13 2 M-34 30L-21 30", null, 1.6, shinPaint.lid);
    line3(g2, "M-42 -3L-26 6 M-45 1 L-29 9 M-7 10 L8 1 M-6 6L5 -1 M-30 26 L-22 26", null, 2.3, "#dc7966");
  }
  cream(g2, t);
  g2.restore();
}
function impact(g2, assets2, t) {
  const kick = Math.sin(Math.PI * fade(1.66, 1.88, t));
  back(g2, assets2, 2.06, -536 + 5 * kick, -140 + 3 * kick);
  pose(g2, 562 + 8 * kick, 252 - 8 * kick, 3.6);
  stillMom(g2, t);
  g2.restore();
  if (t < 1.66) {
    const u = clamp2((t - 1.23) / 0.43);
    missile(g2, -150 + 700 * u, 402 - 169 * u - 166 * u * (1 - u), 2.55, 1.94 + 1.52 * u);
  }
}
function tableau(g2, assets2, t) {
  back(g2, assets2, 1.16, -45, -3);
  pose(g2, 731, 141, 1.15);
  stillMom(g2, t);
  g2.restore();
  const slip = fade(5.26, 6.63, t);
  const blink2 = t > 6.58 && t < 6.82;
  baby(g2, 121, 488, 225, t, { reach: 0.22, tilt: -0.33 + 0.18 * slip });
  halfBody(g2, 349, 323, 0.72);
  shoulder(g2, 314, 414, 366, 416, 452, 393);
  head2(g2, 345, 326, 0.72, -0.48 + 0.22 * slip, "idle", 0.05, blink2, 1);
  table(g2, 423);
  const p2 = fade(6.58, 6.79, t);
  oval4(g2, 503, 458, 77, 11, "#533d3040");
  pose(g2, 511, 393, 1, -0.07 + p2 * 0.13);
  line3(g2, "M-76 36C-88 -5 -47 -67 21 -73Q80 -76 89 -19 Q103 45 39 61 Q-53 79 -76 36Z", "#73cabc", 2.6);
  oval4(g2, -43, 21, 29, 38, "#6abbb4", 0.49, 2.1);
  oval4(g2, 34, -46, 14, 8, "#c2edde", 0.37);
  oval4(g2, 8, -50, 5, 3, "#c2edde", 0.11);
  hand3(g2, -74, 1, 0.82, -0.42);
  g2.restore();
  if (t >= 6.58) {
    const q = clamp2((t - 6.58) / 0.44);
    oval4(g2, 706, 473, 63 + 32 * q, 9 + 4 * q, "#7f593652");
    pose(g2, 701, 456, 0.78 + q * 0.3);
    line3(g2, "M-82 2 Q-90 -13 -53 -14 Q-67 -28 -25 -20 Q-19 -39 2 -21 Q28 -36 34 -17 Q72 -27 66 -13 Q102 -6 79 6 Q66 17 43 12 Q16 28 -15 14 Q-38 20 -45 12 Q-79 14 -82 2Z", "#f4f9d8", 1.3, "#8b936c");
    for (let i = 0; i < 8; i++) oval4(g2, (i % 2 ? -1 : 1) * (51 + 77 * q + i * 3), -3 - (48 + i * 7) * 4 * q * (1 - q), 6 - i * 0.38, 3.6, "#f4f9d8", i);
    g2.restore();
  }
}
function hug(g2, assets2, t, packet) {
  const wide = t >= 1.48;
  const dip = fade(0.07, 0.51, t), lift2 = fade(0.53, 1.27, t);
  const settle = Math.sin(Math.PI * fade(1.01, 1.48, t));
  const giggle = t > 2.44 && t < 4.84;
  const nod = giggle ? Math.sin((t - 2.44) * Math.PI * 5) : 0;
  const snuggle = fade(4.7, 5.54, t);
  if (wide) {
    const zoom = 1 + 0.066 * fade(1.48, 5.64, t);
    pose(g2, 480, 285, zoom);
    g2.translate(-480, -285);
    back(g2, assets2, 1.08, -39, -33);
    const exposed = packet?.at === "hidden" && !packet.covered;
    const sees = exposed && t >= 3.18;
    drawMom(g2, 700, 814, 766, t + 32, {
      look: -1,
      emotion: sees ? "dry" : t < 2.03 ? "idle" : t < 3.48 || t > 6.28 ? "happy" : "idle",
      offering: sees ? fade(3.18, 3.67, t) : 0,
      glance: sees ? 6 : 0
    });
    pose(g2, 0, 137, 0.78);
  } else back(g2, assets2, 1.35, -20, -96);
  const x = 588 - 131 * dip + 55 * lift2 - 5 * snuggle;
  const y = 153 + 64 * dip - 84 * lift2 + 6 * nod + 22 * snuggle;
  const bx = 165 + 48 * dip + 87 * lift2 - 11 * snuggle, by = 441 - 99 * lift2 - 20 * settle - 7 * nod;
  const catchup = fade(0.12, 0.47, t);
  const face2 = t < 0.66 ? "wow" : t < 1.37 ? "impish" : giggle || snuggle > 0.76 ? "smile" : "proud";
  shoulder(g2, x - 75, y + 116, x - 154, y + 186 + lift2 * 18, mix2(x - 142, bx - 18, catchup), mix2(201, by - 24, catchup), t < 0.45);
  halfBody(g2, x + 19, y, 1.16);
  head2(g2, x, y, 0.99, -0.18 + 0.28 * dip - 0.2 * lift2 - 0.07 * snuggle, face2, t < 0.32 ? 0.42 : 0, t > 0.44 && t < 0.58, -1, t > 1.27 ? 2 : 0);
  baby(g2, bx, by, 256, t, { reach: 1 - lift2, joy: giggle || snuggle > 0.55, held: lift2 > 0.55, tilt: -0.08 - 0.21 * snuggle });
  shoulder(g2, x + 48, y + 134, x - 28 * lift2, y + 202 - 19 * lift2, mix2(x + 35, bx + 71, catchup), mix2(y + 233, by - 51, catchup));
  if (wide) {
    g2.restore();
    table(g2, 415);
  } else table(g2, 400);
  const trayX = wide ? 449 : 343, trayY = wide ? 443 : 416, w = wide ? 183 : 242;
  oval4(g2, trayX, trayY + w * 0.23, w * 0.45, 11, "#54382142");
  drawBasin(g2, trayX, trayY, w, { full: true, t, slosh: 0.11 * Math.sin(t * 12) * (1 - lift2) });
  if (wide) g2.restore();
}
function finale(g2, assets2, branch, t, packet) {
  t = Math.max(0, Math.min(7.1, t));
  g2.save();
  g2.lineCap = "round";
  g2.lineJoin = "round";
  if (branch === "hug") hug(g2, assets2, t, packet);
  else if (t < 1.23) launch(g2, assets2, t);
  else if (t < 2.23) impact(g2, assets2, t);
  else tableau(g2, assets2, t);
  g2.restore();
}

// v17/home.js
var names = ["不可以把豆腐弄破", "小白保護小葵", "小新的藏寶圖", "恐怖的三眼狗", "蜜琪席林搬來了"];
var short = ["買豆腐", "小白出動", "藏寶圖", "三眼狗", "搬屋了"];
var ink5 = "#412b2a";
var col = ["#be4035", "#11786c", "#ba671b", "#495386", "#9b4260"];
var tau2 = Math.PI * 2;
function oval5(g2, x, y, w, h, fill, s = 0) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, 0, 0, tau2);
  g2.fillStyle = fill;
  g2.fill();
  if (s) {
    g2.lineWidth = s;
    g2.strokeStyle = ink5;
    g2.stroke();
  }
}
function rect(g2, x, y, w, h, r, fill, s = 0) {
  g2.beginPath();
  g2.roundRect(x, y, w, h, r);
  g2.fillStyle = fill;
  g2.fill();
  if (s) {
    g2.lineWidth = s;
    g2.strokeStyle = ink5;
    g2.stroke();
  }
}
function path3(g2, d, c, s = 1.7, k = ink5) {
  let p2 = new Path2D(d);
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (s) {
    g2.strokeStyle = k;
    g2.lineWidth = s;
    g2.stroke(p2);
  }
}
function txt(g2, str, x, y, z, c = ink5, weight = 800, align = "center") {
  g2.textAlign = align;
  g2.font = weight + " " + z + 'px system-ui,"PingFang HK","Noto Sans CJK HK",sans-serif';
  g2.fillStyle = c;
  g2.fillText(str, x, y);
}
function shadow(g2, x, y, w) {
  oval5(g2, x, y, w, w * 0.177, "#27353535");
}
function icon(g2, n, x, y, k = 1, t = 0) {
  g2.save();
  g2.translate(x, y);
  g2.scale(k, k);
  g2.lineJoin = "round";
  g2.lineCap = "round";
  if (n === 0) drawBasin(g2, 0, 4, 106, { full: true, t, slosh: Math.sin(t * 2) * 0.23 });
  if (n === 1) {
    neighbour(g2, "dog", -15, 31, 57, t, { react: true });
    baby(g2, 25, 31, 70, t, { face: -1, joy: true, reach: 0.8 });
  }
  if (n === 2) {
    path3(g2, "M-52 -24L-16 -35L14 -28L49 -38L53 20L18 32L-14 26L-45 37Z", "#ffe7ac", 2.7);
    path3(g2, "M-16 -35L-14 26L18 32L14 -28Z", "#e4be80", 1);
    g2.setLineDash([4, 6]);
    path3(g2, "M-35 17Q-41 -24 -7 4T31 -15", null, 3, "#537b76");
    g2.setLineDash([]);
    path3(g2, "M19 -23L40 -9M21 -6L37 -26", null, 5, "#c34531");
    path3(g2, "M-42 -10L-32 -20L-21 -10L-21 -2H-42Z", "#a0b989");
    path3(g2, "M3 23L51 -4L56 3L7 31L-5 32Z", "#e66245", 2);
    path3(g2, "M3 23L-5 32L7 31Z", "#fad8a9");
  }
  if (n === 3) {
    path3(g2, "M-52 30Q-60 6 -43 -3Q-57 -37 -14 -32Q7 -48 21 -30Q58 -31 51 0L58 29Z", "#294250", 2.3);
    for (let [x2, y2] of [[-20, -2], [24, -4], [1, -22]]) {
      oval5(g2, x2, y2, 10, 6, "#ffef8c");
      oval5(g2, x2 - 3, y2, 2.6, 5, ink5);
    }
    path3(g2, "M-51 31Q-66 -4 -37 21Q-29 7 -13 27Q0 12 13 28Q22 -2 36 18Q59 -8 59 29Z", "#558367");
  }
  if (n === 4) {
    path3(g2, "M-41 -19L17 -24L45 -10L44 27L-10 36L-42 18Z", "#d4995c", 2);
    path3(g2, "M-9 -5L45 -10L44 27L-10 36Z", "#e9b77b");
    path3(g2, "M-41 -19L-55 -34L-1 -41L17 -24Z", "#edc786");
    path3(g2, "M-34 -9Q-51 -48 -20 -35Q-5 -55 8 -33Q41 -42 33 -9Z", "#8cba95");
    oval5(g2, -14, -25, 4, 5, ink5);
    oval5(g2, 6, -25, 4, 5, ink5);
    path3(g2, "M-41 -19L-9 -5L-17 10L-54 -2ZM-9 -5L45 -10L56 3L0 11Z", "#ffda9a");
    path3(g2, "M18 26Q-1 11 17 15Q35 6 18 26Z", "#cc4050");
  }
  g2.restore();
}
function letter(g2, s, x, y, a, fill, z) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(a);
  g2.font = "1000 " + z + 'px "PingFang HK","Noto Sans CJK HK",system-ui';
  g2.textAlign = "center";
  g2.lineJoin = "round";
  for (const [width, c, dy] of [[14, ink5, 5], [13, "#fff6ca", 0], [6, ink5, 0]]) {
    g2.strokeStyle = c;
    g2.lineWidth = width;
    g2.strokeText(s, 0, dy);
  }
  g2.fillStyle = fill;
  g2.fillText(s, 0, 0);
  g2.restore();
}
function cover(g2, a, t, pick3, progress3, last) {
  a.bg(g2, "gate");
  g2.save();
  const fade5 = g2.createLinearGradient(0, 268, 0, 540);
  fade5.addColorStop(0, "#fff3b100");
  fade5.addColorStop(1, "#deb77877");
  g2.fillStyle = fade5;
  g2.fillRect(0, 230, 960, 310);
  g2.lineJoin = "round";
  g2.lineCap = "round";
  shadow(g2, 681, 341, 93);
  shadow(g2, 841, 344, 57);
  a.kid(g2, 677, 342, 289 + Math.sin(t * 3) * 2, -1, 0, Math.sin(t * 1.6) > 0.55 ? "grin" : "smile");
  neighbour(g2, "dog", 834, 344, 132, t, { face: -1, react: Math.sin(t * 2) > 0.85 });
  prop(g2, "ball", 538, 345, 56, t * 0.65);
  rect(g2, 45, 40, 208, 35, 19, ink5);
  txt(g2, "1997     春日部  ·  五篇集", 149, 64, 16, "#fff5c6");
  const letters = "春日部的午後";
  for (let i = 0; i < 6; i++) letter(g2, letters[i], [79, 164, 248, 316, 388, 469][i], 181 + [0, -11, 0, 2, -9, -1][i] + Math.sin(t * 2 + i) * 1.7, [-0.11, 0.05, -0.03, 0.1, -0.06, 0.095][i], ["#ff5141", "#ffdb45", "#fc6e44", "#fff8cd", "#32bfae", "#ffdb45"][i], i === 3 ? 56 : 84);
  const resume = progress3[last]?.state;
  const next = resume ? ["繼續去買豆腐", "繼續保護小葵", "繼續尋寶", "繼續森林探險", "繼續幫手搬屋"][last] : "跟小新去買豆腐";
  rect(g2, 46, 222, 278, 62, 30, ink5);
  rect(g2, 46, 217, 278, 62, 30, "#ffdb59", 3);
  txt(g2, next, 173, 256, 25);
  path3(g2, "M286 239l9 9-9 9", null, 4);
  rect(g2, 336, 222, 174, 62, 30, ink5);
  rect(g2, 336, 217, 174, 62, 30, "#fff7da", 3);
  txt(g2, "去客廳逛逛", 423, 256, 23);
  txt(g2, resume ? "上次玩到「" + short[last] + "」第 " + progress3[last].scene + " 場" : "也可直接選一篇故事", 49, 323, 19, ink5, 750, "left");
  for (let i = 0; i < 5; i++) {
    const x = 112 + 184 * i, y = 432 - (pick3 === i ? 9 : 0), r = progress3[i];
    g2.save();
    g2.translate(x, y);
    g2.rotate([-0.033, 0.02, -0.014, 0.028, -0.024][i]);
    rect(g2, -84, -65, 168, 151, 13, ink5);
    rect(g2, -84, -70, 168, 151, 13, pick3 === i ? "#fff4b6" : "#fff7df", 2.8);
    rect(g2, -76, -62, 152, 81, 8, ["#aadaec", "#bcdfc4", "#f2ce95", "#8893bc", "#f4beb0"][i]);
    icon(g2, i, 4, -20, 0.91, t);
    oval5(g2, -62, -51, 17, 17, col[i], 1.8);
    txt(g2, "0" + (i + 1), -62, -45, 15, "#fffdf0");
    txt(g2, short[i], 0, 47, 23, ink5);
    txt(g2, r?.state ? "續玩  ·  第 " + r.scene + " 場" : r?.done ? "已完成  ·  再玩" : ["追車與平衡", "預判與救援", "畫圖與解謎", "森林探險", "搬屋鬧劇"][i], 0, 69, 17, col[i]);
    g2.restore();
  }
  txt(g2, "V17.1", 922, 535, 13, ink5);
  g2.restore();
}
function room(a, open2, records2, stroll2, returning = false) {
  let x = returning ? 310 : 289, y = returning ? 346 : 380, face2 = 1, t = 0, target = null, walk = false, preview = -1, peek = 0, door = 0;
  const invite = ["去買豆腐", "跟小白去看看", "打開藏寶圖", "去找三眼狗", "去隔壁幫忙", "出街散步"];
  const notes2 = ["叩、叩！個盆仲係空嘅。", "咦，小白，你聽到妹妹把聲？", "呢張圖，連我自己都睇唔明……", "頭先嗰對眼，好似多咗一隻喎！", "隔籬屋搬嚟嘅，定係搬嚟我屋企？"];
  function inspect(i) {
    if (i === 5) {
      door = t + 0.69;
      a.fx("bark");
      a.say("小白，等等我！", 0.7);
      return;
    }
    if (preview === i) {
      open2(i);
      return;
    }
    preview = i;
    peek = t;
    face2 = x < spots2[i][0] ? 1 : -1;
    a.fx(["knock", "bark", "paper", "leaf", "crate"][i]);
    a.say(notes2[i], 2.55, "小新");
  }
  const spots2 = [[408, 362], [88, 380], [559, 402], [677, 319], [823, 398], [312, 300]];
  function closest() {
    return spots2.reduce((k, [u, v], i) => Math.hypot(u - x, v - y) < Math.hypot(spots2[k][0] - x, spots2[k][1] - y) ? i : k, 0);
  }
  function approach2(n) {
    if (door) return;
    if (preview === n && n !== 5) {
      open2(n);
      return;
    }
    preview = -1;
    let [u, v] = spots2[n];
    target = [u + (u > x ? -75 : 75), Math.max(v, 350), n];
  }
  return {
    scene: 0,
    title: "野原家",
    get task() {
      return door ? "跟小白出門" : preview >= 0 ? "再點一下開始故事，或點地面放回" : "點物件看看，或從趟門出去散步";
    },
    hint: "點物件先看一看，想開始故事才再點一下。點後面的趟門可以出街。",
    get action() {
      return preview >= 0 ? invite[preview] : closest() === 5 ? "出街" : "看看";
    },
    act() {
      approach2(preview >= 0 ? preview : closest());
    },
    tap(u, v) {
      if (door) return;
      if (preview >= 0 && Math.abs(spots2[preview][0] - u) < 84 && Math.abs(spots2[preview][1] - 111 - v) < 33) return open2(preview);
      const [n, d] = spots2.map(([sx, sy], i) => [i, Math.min(Math.hypot(u - sx, v - sy + 107), Math.hypot(u - sx, v - sy + 24))]).sort((a2, b) => a2[1] - b[1])[0];
      if (d < 72) approach2(n);
      else {
        preview = -1;
        target = [u, v, -1];
      }
    },
    tick(dt, u, v) {
      t += dt;
      if (door) {
        if (t >= door) {
          door = 0;
          stroll2();
        }
        return;
      }
      if (u || v) {
        target = null;
        preview = -1;
      }
      if (target) {
        const [tx, ty, i] = target;
        u = Math.max(53, Math.min(906, tx)) - x;
        v = Math.max(333, Math.min(491, ty)) - y;
        if (Math.hypot(u, v) < 5) {
          target = null;
          u = v = 0;
          if (i >= 0) inspect(i);
          return;
        }
      }
      const l = Math.hypot(u, v) || 1;
      walk = !!(u || v);
      x = Math.max(53, Math.min(906, x + u / l * dt * 246));
      y = Math.max(333, Math.min(491, y + v / l * dt * 211));
      if (Math.abs(u) > 0.2) face2 = Math.sign(u);
    },
    draw(g2) {
      a.bg(g2, "tatami");
      drawRug(g2, t, true);
      drawRug(g2, t, false);
      function actor2() {
        a.kid(g2, x, y, 145 + (y - 333) * 0.32, face2, walk, "smile");
      }
      if (y < 425) actor2();
      drawTable(g2, t, { withoutPaper: true, withoutTea: true, withoutOrange: true });
      spots2.forEach(([sx, sy], i) => {
        if (i === 5) return;
        shadow(g2, sx, sy, 39);
        const bounce = preview === i ? Math.max(0, 1 - (t - peek) / 0.73) * Math.abs(Math.sin((t - peek) * 9)) * 31 : 0;
        if (i === 1) neighbour(g2, "dog", door ? sx + 218 * (1 - (door - t) / 0.69) : sx, sy - bounce, 81, t, { face: 1, walk: !!door, react: preview === i });
        else icon(g2, i, sx, sy - 20 - bounce, preview === i ? 0.98 : 0.85, t);
      });
      if (y >= 425) actor2();
      if (!door) {
        let j = preview >= 0 ? preview : closest();
        if (j !== 5) a.marker(g2, spots2[j][0], spots2[j][1] - 110, preview === j ? invite[j] : "看看", true);
        a.marker(g2, 306, 194, "出街散步", j === 5);
      }
    }
  };
}

// v17/hints.js
function makeGuide() {
  const s = { age: 0, level: 0, manual: 0, seen: [], revision: 0 };
  function progress3() {
    s.age = 0;
    s.level = 0;
    s.manual = 0;
    s.revision++;
  }
  function start2() {
    progress3();
    s.seen = [];
  }
  function request() {
    s.manual = 6.4;
  }
  function tick(dt, play3, automatic, notify) {
    if (!play3 || play3.cinema || play3.exploring || play3.reading || play3.guidancePaused) return;
    s.manual = Math.max(0, s.manual - dt);
    if (!automatic) return;
    s.age += dt;
    const level = s.age >= 25 ? 3 : s.age >= 15 ? 2 : s.age >= 8 ? 1 : 0;
    if (level <= s.level) return;
    s.level = level;
    s.seen.push([play3.scene, level, Math.floor(s.age)]);
    if (level === 2) notify(play3.hint || play3.task, 4.8);
    if (level === 3) play3.help?.();
  }
  function draw3(g2, p2, t, enabled) {
    const stage = s.manual > 0 ? 3 : enabled ? s.level : 0;
    if (!stage || p2.cinema || p2.exploring && s.manual <= 0 || p2.reading || p2.guidancePaused) return;
    const q = p2.guide?.();
    if (!q || !Number.isFinite(q.x) || !Number.isFinite(q.y)) return;
    const u = Math.max(32, Math.min(928, q.x)), v = Math.max(86, Math.min(492, q.y));
    const pulse = (1 + Math.sin(5 * t)) * 0.5;
    g2.save();
    g2.lineCap = "round";
    g2.globalAlpha = stage === 1 ? 0.45 + pulse * 0.45 : 1;
    for (const [c, w] of [["#5b351e", 5.6], ["#fff59c", 3.3]]) {
      g2.lineWidth = w;
      g2.strokeStyle = c;
      g2.beginPath();
      g2.ellipse(u, v, 22 + pulse * 7, q.actor ? 7 + pulse * 3 : 16 + pulse * 5, 0, 0, Math.PI * 2);
      g2.stroke();
    }
    g2.translate(u, Math.max(85, v - 30 - pulse * 5));
    if (stage > 1 && !q.actor) path3(g2, "M-15 -9 L0 4 15 -9 10 -15 0 -8 -10 -15Z", "#ffda44", 2.7);
    if (stage === 3 && !q.labelAlready && q.label && v > 143) {
      let label = String(q.label).slice(0, 10), w = label.length * 20 + 22;
      let shift = Math.max(w * 0.5 + 5 - u, Math.min(955 - u - w * 0.5, 0));
      rect(g2, shift - w * 0.5, -53, w, 36, 12, "#ffdf62", 2.5);
      txt(g2, label, shift, -28, 20);
    }
    g2.restore();
  }
  return { s, start: start2, progress: progress3, tick, request, draw: draw3 };
}

// v17/hearing.js
function hearing({ audio: audio2, prefs: prefs2, panel: panel2, ui: ui2, el: el2, close: close3, sounds: sounds2, settings: settings2, focus: focus2, report, fromMenu }) {
  let alive = () => card.isConnected, result = "", listenMode = false, answer = "", running = false;
  function leave() {
    if (!alive()) return;
    fromMenu ? settings2() : close3();
  }
  function silent() {
    prefs2.on = false;
    sounds2();
    report("靜音");
    close3();
  }
  panel2(
    "listen",
    "試聲  /  裝置上的聲音",
    "聽到哪一下？",
    "",
    [[["再試一次", () => run(false)], ["試媒體播放", () => run(true)]], [["返回", leave], ["靜音繼續", silent]]]
  );
  const card = el2("div", "");
  card.className = "signal";
  const info2 = el2("p", ""), readout = el2("p", "");
  info2.setAttribute("role", "status");
  readout.className = "health";
  const rows2 = [...ui2.querySelectorAll(".row")], retry = rows2[0].firstChild, compare = rows2[0].lastChild;
  const left = el2("span", "1　短音", card), right = el2("span", "2　按鍵", card);
  const votes = el2("div", "");
  votes.className = "row small";
  const options = [prefs2.on ? "兩聲都有" : "聽到，開聲", "只有短音", "只有按鍵", "沒有聲音"];
  for (let i = 0; i < 4; i++) {
    const b = el2("button", options[i], votes);
    b.onclick = () => {
      answer = options[i];
      report(answer);
      if (i === 0) {
        if (!prefs2.on) {
          prefs2.on = true;
          sounds2();
        }
        close3();
        return;
      }
      info2.textContent = [
        "",
        "請再試載入按鍵錄音。如果仍然無聲，可試媒體播放。",
        "短音未聽到。可在較安靜的位置再試一次。",
        "檢查媒體音量、靜音模式及藍牙輸出，再試媒體播放。"
      ][i];
      for (const c of votes.children) c.classList.toggle("active", c === b);
    };
  }
  rows2[0].before(card, info2, votes, readout);
  const state = { ready: "已載入", loading: "載入中", missing: "未載入", idle: "尚未使用" };
  function status() {
    const d = audio2.diagnostics();
    readout.textContent = "按鍵 " + state[d.clip] + "　配樂 " + state[d.daily] + "　" + (d.testPeaks.every((x) => x > 0) ? "兩聲均有訊號" : "請以實際聽感確認");
  }
  function step(k) {
    left.classList.toggle("lit", k === "tone");
    right.classList.toggle("lit", k === "click");
    info2.textContent = { waiting: "正在啟動聲音…", tone: "第一下是短音", loading: "正在載入第二下按鍵聲…", click: listenMode ? "試用媒體播放器播放按鍵聲" : "第二下是按鍵聲" }[k];
    status();
  }
  async function run(media) {
    if (running || !alive()) return;
    running = true;
    listenMode = media;
    answer = "";
    retry.disabled = compare.disabled = true;
    votes.hidden = true;
    if (!prefs2.on) audio2.mute(false);
    audio2.pause(false, true);
    step(media ? "click" : "waiting");
    try {
      result = media ? await audio2.testMedia() : await audio2.testSound(step);
    } catch {
      result = "blocked";
    }
    if (!alive()) return;
    running = false;
    retry.disabled = compare.disabled = false;
    status();
    votes.hidden = media || result !== "ok";
    info2.textContent = { ok: media ? "若只有媒體播放有聲，請返回 Safari 再試兩聲。" : "剛才聽到哪一下？", blocked: "瀏覽器未能啟動聲音。點「再試一次」重新開聲。", missing: "錄音未載入。請在連線恢復後重試。", muted: "已靜音", cancelled: "試聲中斷，可再試一次。" }[result] || "請再試一次";
    if (result === "ok" && !media) {
      left.classList.add("lit");
      right.classList.add("lit");
    }
    focus2(0);
  }
  run(false);
}

// v17/shiro.js
var { sin: sin2, cos: cos2, PI: PI2, min, max, abs, hypot } = Math;
var ink6 = "#513935";
var cream2 = "#fff9e6";
var wood2 = "#ad704c";
var fur = "#fcf9ed";
var unit = (x) => min(1, max(0, x));
var ease2 = (x) => unit(x) ** 2 * (3 - 2 * unit(x));
var lerp2 = (a, b, p2) => a + (b - a) * p2;
function path4(g2, d, fill, w = 1.6, c = ink6) {
  const p2 = new Path2D(d);
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (w) {
    g2.strokeStyle = c;
    g2.lineWidth = w;
    g2.stroke(p2);
  }
}
function oval6(g2, x, y, rx, ry, c, w = 0, r = 0) {
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, r, 0, 2 * PI2);
  if (c) {
    g2.fillStyle = c;
    g2.fill();
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = ink6;
    g2.stroke();
  }
}
function rect2(g2, x, y, w, h, c, b = 0) {
  g2.fillStyle = c;
  g2.fillRect(x, y, w, h);
  if (b) {
    g2.strokeStyle = ink6;
    g2.lineWidth = b;
    g2.strokeRect(x, y, w, h);
  }
}
function pose2(g2, x, y, z = 1, r = 0) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(r);
  g2.scale(z, z);
}
function shadow2(g2, x, y, r) {
  oval6(g2, x, y, r, 0.205 * r, "#4236353a");
}
function hedge(g2, x, y, z = 1, flowers = false) {
  pose2(g2, x, y, z);
  path4(g2, "M-90 0 Q-111-40-77-52 Q-83-85-41-78 Q-18-126 18-96 Q53-103 58-73 Q98-70 81-35 Q108-10 87 1Z", "#446745", 1, "#486247");
  path4(g2, "M-89-22 Q-99-55-66-54 Q-79-81-38-71 Q-21-110 10-89 Q33-100 50-64 Q87-69 78-41 Q47-23 32-33 Q5-2-19-21 Q-54-5-64-29Z", "#769250", 0);
  for (let i = 0; i < 32; i++) {
    const a = i * 2.4, r = 11 * Math.sqrt(i), u = cos2(a) * r * 1.16, v = -52 + sin2(a) * r * 0.57;
    oval6(g2, u, v, 8 - i % 3, 3 + i % 2, i % 2 ? "#a0af62" : "#587e4c", 0, a);
    if (flowers && i % 4 === 1) {
      for (let k = 0; k < 5; k++) oval6(g2, u + 6 * cos2(1.257 * k), v + 6 * sin2(1.257 * k), 5, 5, i % 8 === 1 ? "#ef9785" : "#ffe5cf");
      oval6(g2, u, v, 3, 3, "#ffdd67");
    }
  }
  g2.restore();
}
function house(g2) {
  shadow2(g2, 138, 344, 178);
  path4(g2, "M-10 166L113 99L252 165L254 338L-8 343Z", "#e2dfca", 2);
  path4(g2, "M-20 165L115 74L277 166L267 181L114 99L-15 186Z", "#435377", 2);
  path4(g2, "M-15 164L115 78L270 166", null, 4, "#7686a3");
  path4(g2, "M27 341L29 246C35 164 196 155 203 248L206 340Z", "#3b333b");
  path4(g2, "M40 341Q78 317 151 318L203 321L206 340Z", "#9b7960");
  pose2(g2, 114, 148, 1, -0.018);
  rect2(g2, -47, -17, 94, 35, "#fff5d8", 1);
  path4(g2, "M-32-10L-24-6M-34-1L-26 2M-28 12Q-14 8-8-8 M5 10L5-9L26-9L26 11M6 8H26", null, 3);
  g2.restore();
}
function yard(g2) {
  rect2(g2, 0, 0, 960, 540, "#bac37d");
  rect2(g2, 0, 0, 960, 160, "#a0c6db");
  hedge(g2, 275, 145, 1.5);
  rect2(g2, 0, 128, 960, 162, "#e2cb90", 1);
  rect2(g2, 0, 125, 960, 13, "#b48a68", 1);
  path4(g2, "M0 280L471 270L495 290H0Z", "#c0af75", 0);
  for (let i = 0; i < 125; i++) {
    const x = (i * 241 + 17 * i * i) % 960, y = 289 + i * 527 % 249;
    pose2(g2, x, y, 0.58 + (y - 289) / 260);
    path4(g2, "M-5 0L-9-4M-1-1V-6M3 0L6-3", null, 1.5, i % 2 ? "#79925c" : "#dbd191");
    g2.restore();
  }
  hedge(g2, 325, 305, 0.83);
  house(g2);
  rect2(g2, 390, 0, 570, 298, "#c2ad75", 1);
  rect2(g2, 417, 0, 551, 213, "#f6dfac");
  rect2(g2, 412, 172, 548, 63, "#9ca869");
  rect2(g2, 426, 0, 544, 171, "#e5cfb1", 1);
  rect2(g2, 410, 0, 23, 244, "#926142", 1);
  rect2(g2, 851, 0, 19, 245, wood2, 1);
  rect2(g2, 871, 0, 95, 244, "#abbfc1", 1);
  path4(g2, "M871 112L960 34V69L871 156ZM871 168L960 87V97L871 183Z", "#e3eee66e", 0);
  rect2(g2, 435, 164, 417, 9, wood2, 1);
  rect2(g2, 621, 0, 7, 164, "#b68159", 1);
  oval6(g2, 642, 83, 6, 9, "#624640");
  rect2(g2, 420, 212, 540, 10, "#7a6854", 1);
  path4(g2, "M381 247L959 240L970 317L383 321Z", "#623e37");
  rect2(g2, 405, 269, 28, 69, "#835439", 1.5);
  rect2(g2, 815, 265, 30, 69, "#835439", 1.5);
  path4(g2, "M382 220L971 220V266L371 269Z", "#e5b776");
  for (let i = 0; i < 10; i++) {
    const x = 384 + i * 62;
    path4(g2, "M" + x + " 222l" + (i * 4 - 15) + " 46", null, 1, "#926d4c");
    oval6(g2, x + 24, 260, 2, 1.5, "#80694f");
    oval6(g2, x + 26, 240, 16, 1, "#d59d61", 0, 0.08);
  }
  path4(g2, "M371 269L971 266V284L370 288Z", "#bb8054");
  hedge(g2, 934, 358, 0.89, true);
  shadow2(g2, 217, 393, 60);
  path4(g2, "M169 372Q162 398 217 398Q272 398 265 372Z", "#578fc7");
  oval6(g2, 217, 372, 48, 15, "#accce2", 1.4);
  oval6(g2, 217, 374, 39, 10, "#6187a2", 1.1);
  path4(g2, "M196 375q14 4 27 1", null, 2, "#dee8e7");
}
function room2(g2, chair) {
  rect2(g2, 0, 0, 960, 540, chair ? "#cb8b76" : "#a2b67b");
  rect2(g2, 0, 0, 960, 264, "#f0d5b8");
  rect2(g2, 0, 245, 960, 27, "#995b43", 1);
  rect2(g2, 0, 246, 960, 5, "#c67e51");
  rect2(g2, 0, 0, 266, 260, "#a1c5d3", 2);
  rect2(g2, 0, 140, 266, 127, "#e5cc92", 1);
  hedge(g2, 175, 265, 0.78, true);
  rect2(g2, 0, 235, 260, 30, "#a9ba6e");
  rect2(g2, 0, 260, 271, 12, "#b6915a", 1);
  rect2(g2, 256, 0, 23, 271, wood2, 2);
  rect2(g2, 0, 0, 81, 260, "#b2c5c0", 1);
  rect2(g2, 80, 0, 11, 264, "#96694c", 1);
  path4(g2, "M-8 119L80 36V58L-8 145ZM-8 160L80 75V83L-8 170Z", "#ffffff54", 0);
  path4(g2, "M91 272L253 272L78 540H0V390Z", "#fce69652", 0);
  for (let j = 1; j < 6; j++) rect2(g2, 274 + j * 126, 0, 4, 245, "#ddb99b");
  if (!chair) {
    path4(g2, "M381 270L69 541M799 271L940 541M0 416H960", null, 5, "#758d61");
    for (let y = 280; y < 540; y += 6) rect2(g2, 0, y, 960, 1, "#ffffe11c");
    rect2(g2, 335, 57, 113, 139, wood2, 1.8);
    rect2(g2, 344, 66, 95, 121, "#ffffe8", 1);
    path4(g2, "M391 174 Q379 132 408 97 M387 146Q342 141 356 122Q388 133 387 146 M389 164Q393 139 420 146Q411 163 389 164", "#83965f", 1, "#686445");
    path4(g2, "M400 119Q375 109 383 85L397 96L410 83L415 97L425 92Q426 116 400 119Z", "#dd815c", 1);
    g2.save();
    g2.translate(0, 48);
    g2.scale(1, 0.855);
    path4(g2, "M526 93L543 81L967 76V296L531 329Z", "#965439", 2);
    path4(g2, "M529 98L937 95L936 331L527 329Z", "#b57250");
    for (let i = 0; i < 3; i++) {
      const y = 109 + i * 70;
      rect2(g2, 540, y, 381, 65, i === 0 ? "#c28459" : "#c68961", 1.5);
      rect2(g2, 543, y + 2, 375, 4, "#de9f72");
      for (const x of [611, 836]) {
        oval6(g2, x, y + 33, 24, 4, "#895143");
        rect2(g2, x - 18, y + 26, 36, 6, "#563834", 1);
      }
      for (let j = 0; j < 4; j++) oval6(g2, 569 + j * 90, y + 9 + (19 * j + 13 * i) % 50, 25, 1, "#b57853");
    }
    rect2(g2, 515, 87, 452, 14, wood2, 2);
    rect2(g2, 516, 88, 450, 3, "#da9d76");
    for (let i = 0; i < 5; i++) {
      const x = 750 + i * 38, y = 42 + 18 * i % 28;
      rect2(g2, x, y, 28, 86 - y, ["#d28c8d", "#e7b067", "#88afa4", "#a7cbdb", "#ecc188"][i], 1);
      rect2(g2, x + 5, y - 11, 18, 11, cream2, 1);
      rect2(g2, x + 3, y + 8, 22, 12, "#fcf1d9");
    }
    g2.restore();
  } else {
    rect2(g2, 751, 0, 209, 270, "#a66f4e", 1);
    for (let i = 0; i < 3; i++) {
      rect2(g2, 764, 18 + 80 * i, 186, 73, "#c48461", 1.4);
      oval6(g2, 856, 51 + i * 80, 13, 6, "#6c3d37");
    }
    path4(g2, "M278 232L872 237L948 329L204 317Z", "#7b453329", 0);
    path4(g2, "M315 15L321 304H346L347 14ZM799 11L799 307H827L834 11Z", "#9d6743");
    path4(g2, "M449 0L447 165L464 169L468 0ZM671 0L669 172L684 169L691 0Z", "#b57b49");
    path4(g2, "M448 90L685 94L695 107L451 105Z", "#de9f64");
    path4(g2, "M451 162H688L681 347H661L662 181H470L473 347H454Z", "#ab734d");
    path4(g2, "M449 151L688 154L752 217L378 211Z", "#cc8395");
    path4(g2, "M389 208L755 214V234L386 228Z", "#e3a85c");
    path4(g2, "M0 31L960 22V53L0 61Z", "#cb935d");
    path4(g2, "M259 272L0 374M0 390L276 272M718 272L960 386M744 272L960 368", null, 4, "#dca28d");
    for (let i = 0; i < 170; i++) oval6(g2, (i * 77 + i * i * 9) % 955, 278 + i * 179 % 262, 1 + i % 4, 1, "#ffd2ac35", 0, i * 0.68);
  }
}
function lip2(g2, x, y, a = 0) {
  pose2(g2, x, y, 1, a);
  rect2(g2, -24, -9, 28, 18, "#52578b", 1.4);
  rect2(g2, 4, -8, 9, 16, "#ffc856", 1);
  path4(g2, "M13-6H29L23 6H13Z", "#d93654", 1);
  rect2(g2, -21, -6, 20, 3, "#a3acd0");
  g2.restore();
}
function pot2(g2, x, y, a = 0) {
  pose2(g2, x, y, 1, a);
  path4(g2, "M-24-15H24V14Q25 21 0 21Q-24 21-24 14Z", "#9bd7d8");
  rect2(g2, -25, -18, 50, 10, "#5c7c9e", 1);
  oval6(g2, 0, -18, 25, 6, "#d4ece7", 1.3);
  rect2(g2, -20, -4, 40, 13, "#fdf7df");
  path4(g2, "M-11 2H8", null, 1.7, "#ab5750");
  g2.restore();
}
function ball(g2, x, y, t) {
  shadow2(g2, x, y, 31);
  pose2(g2, x, y - 24, 1, t);
  oval6(g2, 0, 0, 25, 25, "#fff4d9", 1.5);
  path4(g2, "M-24-1Q-11-18 18-17Q27-7 24 5Q9-6-23 9Z", "#db5845", 1);
  path4(g2, "M-19 15Q3 4 23 11Q15 28-7 24Z", "#4278a3", 1);
  oval6(g2, -9, -12, 6, 3, "#fff9e7", 0, -0.6);
  g2.restore();
}
function cloth2(g2, x, y, r = 0) {
  pose2(g2, x, y, 1, r);
  path4(g2, "M-28-13Q-12-8 9-15L30-8Q28 8 17 10Q-2 6-29 14L-25 5Z", "#fcf1cd");
  path4(g2, "M-20-9L-19 8M-14-10L-13 8M18-11L11 7", null, 2.3, "#c86461");
  g2.restore();
}
function down(g2, x, y, t, face2, sink) {
  pose2(g2, x, y, 1);
  g2.scale(face2, 1 - 0.39 * sink);
  path4(g2, "M-40-17Q-83-9-92-39Q-99-64-85-51Q-67-31-40-35Z", fur);
  path4(g2, "M-51-6Q-66-3-75-8Q-82-17-55-23Q-42-59 2-50L45-32L40-11Q26-3-51-6Z", fur);
  path4(g2, "M10-12Q24-2 56-5L78-12Q93-12 87-5Q86 0 50 0L18-1Q6-4 10-12", fur);
  path4(g2, "M6-48Q-9-24 18-16L23-22L14-46Z", "#40609d");
  pose2(g2, 48, -27 + 1.5 * sin2(t * 5), 1, -0.04);
  path4(g2, "M-33-21C-67-43-57-8-79-5Q-78 7-61 4L-34-2 M24-20Q57-37 63 0L29 2", fur);
  path4(g2, "M-38-10C-33-43 31-49 40-13Q60 26 8 22Q-57 26-38-10Z", fur);
  path4(g2, "M-17-17q7-8 12 0M11-17q9-6 14 0M-17-5l11 3-11 3M25-6L15-2l11 3", null, 1.8);
  oval6(g2, 6, 5, 8, 4, "#422c2b");
  path4(g2, "M-27-5l-4 9M-21-4l-4 10M30-5l-2 9M36-6l-3 10", null, 2, "#e89a84");
  g2.restore();
  g2.restore();
}
function forelegs(g2) {
  path4(g2, "M380 224L414 225L407 397L380 396ZM717 230H751L757 398L730 399Z", "#b77b4c", 2);
  path4(g2, "M383 231L382 390M721 237L733 389", null, 3, "#dda768");
}
var titles = ["狗屋前的動靜", "櫃上的小罐子", "搶在小葵前面", "尾巴闖禍", "木廊下的救兵", "最後一次伏下"];
var music = ["calm", "mystery", "chase", "joke", "chase", "warm"];
function create(api2, save2) {
  const s = { n: 1, p: 0, x: 118, y: 344, f: 1, age: 0, t: 0, ...save2 };
  const { fx: fx2, say: say2 } = api2;
  let dest = s.destination, walking = false, stride2 = 0, signal2 = 0, finished = false;
  delete s.destination;
  const porch = () => s.flower ? 713 : 491;
  const lx = () => s.flower ? 823 : 450;
  const target = () => s.cut ? porch() - 93 : s.ball ? porch() + 84 : porch() + (s.flower ? -111 : 124);
  const dark3 = () => s.oldDrop ? 448 : 634;
  if (save2?.n === 2 && save2?.side && save2?.dropRevision == null) s.oldDrop = true;
  s.dropRevision = 1;
  s.seen ??= {};
  function found(k) {
    if (!s.seen[k]) {
      s.seen[k] = true;
      api2.progress();
    }
  }
  const chairPath = () => s.outer ? 488 : 649;
  const drive = () => s.n === 2 && s.p === 2 || s.n === 3 && s.p === 2 || s.n === 5 && s.p === 2;
  function reach() {
    if (s.n === 2) return [dark3(), 369];
    if (s.n === 3) return [chairPath(), s.outer ? 423 : 332];
    return [target(), 343];
  }
  const ready = () => near(...reach(), s.n === 2 ? 44 : 58);
  function intercept() {
    const [X3, Y3] = reach();
    if (!ready()) {
      dest = { x: X3, y: Y3, id: "brace" };
      return;
    }
    if (s.n === 2) {
      s.x = X3 - 45;
      s.y = Y3;
      s.f = 1;
      s.lunge = s.age > 2.6;
      s.bump = !s.towel;
      if (s.towel) say2("幸好有小手巾墊着，頭頂沒有腫起來！", 2.5);
      else if (s.lunge) say2("呼！小白用鼻子頂了最後一下。", 2);
    } else if (s.n === 3) {
      s.late = s.age > (s.bump ? 4.3 : 3.3);
      s.f = s.outer ? 1 : -1;
      if (!s.late && !s.bumpChair) s.clean = true;
      if (s.late) say2("小葵停下來看了小白一眼，剛好趕上。", 2.4);
    } else {
      s.quick = s.age < 3.5;
      s.f = s.x > X3 ? -1 : 1;
      s.x = X3;
      s.y = 354;
      if (!s.quick) say2("小葵抓緊了木板。小白，接住！", 2);
    }
    change2(1, s.n === 2 ? "knock" : "whoosh", "quiet");
  }
  const grass = () => s.n === 1 || s.n >= 5;
  const low2 = () => grass() ? 333 : 300;
  const near = (x, y, r = 66) => hypot(s.x - x, (s.y - y) * 1.15) < r;
  const change2 = (p2, sound, mood2) => {
    s.p = p2;
    s.age = 0;
    dest = null;
    walking = false;
    signal2 = 0;
    api2.progress();
    if (mood2) api2.music(mood2);
    if (sound) fx2(sound);
  };
  function stage(n, x, y, f) {
    s.n = n;
    s.x = x;
    s.y = y;
    s.f = f;
    change2(0, null, n === 4 ? "daily" : music[n - 1]);
    if (n === 2) {
      s.x = s.side ? 322 : 205;
      say2(s.side ? "小罐懸空了。先看地上的影子。" : "小葵一拉櫃門，罐子就會掉下來！", 3.2);
    }
    if (n === 5) say2(s.flower ? "尾巴一掃，唇膏飛到右邊花叢去了！" : "唇膏滾到草地了，小葵正想伸手拿。", 2.8);
  }
  api2.music(film() ? "quiet" : s.n === 4 || s.n === 1 ? "daily" : music[s.n - 1]);
  function film() {
    return [[1], [1], [1], [2], [1], [3, 5]][s.n - 1].includes(s.p);
  }
  function cues3() {
    const { n, p: p2 } = s, a = [];
    const add = (id, x, y, name, r = 64, dy = -26, extra = false) => a.push({ id, x, y, name, r, dy, extra });
    if (film()) return a;
    if (drive()) {
      const [X3, Y3] = reach();
      add("brace", X3, Y3, s.n === 2 ? "頂住" : s.n === 3 ? "撲前" : "接住", s.n === 2 ? 44 : 58, s.n === 5 ? -222 : -132);
      return a;
    }
    if (n === 1) {
      add("edge", 514, 337, "探頭", 76, -64);
      add("side", 785, 337, "踮腳看", 74, -66);
      add("dish", 217, 392, "聞一聞", 56, -63, true);
      add("sniff", 341, 335, "聞草叢", 54, -68, true);
      if (s.find && !s.towel) add("towel", 352, 423, "叼手巾", 65, -65, true);
    } else if (n === 2) {
      add("catch", 550, 348, "接罐子", 65, -4);
      add("block", 697, 401, "用背擋", 66, 24);
      add("look", 815, 326, "看櫃腳", 60, -21, true);
    } else if (n === 3) {
      add("under", 554, 335, "鑽進去", 73, -59);
      add("slide", 655, 435, "側身滑入", 74, 23);
      add("leg", 865, 303, "看椅背", 63, -15, true);
    } else if (n === 4) {
      add("door", 181, 320, "退回木廊", 72, -68);
      if (p2 === 0) add("fetch", s.block ? 318 : 480, 375, "叼起小罐", 65, -56);
      else add("explain", 420, 358, "交給小新", 76, -81);
      add("wink", 814, 418, "哄妹妹", 72, -150, true);
    } else if (n === 5) {
      add("save", porch(), 345, s.ball ? "引她過來" : "側身靠近", 68, -144);
      if (!s.ball) add("ball", porch() - 40, 413, "推開球", 53, 32);
      add("shortcut", 337, 337, "穿過灌木", 55, -85, true);
      add("rest", 170, 352, "歇一會", 62, -92, true);
    } else if (p2 === 0) {
      add("lip", lx(), 396, "叼起唇膏", 72, -51);
      add("play", 600, 377, "搖尾巴", 58, -122, true);
    } else if (p2 === 1) {
      add("near", 489, 332, "放在門邊", 71, -83);
      add("far", 742, 332, "放進屋內", 76, -96);
    } else if (p2 === 2 && !s.wait) add("down", s.far ? 706 : 515, 338, "伏下", 68, -153);
    else if (p2 === 4) {
      add("home", 175, 348, "回狗屋", 80, -105);
      if (!s.waved) add("wave", s.far ? 706 : 515, 342, "回頭看", 85, 37);
    }
    return a;
  }
  const dist2 = (q) => hypot(s.x - q.x, (s.y - q.y) * 1.12);
  const close3 = () => cues3().sort((a, b) => dist2(a) - dist2(b)).find((q) => dist2(q) < q.r);
  const aim = () => cues3().filter((q) => !q.extra).sort((a, b) => dist2(a) - dist2(b))[0];
  function task() {
    if (film()) return ["小葵望向化妝櫃……", "小白趕得上嗎？", "呼，趕得上！", "咦？有東西飛了出去！", "小葵安全了。", "小白，辛苦你了。"][s.n - 1];
    if (s.wait) return "鬆開方向鍵，等妹妹把手搭在背上";
    if (drive()) return s.n === 2 ? "罐子傾斜了！走到影子下方頂住" : s.n === 3 ? "唇膏反彈了！搶在妹妹前面撲低" : "她轉身了！看她的小手，站在正下方";
    return [
      "點小葵，讓小白從木廊探頭",
      "走到罐子下方接住，或在妹妹前面用背擋",
      "鑽進椅底，還是從椅腳外側包抄？",
      s.p ? "把罐子交給小新，或退回木廊" : "小新剛進來！退到門口，還是叼起小罐？",
      s.ball ? "球滾開了，靠近木廊引她過來" : "從側面靠近小葵，或先推開球",
      ["叼起草地上的唇膏", "把唇膏放回木廊", "站到妹妹與木廊之間，伏下來", "", "回狗屋休息，或先回頭看看妹妹"][s.p]
    ][s.n - 1];
  }
  function hint() {
    if (film()) return "按動作鍵或輕觸畫面，可略過演出。";
    if (s.wait) return "別動，她的手快碰到小白的背了。";
    if (drive()) return s.n === 2 ? "留意地上的深色橢圓，走到中間按「頂住」。" : s.n === 3 ? s.outer ? "沿着地毯向左，截住反彈回來的唇膏。" : "往右邊椅腳走，到唇膏前面按「撲前」。" : "手指掛在木板邊。走到她腳下，按「接住」。";
    return [
      "沿草地向右走，到木廊邊按「探頭」。",
      "走到櫃前的陰影接住罐子，或站到小葵左邊用背擋開。",
      "椅子中間有空隙。也可以繞過椅腳，從右下方滑入。",
      s.p ? "把罐子交到小新手上，他就知道發生甚麼事了嗎？" : "左邊趟門是出口。也可先叼起地上的罐子給小新看。",
      s.flower ? "妹妹往右邊花叢爬！先推球，或從右邊繞過。" : "妹妹往左邊草地爬！先推球，或貼着木廊側身進去。",
      ["唇膏的金色邊在草地上閃光。", "靠近門邊或右邊的木板，將唇膏放下。", "停在妹妹面前，按「伏下」，讓她踩着背爬上去。", "", "往左邊的狗屋走，到屋前按「回狗屋」。"][s.p]
    ][s.n - 1];
  }
  function use(id) {
    const { x, y } = s;
    if (["dish", "sniff", "towel", "look", "leg", "wink", "rest", "play", "wave", "ball", "shortcut"].includes(id)) found(id);
    switch (id) {
      case "brace":
        intercept();
        break;
      case "dish":
        s.sniff = s.t + 1.3;
        fx2("bubbles");
        s.find = true;
        say2("食盆旁有妹妹的氣味。草地上有甚麼？");
        break;
      case "sniff":
        s.sniff = s.t + 1;
        fx2("leaf");
        s.find = true;
        say2("小小一條手巾，還有牛奶的香味。");
        break;
      case "towel":
        s.towel = true;
        fx2("cloth");
        say2("是小葵的手巾。順道還給她吧。");
        break;
      case "side":
      case "edge":
        s.looks = (s.looks || 0) | (id === "side" ? 2 : 1);
        s.side = id === "side";
        s.f = 1;
        s.x = s.side ? 785 : 514;
        s.y = 337;
        change2(1, "wood", "quiet");
        say2(s.side ? "罐子只剩一半擱在櫃上！" : "妹妹想拿唇膏，手肘卻勾着櫃門。");
        break;
      case "look":
        fx2("knock");
        say2("小葵的手碰着櫃門。一鬆手，罐子便會跌下來！");
        break;
      case "block":
        s.block = true;
        s.bump = false;
        s.f = -1;
        s.x = 670;
        s.y = 395;
        change2(1, "knock", "quiet");
        break;
      case "catch":
        s.block = false;
        s.f = s.side ? -1 : 1;
        change2(2, "knock", "quiet");
        break;
      case "leg":
        fx2("squeak");
        say2("兩隻椅腳之間剛好容得下小白。");
        break;
      case "slide":
      case "under":
        s.outer = id === "slide";
        s.f = s.outer ? -1 : 1;
        s.x = s.outer ? 656 : 554;
        s.y = s.outer ? 424 : 346;
        change2(2, "swish");
        break;
      case "fetch":
        change2(1, "wood");
        say2("小白，你連媽媽的東西也拿來玩？", 2.5, "小新");
        break;
      case "wink":
        fx2("chuckle");
        s.smile = s.t + 1.5;
        s.f = 1;
        say2("小葵沒事。偏偏小新只看見小白在屋內。");
        break;
      case "door":
      case "explain":
        s.flower = id === "explain";
        s.x = s.flower ? 413 : 201;
        s.y = 334;
        s.f = -1;
        change2(2, "squeak", "quiet");
        say2("小白！你又偷偷跑進屋？", 2, "小新");
        break;
      case "ball":
        s.ball = true;
        s.roll = s.t;
        fx2("bounce");
        s.f = 1;
        say2("落腳的位置空出來了。", 1.65);
        break;
      case "shortcut":
        s.cut = true;
        fx2("leaf");
        dest = { x: porch(), y: 335, id: "save" };
        break;
      case "rest":
        s.sniff = s.t + 1.4;
        fx2("bark");
        say2(s.flower ? "門縫裏露出一隻小手，往花叢那邊伸！" : "小葵正往草地上的唇膏爬！");
        break;
      case "save":
        s.f = x > porch() ? -1 : 1;
        s.x = porch();
        s.y = 354;
        change2(2, "rustle", "quiet");
        break;
      case "play":
        fx2("chuckle");
        s.smile = s.t + 1.5;
        s.f = x > 600 ? -1 : 1;
        say2("小葵也學着小白搖屁股。");
        break;
      case "lip":
        s.f = x > lx() ? -1 : 1;
        change2(1, "rustle");
        break;
      case "far":
      case "near":
        s.far = id === "far";
        s.f = 1;
        s.x = s.far ? 742 : 489;
        s.y = 334;
        change2(2, "wood");
        break;
      case "down":
        found("down");
        s.x = s.far ? 706 : 515;
        s.y = 341;
        s.f = -1;
        s.wait = s.t;
        dest = null;
        walking = false;
        fx2("cloth");
        break;
      case "wave":
        s.waved = true;
        s.f = 1;
        fx2("chuckle");
        say2("小葵也伏了下來，靜靜看着小白。");
        break;
      case "home":
        s.x = 123;
        s.y = 343;
        s.f = 1;
        change2(5, "grass", "quiet");
        break;
    }
  }
  function advance() {
    switch (s.n) {
      case 1:
        if (s.looks === 3 || s.revisited || !api2.choose) {
          stage(2, 178, 358, 1);
          break;
        }
        s.revisited = true;
        api2.choose(s.side ? "小罐快掉了！" : "小葵拉住了櫃門", [
          ["跑進屋裏", "趕到櫃前接應"],
          [s.side ? "換到正面看" : "換到側面看", s.side ? "看清楚妹妹的手" : "看清楚櫃上的東西"]
        ], (i) => {
          if (!i) stage(2, 178, 358, 1);
          else {
            change2(0, "grass", "daily");
            dest = cues3().find((q) => q.id === (s.side ? "edge" : "side"));
          }
        });
        break;
      case 2:
        stage(3, 118, 337, 1);
        break;
      case 3:
        stage(4, 622, 385, -1);
        say2("小白？你怎會在這裏？", 2.6, "小新");
        break;
      case 4:
        stage(5, 231, 357, 1);
        break;
      case 5:
        stage(6, target() - 28, 356, 1);
        break;
      case 6:
        if (s.p === 3) {
          s.x -= 73;
          change2(4, "chuckle", "joke");
          say2("小新！你不是說會好好看着妹妹的嗎？", 3, "美冴");
        } else if (!finished) {
          finished = true;
          api2.finish(s.waved ? "妹妹學會了伏下" : s.towel && !s.block ? "一條小手巾的功勞" : s.clean && s.quick ? "快一步的保鑣" : "沒人看見的保鑣", (s.flower ? "唇膏飛到花叢旁。" : "唇膏落在草地。") + (s.waved ? "小葵也學會伏下。" : "小葵爬回屋裏。") + (s.towel ? "小白枕著手巾睡着了。" : "小白終於可以休息了。"));
        }
    }
  }
  function act2() {
    dest = null;
    if (film()) return advance();
    if (s.wait) return;
    const q = close3();
    if (q) use(q.id);
    else {
      const at5 = aim();
      if (at5) {
        dest = at5;
        signal2 = s.t + 1.6;
        fx2("bark");
      }
    }
  }
  function tap(x, y) {
    if (film()) return advance();
    if (s.n === 1 && x > 552 && x < 699 && y > 97 && y < 259) {
      dest = cues3().find((c) => c.id === (s.x > 670 ? "side" : "edge"));
      s.ears = s.t;
      fx2("bark");
      return;
    }
    if (s.wait && near(x, y, 85)) return;
    if (s.wait) s.wait = 0;
    if (drive() && abs(x - reach()[0]) < 63 && y > 130 && y < 465) return intercept();
    const d = (q2) => min(hypot(q2.x - x, q2.y + q2.dy - y), hypot(q2.x - x, (q2.y - y) * 1.2), dist2(q2) < q2.r ? hypot(q2.x - x, q2.y - 143 - y) : Infinity);
    const q = cues3().sort((a, b) => d(a) - d(b))[0];
    if (q && d(q) < 60) {
      if (dist2(q) < q.r) return use(q.id);
      dest = q;
    } else dest = { x: min(886, max(85, x)), y: min(463, max(low2(), y)) };
  }
  const duration2 = () => [2.65, 2.6, 2.4, 3.4, 2.6, s.p === 3 ? 3.7 : 2.2][s.n - 1];
  function tick(dt, dx, dy) {
    s.t += dt;
    s.age += dt;
    if (film()) {
      const mark2 = (a, key2) => {
        if (s.age >= a && s.age - dt < a) fx2(key2);
      };
      if (s.n === 1) mark2(1.4, "ting");
      if (s.n === 2) {
        mark2(0.82, s.towel && !s.block ? "cloth" : "bop");
        mark2(1.4, "rustle");
      }
      if (s.n === 3) {
        mark2(0.6, "squeak");
        mark2(1.45, "chuckle");
      }
      if (s.n === 4) {
        mark2(0.58, "swish");
        if (s.flower) mark2(1.06, "wood");
        mark2(1.87, "grass");
      }
      if (s.n === 5) {
        mark2(0.78, "grass");
        mark2(1.65, "chuckle");
      }
      if (s.n === 6 && s.p === 3) {
        mark2(0.9, "squeak");
        mark2(1.71, "wood");
        mark2(2.9, "snap");
      }
      if (s.age > duration2()) advance();
      return;
    }
    if (s.n === 1 && s.age >= 5 && s.age - dt < 5 && !s.introduced) {
      s.introduced = true;
      fx2("wood");
      say2("我有睇住妹妹㗎！", 2.4, "小新");
    }
    if (abs(dx) + abs(dy) > 0.08) dest = null;
    if (s.wait) {
      if (s.t - s.wait > 0.28 && hypot(dx, dy) > 0.48) {
        s.wait = 0;
        say2("小葵的手還碰不到。伏下後，鬆開方向鍵。", 2.3);
      } else {
        if (s.t - s.wait > (s.far ? 1.3 : 0.96)) {
          s.wait = 0;
          change2(3, "cloth", "quiet");
        }
        return;
      }
    }
    if (drive()) {
      if (ready() && s.age > 0.8 && (abs(dx) + abs(dy) < 0.08 || s.n === 3 && s.age > 1.2)) {
        intercept();
        return;
      }
      if (s.age >= 0.75 && s.age - dt < 0.75) fx2(s.n === 2 ? "knock" : s.n === 3 ? "bounce" : "wood");
      const promptAt = s.n === 5 ? 2 : 3.4;
      if (s.age > promptAt && s.age - dt <= promptAt) {
        signal2 = s.t + 4;
        fx2("squeak");
      }
    }
    const speed = dt * (s.n === 3 || s.n === 5 ? 247 : 192), to = dest;
    if (to) {
      dx = to.x - s.x;
      dy = to.y - s.y;
      if (hypot(dx, dy) < 6) {
        dest = null;
        walking = false;
        if (to.id) use(to.id);
        return;
      }
    }
    const d = hypot(dx, dy);
    walking = d > 0.08;
    if (!walking) return;
    const step = to ? min(speed, d) : speed * min(1, d);
    const vx = dx / d * step, vy = dy / d * step;
    const ax = s.x, ay = s.y;
    s.x = max(85, min(886, s.x + vx));
    s.y = max(low2(), min(463, s.y + vy));
    if (s.n === 5 && !s.ball && s.p === 0) {
      const bx = porch() - 40;
      if (near(bx, 413, 40) && to?.id !== "ball") {
        if (s.y < 418) s.y = 368;
        else s.y = 455;
        if (to && !to.id) dest = null;
        if (to?.id === "save") s.y = 368;
      }
    }
    if (s.n === 3 && s.y < 410 && s.y > 367 && min(abs(s.x - 394), abs(s.x - 739)) < 25) {
      if (!s.bumpChair || s.t - s.bumpChair > 2) {
        s.bumpChair = s.t;
        fx2("squeak");
      }
      if (to && to.y > 365 && to.y < 406) {
        s.x = to.x < 500 ? 428 : 706;
        s.y = to.y;
      } else if (to) s.y = to.y < 400 ? 360 : 414;
      else s.y = ay <= 387 ? 361 : 415;
    }
    if (abs(vx) > 0.04) s.f = vx < 0 ? -1 : 1;
    stride2 += hypot(s.x - ax, s.y - ay);
    if (stride2 > 44) {
      stride2 = 0;
      fx2(grass() ? "grass" : "sock");
    }
  }
  function draw3(g2) {
    const { x, y, f, t, n, p: p2, age: a } = s, anim = film();
    const q = (start2, duration3) => ease2((a - start2) / duration3);
    const babyPose = (X3, Y3, H, F, opts = {}, r = 0) => {
      pose2(g2, X3, Y3, 1, r);
      baby(g2, 0, 0, H, t, { face: F, ...opts });
      g2.restore();
    };
    function gleam(x2, y2) {
      pose2(g2, x2, y2, 0.85 + 0.29 * sin2(t * 6), sin2(t) * 0.3);
      path4(g2, "M0-15L3-4L11 0L3 3L0 14L-3 3L-10 0L-3-4Z", "#fff9c6", 1, "#bd863b");
      g2.restore();
    }
    function dog2(X3 = x, Y3 = y, F = f, flat = 0, bob = 0, react = false, roll2 = 0) {
      const H = 108 + (Y3 - 344) * 0.16;
      shadow2(g2, X3, Y3, 64);
      const sniff = s.sniff > t && !walking, dizzy = n === 3 && s.bumpChair && t - s.bumpChair < 0.52;
      pose2(g2, X3, Y3 - bob, 1, roll2);
      if (flat || sniff || dizzy) down(g2, 0, 0, t, F, flat || 0.23);
      else {
        neighbour(g2, "dog", 0, 0, H, t, { walk: walking, react, face: F });
        if (s.bump && (n !== 2 || a > 0.82)) {
          oval6(g2, F * H * 0.38, -H * 0.921, 10, 7, "#e5a494", 1);
          path4(g2, "M" + F * H * 0.38 + " " + (-H * 0.921 - 3) + "l-4 4m0-4l4 4", null, 1, "#8e5248");
        }
        if (n === 4 && p2 === 1) pot2(g2, F * H * 0.5, -H * 0.39, 0.3);
        if (n === 6 && p2 === 1) lip2(g2, F * H * 0.51, -H * 0.44, 0.18 * F);
        if (s.towel && n <= 2) {
          if (n === 2 && p2 === 1 && !s.block) cloth2(g2, 39 + 12 * q(0.95, 0.48), -H * (0.91 - 0.39 * q(0.95, 0.48)), 0.24 * q(0.95, 0.48));
          else cloth2(g2, F * H * 0.5, -H * 0.42, F * 0.25);
        }
      }
      g2.restore();
    }
    function hero() {
      const high2 = (s.age < 2.5 || s.ears != null && t - s.ears < 0.6) && s.n === 1;
      dog2(x, y, f, 0, 0, high2 || signal2 > t);
    }
    function dash(x2, y2, dir2) {
      for (let i = -1; i <= 1; i++) {
        pose2(g2, x2 + dir2 * (5 * sin2(7 * t) + i * 4), y2 + 13 * i, 1, dir2 * i * 0.13);
        path4(g2, "M0 0l" + -dir2 * (i ? 13 : 22) + " 0", null, 2.5, cream2);
        g2.restore();
      }
    }
    g2.save();
    g2.lineCap = "round";
    g2.lineJoin = "round";
    if (grass()) yard(g2);
    else room2(g2, n >= 3);
    if (n === 1) {
      const watch = p2 ? 0.43 + 0.57 * q(0.3, 0.75) : 0.43 * q(0.24, 0.6);
      if (!p2) {
        for (let i = 0; i < 4; i++) {
          const j = 1 + sin2(t * 4 - i);
          oval6(g2, 257 + 29 * i, 389 + 9 * i, 5 + j, 2 + j * 0.5, "#fff6db", 0.8);
        }
        if (a > 0.65) lip2(g2, 763, 153, 0.18);
        if (a > 1 && t % 3 < 1) gleam(790, 146);
        if (a > 4.9 && a < 5.7) dash(590, 230, 1);
      }
      api2.kid(g2, 496, 217, 138, -1, 0, "smile");
      babyPose(623 + 53 * watch, 245, 113, watch > 0.24 ? 1 : -1, { reach: 0.15 + 0.8 * watch, tilt: -0.52 * watch, walk: watch > 0 && watch < 1 });
      if (p2) {
        shadow2(g2, x, y, 63);
        pose2(g2, x, y);
        g2.scale(1, 1 + 0.29 * q(0, 0.46));
        neighbour(g2, "dog", 0, 0, 106, t, { face: 1, react: true });
        g2.restore();
        if (watch > 0.26) {
          lip2(g2, 760, 142, 0.13);
          gleam(792, 136);
          if (s.side) {
            rect2(g2, 715, 168, 93, 6, wood2, 1);
            pot2(g2, 717, 145, -0.14 - 0.1 * sin2(t * 8));
          } else {
            path4(g2, "M721 170L791 175V235L721 227Z", "#ad815e", 1.8);
            oval6(g2, 732, 197, 5, 6, cream2, 1.3);
            dash(728, 185, -1);
          }
        }
        for (const u of [-1, 1]) oval6(g2, x + 38 + 18 * u, 266, 9, 5, fur, 1.3);
      } else hero();
      if (s.find && !s.towel) {
        cloth2(g2, 352, 423, -0.33);
        gleam(375, 402);
      }
      if (!p2 && s.age < 5 && x < 205) path4(g2, "M162 222l10-19M174 231l18-10M177 243l20 2", null, 3, cream2);
    } else if (n === 2) {
      const r = p2 === 1 ? unit(a / 0.82) : 0, b = p2 === 1 ? q(0.82, 0.88) : 0;
      const tx = s.block ? 647 : dark3(), ty = s.block ? 309 : 249;
      const lamp = p2 === 2 ? lerp2(559, dark3(), q(0, 0.77)) : p2 === 1 ? tx : 559 + 18 * sin2(t * 3);
      const ramp2 = p2 === 2 ? q(0, 0.76) : p2 === 1 && !s.block ? 1 : 0;
      oval6(g2, lamp, 348 + ramp2 * 21, 27 + 9 * r + 9 * ramp2, 8 + 4 * r + 4 * ramp2, ramp2 ? "#3e302d93" : "#3e302d65");
      if (p2 === 2) dash(lamp, 335, s.oldDrop ? -1 : 1);
      if (p2 === 0 && s.side) {
        g2.save();
        g2.setLineDash([7, 6]);
        g2.strokeStyle = cream2;
        g2.lineWidth = 2.2;
        g2.beginPath();
        g2.ellipse(dark3(), 369, 45, 13, 0, 0, Math.PI * 2);
        g2.stroke();
        g2.restore();
      }
      const lipDrop = p2 === 1 ? q(1.17, 1) : 0;
      lip2(g2, 694 - 296 * lipDrop, 111 + 256 * lipDrop * lipDrop, -0.1 + 8 * lipDrop);
      shadow2(g2, 776, 387, 69);
      babyPose(776, 387, 149, -1, { reach: 0.88, tilt: b * 0.48 - 0.57, up: 1 - b, joy: b > 0.5 });
      if (p2 === 1) dog2(x, y, f, s.block && a > 0.58 ? 0.3 : 0, 0, a < 1.5);
      else hero();
      const rim = lerp2(593, tx, 0.38 * ramp2);
      pot2(g2, p2 === 1 ? lerp2(rim, tx, r) - b * (tx - (s.block ? 318 : 480)) : rim + 7 * sin2(t * 3), 101 + (ty - 101) * r * r + (351 - ty) * b - 44 * sin2(b * PI2), 0.22 * sin2(t * 3) + r * 3 + b * 8 + (s.oldDrop ? -1 : 1) * ramp2 * 0.51);
      if (p2 !== 1) dash(rim + 47, 89, 1);
    } else if (n === 3) {
      const entry = p2 === 0 ? ease2(a / 5) : 1, crawl = p2 === 1 ? 1 : p2 === 2 ? ease2(a / (s.bump ? 4.3 : 3.3)) : 0;
      const r = p2 === 1 ? q(0.08, 0.56) : 0, px = lerp2(x, chairPath(), r), py = lerp2(y, s.outer ? 412 : 352, r);
      const by = lerp2(396, py - 13, r);
      const start2 = 237 + 49 * entry + 58 * crawl;
      const bx = lerp2(start2, chairPath() - 99, r);
      const front = s.outer && p2 > 0;
      if (front) forelegs(g2);
      if (p2 === 1) dog2(px, py, s.outer ? 1 : -1, a > 0.35 ? 0.12 + 0.77 * sin2(q(0.35, 1.3) * PI2) : 0);
      else hero();
      shadow2(g2, bx, by, 63);
      babyPose(bx, by - 18 * r, 143, 1, { reach: 0.8, walk: p2 === 2 && crawl < 1 || p2 === 1 && r < 1, joy: p2 === 1 && a > 1.3 });
      if (!front) forelegs(g2);
      const recoil = p2 === 2 ? ease2((a - 0.45) / 0.58) : p2 === 1 ? 1 : 0;
      const rim = p2 === 2 ? lerp2(476, s.outer ? 701 : 416, q(0, 0.45)) : p2 === 1 ? s.outer ? 701 : 416 : 308 + 168 * entry;
      const stick = lerp2(rim, chairPath(), recoil);
      lip2(g2, stick, lerp2(399, s.outer ? 438 : 363, recoil), -4 * entry + 6 * recoil);
      if (p2 === 2 && recoil > 0.15) dash(stick, 340, s.outer ? -1 : 1);
      if (s.bumpChair && t - s.bumpChair < 0.58) {
        const leg2 = x < 559 ? 394 : 739;
        dash(leg2 + 22, 382, 1);
        dash(leg2 - 20, 370, -1);
      }
      if (p2 === 1 && a > 0.7) dash(px - 10, py - 61, 1);
      if (p2 === 1 && a > 1.43) api2.kid(g2, 27 + 126 * q(1.43, 0.86), 313, 213, 1, true, "surprise");
    } else if (n === 4) {
      if (p2 === 2) {
        const flight = q(0.58, 0.55), air = q(1.13, 0.74);
        if (a < 1.13) {
          dog2(x - 43 * q(0, 0.58), 342, -1, 0, 25 * q(0.28, 0.36), true);
          api2.kid(g2, x - 85, 330, 216, 1, 0, "surprise");
          babyPose(808, 412, 143, -1, { joy: true });
          forelegs(g2);
          lip2(g2, lerp2(x + 45, 213, flight), 303 - 79 * sin2(flight * PI2), 11 * flight);
        } else {
          yard(g2);
          api2.kid(g2, 514, 217, 142, -1, 0, "idle");
          babyPose(622, 242, 112, 1, { reach: air });
          lip2(g2, lerp2(418, lx(), air), 222 + 164 * air - 87 * sin2(air * PI2), 17 * air);
          if (air === 1) gleam(lx() + 26, 366);
          dog2(277, 344, -1, 0, 0, air === 1);
        }
      } else {
        api2.kid(g2, 295, 322, 217, x < 295 ? -1 : 1, 0, "surprise");
        babyPose(813, 420, 141, -1, { joy: s.smile > t, reach: 0.54 });
        if (!p2) pot2(g2, s.block ? 318 : 480, 350, 0.22);
        lip2(g2, 578, 378, 0.05);
        if (y < 390) hero();
        forelegs(g2);
        if (y >= 390) hero();
      }
    } else if (n === 5) {
      const a1 = p2 ? 1 : ease2(a / 6), fall = p2 === 1 ? q(0.05, 0.73) : 0, roll2 = p2 === 1 ? q(0.78, 0.72) : 0;
      const angle = p2 ? target() > porch() ? 1 : -1 : s.flower ? 1 : -1;
      const drift = p2 === 1 ? 1 : p2 === 2 ? q(0.26, 0.8) : 0;
      const ax = lerp2(lerp2(601, porch(), a1), target(), drift) + 81 * roll2 * angle;
      const by = 236 + 34 * a1 + 46 * fall + 55 * roll2 - 18 * sin2(PI2 * roll2);
      const rr = s.ball ? ease2((t - s.roll) / 0.74) : 0;
      lip2(g2, lx(), 386, 17);
      if (!p2) {
        gleam(lx() + 26, 366);
        if (a < 1.4) dash(lx() - 37, 390, -1);
      }
      if (p2 !== 1) hero();
      else dog2(target() + 12 * roll2, 354, s.quick ? 1 : -1, a > 0.72 ? 0.75 - 0.53 * roll2 : 0, s.quick ? 0 : 14 * sin2(fall * PI2), true);
      babyPose(ax, by, 125, angle, { walk: a1 < 1 || p2 === 2 && drift < 1, joy: roll2 === 1, reach: 0.84, tilt: 0.21 }, angle * (0.23 * a1 + 0.78 * sin2(PI2 * roll2)));
      if (p2 !== 1 && a1 === 1) {
        for (const d of [-1, 1]) for (let j = 0; j < 3; j++) oval6(g2, ax + d * (25 + 6 * j), 267 + 4 * sin2(t * 3 + 0.7 * j), 4, 10, "#f6d8be", 0.85);
        if (p2 === 2) {
          shadow2(g2, ax, 344, 49);
          dash(ax - 61 * angle, 207, angle);
        }
      }
      ball(g2, lerp2(porch() - 40, 116, rr), 413 + 23 * rr - 42 * sin2(PI2 * rr), -11 * rr);
    } else {
      const spot2 = s.far ? 706 : 515;
      const up = p2 >= 4 ? 1 : p2 === 3 ? q(0.15, 1.71) : 0;
      const inRoom = p2 >= 4 ? 1 : p2 === 3 ? q(1.88, 0.87) : 0;
      const returnX = p2 === 2 ? lerp2(604, spot2 + 59, q(0, 0.48)) : p2 === 3 ? spot2 + 59 : 602;
      const sx = lerp2(returnX, spot2, up) + (s.far ? 65 : -23) * inRoom;
      const sy = 414 - up * 165 - inRoom * 21;
      if (p2 === 0) {
        lip2(g2, lx(), 386, 17);
        gleam(lx() + 26, 366);
      }
      if (p2 >= 2) lip2(g2, spot2 + (s.far ? 65 : -23), 246 - (s.far ? 34 : 0), -0.2);
      if (inRoom > 0.64) {
        api2.kid(g2, 632, 230, 135, s.far ? -1 : 1, 0, "surprise");
        api2.mom(g2, s.far ? 487 : 797, 237, 177, s.far ? 1 : -1, "call");
      }
      if (s.wait) {
        dog2(x, y, -1, 0.26 + 0.4 * ease2((t - s.wait) / 0.31));
        for (const dx of [-49, -34]) oval6(g2, x + dx, y - 1, 12, 5, fur, 1.5);
      } else if (p2 === 3) dog2(x, y, -1, 0.12 + 0.82 * sin2(PI2 * up));
      else if (p2 === 5) {
        if (s.towel) cloth2(g2, x + 37 * f, y - 5);
        dog2(x, y, f, 0.75);
      } else if (p2 >= 4 || s.y < 385) hero();
      const look = s.wait || p2 === 3 || p2 < 2 && x < sx || inRoom > 0.5;
      babyPose(sx, sy, 122, look ? -1 : 1, { joy: s.smile > t || inRoom > 0.77, reach: s.wait ? 0.93 : 0.47, walk: s.waved || p2 === 2 && a < 0.5 || p2 === 3 && up < 1, tilt: s.waved ? 0.45 : 0 }, s.waved ? 0.23 : 0);
      if (s.wait) {
        const last = ease2((t - s.wait) / 0.84);
        const hx = lerp2(sx - 27, spot2 + 5, last), hy = lerp2(378, 299, last);
        const d = "M" + (sx - 21) + " 371Q" + (hx - 12) + " 351 " + hx + " " + hy;
        path4(g2, d, null, 9, ink6);
        path4(g2, d, null, 7, "#f3d6b7");
        oval6(g2, hx, hy, 8, 6, "#f3d6b7", 1, -0.3);
      }
      if (inRoom > 0.78) {
        pose2(g2, sx, sy);
        path4(g2, "M-50-53l8 8-7 3 12 5M12-41l12 7-8 4 9 8M-25-22l12 6-4 5M24-62l12 7M-12-51l4 7", null, 3.5, "#d35163");
        g2.restore();
      }
      if (p2 < 3 && s.y >= 385) hero();
      if (p2 === 5) {
        for (let j = 0; j < 3; j++) {
          const u = (t * 0.55 + j / 3) % 1;
          pose2(g2, 160 + 23 * u, 291 - 57 * u, 0.75 + 0.65 * u);
          path4(g2, "M-6-9H7L-4 4H8", null, 2.5, cream2);
          g2.restore();
        }
      }
    }
    if (!anim) {
      const found2 = close3(), next = aim();
      for (const c of cues3()) {
        const here = c.id === found2?.id;
        if (c.extra && !here && !(c.id === "towel" && s.find)) continue;
        if (drive() && !here && signal2 <= t && s.age < 5) continue;
        if (!here) {
          const r = 3 * sin2(t * 4);
          oval6(g2, c.x, c.y, 32 + r, 9 + r * 0.23, null);
          g2.strokeStyle = "#fffbdcdb";
          g2.lineWidth = 2.5;
          g2.stroke();
        }
        const tagY = here && c.id !== "wave" && !(n === 5 && p2 === 2) ? c.y - 143 : c.y + c.dy;
        if (here || signal2 > t || c.id === next?.id || s.n === 1 && c.id === "side" || s.n === 2 && c.id === "block" || s.n === 3 && c.id === "slide" || s.n === 5 && c.id === "ball") api2.marker(g2, c.x, tagY, c.name, here);
      }
      if (dest && !dest.id) oval6(g2, dest.x, dest.y, 13, 5, "#fffad4ac");
    }
    g2.restore();
  }
  return {
    get environment() {
      return s.n === 2 || s.n === 3 ? "room" : "gate";
    },
    get scene() {
      return s.n;
    },
    get title() {
      return titles[s.n - 1];
    },
    get cinema() {
      return film();
    },
    skip() {
      if (film()) advance();
    },
    help() {
      signal2 = s.t + 5;
    },
    get hint() {
      return hint();
    },
    get task() {
      return task();
    },
    get action() {
      return film() ? "略過" : s.wait ? "等等" : (close3() || aim())?.name || "汪！";
    },
    guide() {
      const at5 = aim();
      if (at5 && !s.wait) return { x: at5.x, y: at5.y, label: at5.name };
    },
    snapshot() {
      return { ...s, destination: dest ? { ...dest } : null };
    },
    act: act2,
    tap,
    tick,
    draw: draw3
  };
}

// v17/forest.js
var { PI: PI3, min: min2, max: max2, cos: cos3, sin: sin3, abs: abs2, hypot: hypot2 } = Math;
var ink7 = "#372b35";
var skin4 = "#f3c5a0";
var white = "#fff9df";
var clamp3 = (v, a = 0, b = 1) => min2(b, max2(a, v));
var ease3 = (v) => clamp3(v) ** 2 * (3 - 2 * clamp3(v));
function p(g2, d, c, w = 1.5, s = ink7) {
  const a = new Path2D(d);
  if (c) {
    g2.fillStyle = c;
    g2.fill(a);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = s;
    g2.stroke(a);
  }
}
function e(g2, x, y, a, b, c, w = 0, r = 0, s = ink7) {
  g2.beginPath();
  g2.ellipse(x, y, a, b, r, 0, PI3 * 2);
  if (c) {
    g2.fillStyle = c;
    g2.fill();
  }
  if (w) {
    g2.strokeStyle = s;
    g2.lineWidth = w;
    g2.stroke();
  }
}
function at(g2, x, y, h, draw3, dir2 = 1) {
  g2.save();
  g2.translate(x, y);
  g2.scale(h * dir2, h);
  draw3();
  g2.restore();
}
function line4(g2, x, y, u, v, w, c) {
  g2.beginPath();
  g2.moveTo(x, y);
  g2.lineTo(u, v);
  g2.lineWidth = w;
  g2.strokeStyle = c;
  g2.stroke();
}
function fade2(g2, y, b, a, c) {
  const f = g2.createLinearGradient(0, y, 0, b);
  f.addColorStop(0, a);
  f.addColorStop(1, c);
  return f;
}
function ground(g2, x, y, r = 36) {
  e(g2, x, y - 1, r, r * 0.2, "#35263c42");
}
function plant(g2, x, y, s, c, h) {
  at(g2, x, y, s, () => {
    p(g2, "M-29 0Q-25 -13 -16 -9Q-24 -22 -7 -16Q-9 -27 8 -25Q20 -24 16 -12Q31 -15 29 -6L34 -1Z", c, 0);
    p(g2, "M-17 -13Q-16 -19 -5 -14Q-8 -23 6 -23Q-3 -21 0 -11L-9 -12L-12 -8Z", h, 0);
    p(g2, "M-29 -2l-5 -7 12 6m26 2l6 -10 1 9 12 -6", null, 1.6, h);
  });
}
function trunk(g2, x, b, s, f) {
  at(g2, x, b, s, () => {
    p(g2, "M-77 6Q-16 -16 -25 -90L-32 -165Q-37 -216 -93 -251L-87 -262Q-56 -245 -36 -228L-47 -470L19 -470L10 -196Q41 -214 97 -289L117 -281Q50 -170 19 -153L24 -42Q25 -9 70 0L38 -2L58 12L17 2L-9 14L-6 3Z", f ? "#403d4c" : "#5c4653", 2, "#322d41");
    p(g2, "M-51 1Q-17 -15 -15 -66L-19 -186L-11 -148L-5 -245L-20 -380L-25 -213L-34 -222Q-15 -87 -32 -21Z", f ? "#65606b" : "#917168", 0);
    p(g2, "M20 -15Q2 -117 17 -180L12 -90M-10 -6L0 -43L-4 -86M-39 -2Q-20 -10 -24 -44M-8 -260L4 -218M-5 -186L-2 -139M29 -183L72 -234", null, 2.4, "#342e40");
    e(g2, -8, -103, 6, 11, "#332e3b", 1.4, 0.17, "#b48266");
    plant(g2, 30, -1, 0.8, "#245353", "#547969");
  });
}
function stump2(g2, x, y, scale2 = 1, broken = true, flip = 1) {
  at(g2, x, y, scale2, () => {
    ground(g2, 0, 1, 78);
    if (broken) p(g2, "M16 -85Q33 -80 54 -113L52 -127L60 -117L74 -122L65 -100L90 -107L86 -97Q75 -97 59 -82L33 -52Z", "#a56b4c", 2.1);
    p(g2, "M-69 3L-45 -14L-37 -91L37 -92L39 -26L64 1L39 -5L32 4L13 -1L-8 8L-4 0L-33 6Z", "#895944", 2);
    p(g2, "M-55 -3L-35 -23L-29 -87L-12 -76L-22 -24L-17 -17L-36 -7M6 -5L13 -84L19 -84L16 -21L24 -8Z", "#c38559", 0);
    p(g2, "M-38 1L-25 -17L-22 -41M-12 -11L-8 -34L-11 -48L-8 -74M24 -79L29 -23L43 -5M-1 -19L3 -51", null, 2, "#573d37");
    e(g2, 0, -89, 38, 14, "#ecc281", 2);
    for (let j = 1; j < 5; j++) e(g2, -3, -90, j * 7.3, j * 2.7, null, 1.2, 0, "#a36545");
    p(g2, "M7 -88L34 -84L20 -81M-35 -94L-19 -91", null, 1.4, "#764734");
    plant(g2, 41, 5, 0.72, "#2d5956", "#729363");
    if (broken) {
      e(g2, -34, -11, 4, 7, white);
      e(g2, -34, -16, 9, 5, "#c44c35", 1);
      e(g2, -36, -17, 1.8, 1.5, white);
    }
  }, flip);
}
function woodland(g2, stage, reverse, dusk) {
  let z = 251 + stage;
  const rand = () => (z = 1664525 * z + 1013904223 >>> 0) / 4294967296;
  const lane = stage === 1;
  g2.lineCap = g2.lineJoin = "round";
  g2.fillStyle = fade2(g2, 0, 285, dusk ? "#966c9c" : lane ? "#6eb7d5" : "#335575", dusk ? "#ffa760" : lane ? "#fffad7" : "#a8c99c");
  g2.fillRect(0, 0, 960, 540);
  if (lane || dusk) {
    if (dusk) e(g2, 530, 142, 51, 51, "#ffefae");
    for (let i = 0; i < 22; i++) {
      const x = rand() * 950, y = 70 + rand() * 95;
      e(g2, x, y, 20 + rand() * 86, 2 + rand() * 6, dusk ? "#ffcf937f" : "#fffde7aa");
    }
    for (let i = 0; i < 14; i++) {
      const x = i * 78 - 20, y = 138 + rand() * 80;
      g2.fillStyle = dusk ? "#77597a" : "#6995ab";
      g2.fillRect(x, y, 75, 137);
      p(g2, `M${x - 9} ${y}l48 -31 46 31z`, dusk ? "#645074" : "#6c6d89", 0);
      for (let j = 0; j < 2; j++) {
        g2.fillStyle = dusk ? "#edb982" : "#8eb8c4";
        g2.fillRect(x + j * 24 + 14, y + 8, 16, 30);
      }
    }
    for (const x of [118, 727]) {
      line4(g2, x, 42, x - 6, 274, 9, dusk ? "#624461" : "#697280");
      line4(g2, x - 34, 71, x + 31, 71, 5, "#41425b");
      for (const h of [63, 79]) p(g2, `M${x} ${h}q325 103 609 0`, null, 1.6, "#524b68");
    }
  } else {
    for (let i = 0; i < 50; i++) {
      const x = rand() * 960, w = 5 + 19 * rand(), y = 212 + rand() * 60;
      p(g2, `M${x} ${y}l${rand() * 105 - 52} -310h${w}L${x + w} ${y}Z`, ["#334e5f", "#507580", "#6b9284", "#47606f"][i % 4], 0);
    }
  }
  for (let i = 0; i < 44; i++) plant(g2, i * 23, 277 + rand() * 24, 2 + rand() * 2, lane ? "#427964" : dusk ? "#55435a" : "#28565a", lane ? "#91b458" : dusk ? "#cb8363" : "#427965");
  g2.fillStyle = fade2(g2, 258, 540, lane ? "#eee0bb" : dusk ? "#edaa79" : "#8eaa74", lane ? "#dca887" : dusk ? "#a46471" : "#345662");
  g2.fillRect(0, 267, 960, 273);
  if (lane) {
    p(g2, "M0 190L776 226L776 275L0 315Z", "#b4ba9a", 1.8, "#4c6061");
    for (let i = 0; i < 16; i++) {
      const x = i * 48;
      line4(g2, x, 193 + x * 0.046, x, 313 - x * 0.052, 1, "#868d80");
      for (let j = 0; j < 4; j++) line4(g2, x, 206 + x * 0.041 + j * (24 - i * 0.95), x + 47, 208 + x * 0.041 + j * (24 - i * 0.95), 1, "#878d80");
      plant(g2, x, 203 + x * 0.042, 1.8, "#3e7966", "#78a252");
    }
    p(g2, "M0 316L781 274L776 282L0 343Z", "#81908c", 1);
    at(g2, 141, 264, 1, () => {
      p(g2, "M-50 -65L52 -61L52 12L-50 16Z", "#774832");
      p(g2, "M-43 -57L44 -55L44 6L-43 10Z", "#ffebae");
      g2.fillStyle = "#7e2d37";
      g2.font = "bold 17px sans-serif";
      g2.fillText("小心野犬", -34, -31);
      for (let i = 0; i < 3; i++) line4(g2, -33, -21 + i * 9, 30 - i * 4, -21 + i * 9, 2, "#936751");
    });
    at(g2, 526, 268, 0.88, () => {
      g2.rotate(0.045);
      p(g2, "M-47 -19L-62 -48L-23 -37Q0 -53 21 -37L57 -46L44 -13Q49 24 4 25Q-46 22 -47 -19Z", "#fff2c8", 3.3, "#61594e");
      for (const [x, y] of [[-19, -9], [17, -9], [0, -28]]) {
        e(g2, x, y, 8, 6, white, 2);
        e(g2, x, y, 4, 5, "#514445");
      }
      e(g2, 0, 2, 6, 4, ink7);
      p(g2, "M-11 8Q-3 15 0 7Q5 15 11 8", null, 2.4);
      p(g2, "M67 -33L60 -17M82 -24L68 -10M88 -6L71 -2", null, 4, "#a64736");
    });
    trunk(g2, 884, 256, 0.89, false);
  } else {
    if (stage === 2) {
      p(g2, "M-50 306Q170 398 336 273Q484 212 747 294L985 330L980 391Q693 346 495 311Q355 310 234 388L-54 439Z", "#526e6c", 0);
      p(g2, "M-54 379Q140 300 312 375Q533 467 755 329L990 314L966 464Q660 423 505 480Q300 470 -12 422Z", fade2(g2, 345, 500, "#e0cb88", "#a68b65"), 0);
    } else {
      p(g2, "M-42 340Q181 304 371 316Q643 263 992 298L971 488Q626 435 267 492Q56 514 -42 439Z", fade2(g2, 265, 510, dusk ? "#f2b375" : stage === 5 ? "#bab580" : "#d7c188", dusk ? "#be7c6e" : "#86765e"), 0);
    }
    for (let i = 0; i < 34; i++) {
      const x = rand() * 960, y = 281 + rand() * 210;
      e(g2, x, y, 6 + rand() * 70, 2 + rand() * 8, i % 2 ? "#35465429" : "#fff1ad29", 0, -0.09);
    }
    const xs = stage === 2 ? [52, 216, 570, 764, 932] : stage === 3 ? [20, 265, 518, 753, 917] : reverse ? [48, 194, 597, 768, 953] : [5, 193, 345, 736, 940];
    for (const x of xs) if (!dusk || x < 420 || x > 630) trunk(g2, x, 263 + rand() * 22, 0.6 + rand() * 0.65, true);
    if (stage === 2) {
      for (let j = 0; j < 8; j++) plant(g2, 371 + j * 38, 360 - 7 * sin3(j * 0.5), 1.7, "#245752", "#639565");
      p(g2, "M186 242Q269 290 407 257Q364 282 317 280L353 313L297 281L229 276Z", "#694f4a");
    }
    if (stage === 3) {
      trunk(g2, 275, 347, 1.45, false);
      p(g2, "M510 343Q593 300 658 272Q780 226 961 289L962 410Q839 357 683 349Z", "#7f965f", 1.5, "#3e514b");
      p(g2, "M612 305Q748 264 886 290L935 306Q764 294 612 323Z", "#b2b879", 0);
      for (let j = 0; j < 6; j++) plant(g2, 590 + j * 57, 351 + 8 * sin3(j), 0.8, "#3f6b52", "#91a954");
    }
    if (!dusk) {
      for (let i = 0; i < 10; i++) {
        const x = rand() * 960;
        p(g2, `M${x} 0L${x + 66} 0L${x - 94} 346L${x - 214} 347Z`, "#fff8b20a", 0);
      }
    }
    if (stage === 4) at(g2, reverse ? 765 : 202, 290, 0.82, () => {
      p(g2, "M-98 -22L98 -32L98 2L-96 18Z", "#7c5049");
      p(g2, "M-72 -13L80 -19M-30 -6L67 -11", null, 2, "#ba8365");
      e(g2, -97, -2, 10, 20, "#ddb383", 1);
      plant(g2, -26, 14, 1, "#446650", "#85a45b");
    }, reverse ? -1 : 1);
    if (stage === 6) stump2(g2, 366, 307, 0.85);
  }
  for (let i = 0; i < 300; i++) {
    const x = rand() * 960, y = 310 + rand() * 224;
    e(g2, x, y, 1 + rand() * 5, 0.5 + rand() * 1.1, i % 3 ? "#513a4440" : "#fff0c078", 0, rand() - 0.5);
  }
  if (!lane) {
    for (let i = 0; i < 27; i++) {
      const x = i * 40, y = 526 + rand() * 30;
      plant(g2, x, y, 0.45 + rand() * 1.4, dusk ? "#543c58" : "#234e50", dusk ? "#a9595c" : "#578657");
    }
  }
  for (let i = 0; i < 68; i++) {
    const x = rand() * 975, y = rand() * (lane ? 52 : dusk ? 85 : 151);
    if ((lane || dusk) && x > 200 && x < 750) continue;
    e(g2, x, y, 36 + rand() * 73, 14 + rand() * 46, lane ? "#57905a" : dusk ? "#543e57" : "#204754");
    plant(g2, x, y + 8, 1.4, lane ? "#539053" : dusk ? "#70475d" : "#33675e", lane ? "#9fb855" : dusk ? "#ad665f" : "#57856c");
  }
  for (const [x, face2] of [[16, 1], [948, -1]]) at(g2, x, 555, 1, () => {
    p(g2, "M-52 11L-28 -610L52 -603Q-16 -169 80 -25L155 -4Z", dusk ? "#433348" : lane ? "#614750" : "#253447", 0);
    p(g2, "M33 -503L17 -297L20 -204L11 -218M20 -101L38 -69L55 -23", null, 4, lane ? "#9d7360" : "#494655");
    plant(g2, 43, -13, 2.4, lane ? "#486d54" : "#19394a", lane ? "#96b246" : "#4c7363");
  }, face2);
}
var names2 = ["風間", "正男", "妮妮", "阿呆"];
function friend(g2, id, x, y, h, t, dir2 = 1, walk = false, state = "") {
  const bo = id === 3, mas = id === 1, nene = id === 2, fear = state === "fear", wave = state === "wave", point3 = state === "point";
  const phase = t * (bo ? 7.9 : 10) + id * 1.34, step = walk ? sin3(phase) : 0;
  const top2 = ["#83b9df", "#88bf73", "#f28d94", "#f1cd66"][id], pants = ["#224577", "#538299", "#dc414b", "#407da0"][id], hair4 = ["#202c4b", "#464645", "#9b3827", "#382f34"][id];
  ground(g2, x, y, h * 0.31);
  at(g2, x, y, h / 100, () => {
    for (const s of [-1, 1]) {
      const a = s * 9 + step * s * 13, b = -4 - (walk ? max2(0, cos3(phase) * s) * 10 : 0);
      line4(g2, s * 9, -22, a, b, 8, ink7);
      line4(g2, s * 9, -22, a, b, 6, skin4);
      line4(g2, a, b - 4, a, b, 6, white);
      e(g2, a + 2, b, 7, 3.4, nene ? "#be3339" : "#303855", 1, -s * step * 0.4);
    }
    g2.translate(0, -abs2(step) * 2 + sin3(t * 2 + id) * 0.8);
    p(g2, nene ? "M-15 -32L15 -32L20 -16L-19 -16Z" : "M-16 -33L17 -33L18 -18L2 -17L1 -21L-1 -18L-17 -18Z", pants, 1.2);
    p(g2, "M-15 -56L15 -56L19 -29L-18 -29Z", top2, 1.2);
    if (!bo) p(g2, "M-8 -51L-2 -42L2 -46L7 -42L12 -53Z", white, 0.9);
    for (const s of [-1, 1]) {
      const a = s === 1 && wave ? 34 + 4 * sin3(phase) : s === 1 && point3 ? 39 : s * (18 + step * 8);
      const b = s === 1 && wave ? -67 + 3 * sin3(phase) : s === 1 && point3 ? -51 : fear ? -43 : -26;
      line4(g2, s * 12, -45, a, b, 7, ink7);
      line4(g2, s * 12, -45, a, b, 5, skin4);
      e(g2, a, b, 3.6, 4.1, skin4, 0.9);
      p(g2, s === 1 ? "M8 -48L16 -54L24 -44L14 -38" : "M-8 -48L-16 -54L-23 -41L-13 -39", top2, 1);
    }
    g2.translate(0, -49);
    g2.rotate(fear ? -0.16 : point3 ? 0.14 : 0.028 * sin3(t * 2.7 + id));
    if (bo) p(g2, "M-26 -9Q-29 -54 0 -54Q23 -55 24 -19L25 -2Q17 5 -16 6Q-25 6 -26 -9Z", skin4, 1.3);
    else e(g2, 0, -22, 30, 27, skin4, 1.3);
    e(g2, -27, -12, 5, 7, skin4, 1);
    if (mas) {
      p(g2, "M-29 -17Q-35 -51 1 -50Q25 -49 29 -27Q5 -40 -29 -17Z", hair4, 0.85);
      for (let j = 0; j < 8; j++) line4(g2, -19 + 5 * j, -34 - sin3(j * 0.46) * 8, -17 + 5 * j, -35 - sin3(j * 0.46) * 8, 1, "#9e9184");
    } else if (bo) p(g2, "M-26 -11L-28 -35Q-28 -55 -2 -56Q22 -56 24 -40L4 -45L9 -39L-9 -44L-14 -38L-22 -42Z", hair4, 1);
    else if (nene) {
      for (const s of [-1, 1]) {
        at(g2, s * 26, -32, 1, () => {
          g2.rotate(0.12 * sin3(phase * 0.58));
          p(g2, "M0 0Q9 -20 19 -3Q26 5 15 15L16 10L7 15L4 6Z", hair4, 1);
          e(g2, 2, 0, 4, 6, "#ffcf47", 0.9);
        }, s);
      }
      p(g2, "M-28 -14Q-38 -49 -6 -52Q24 -58 30 -26L10 -30L13 -34L-4 -29L-5 -35L-20 -29Z", hair4, 1.1);
    } else p(g2, "M-25 -13L-41 -44L-18 -43L-3 -60L20 -36L36 -47L29 -35L40 -42L28 -22L-13 -38Z", hair4, 1.3);
    for (const s of [-1, 1]) {
      const u = 5 + s * (bo ? 10 : 11), v = bo ? -17 : -16;
      p(g2, `M${u - 7} ${v - 8 + (mas ? s * -2 : 0)}q7 ${fear ? -11 : -6} 14 ${mas ? s * 3 : 0}`, null, 1.25);
      if ((t + 0.53 * id) % 3.7 < 0.115 || state === "relief") p(g2, `M${u - 5} ${v}q5 -6 10 0`, null, 1.5);
      else e(g2, u, v, bo ? 2.4 : mas ? 4 : 6, fear ? 8 : bo ? 3.4 : 5.8, "#211b23");
      if (nene) line4(g2, u + 3, v - 3, u + 6, v - 7, 1.2, ink7);
      if (fear && mas) p(g2, `M${u} -11q-4 11 1 10q4 -2 -1 -10`, "#a5e7f9", 0.5);
    }
    if (bo) p(g2, "M7 -18L11 -10L6 -9Q1 6 7 6Q12 6 8 -7L13 -8", "#e1f1e4", 0.8);
    if (fear || wave) e(g2, 10, -2, 5, 4 + sin3(t * 10), "#973245", 1);
    else p(g2, mas ? "M2 -3Q8 -7 13 -3" : bo ? "M13 -3h4" : "M6 -3Q12 2 16 -5", null, 1.2);
  }, dir2);
}
function shiro(g2, x, y, h, t, front, walk, marked = true) {
  ground(g2, x, y, h * 0.65);
  if (!front) {
    neighbour(g2, "dog", x, y, h, t, { walk, face: -1 });
    return;
  }
  at(g2, x, y, h / 100, () => {
    const fur2 = "#fff9ed", b = walk ? 5 * sin3(t * 14) : 0;
    at(g2, 26, -31, 1, () => {
      g2.rotate(0.6 * sin3(t * 12));
      p(g2, "M0 0Q37 -9 24 -23Q13 -31 13 -11L-4 -9Z", fur2, 1.9);
    });
    e(g2, 0, -23, 34, 21, fur2, 2);
    for (const j of [-1, 1]) e(g2, 19 * j, -10 + b * j, 8.5, 11, fur2, 1.8);
    g2.translate(0, -53 + sin3(t * 3.5) * 1.5 - abs2(b));
    p(g2, "M-42 -11Q-44 -43 -1 -43Q39 -47 44 -9Q57 29 0 27Q-61 29 -42 -11Z", fur2, 2);
    for (const j of [-1, 1]) at(g2, 0, 0, 1, () => {
      p(g2, "M36 -23Q64 -36 67 -4Q63 15 47 8L40 -3", fur2, 1.9);
      p(g2, "M11 -9Q16 -19 23 -9", null, 2);
      if (t % 2.15 < 0.13) line4(g2, 12, -3, 21, -3, 2, ink7);
      else e(g2, 17, -3, 2.7, 4.4, ink7);
    }, j);
    e(g2, 0, 8, 7, 4.5, ink7);
    p(g2, "M-7 15Q0 23 6 14", null, 1.7);
    if (marked) {
      p(g2, "M-12 -24Q-4 -35 11 -26Q4 -15 -11 -23L-13 -26", "#fcf8d7", 2.1);
      e(g2, 0, -25, 4, 5, ink7);
    }
  });
}
function elder(g2, x, y, h, t, moving, scare) {
  ground(g2, x, y, h * 0.24);
  at(g2, x, y, h / 180, () => {
    const a = moving ? sin3(t * 10) : 0;
    for (const f of [-1, 1]) {
      let b = f * 27 * a, v = -4 - max2(0, a * f) * 12;
      line4(g2, f * 10, -69, 6 + b, -36, 13, ink7);
      line4(g2, f * 10, -69, 6 + b, -36, 10, skin4);
      line4(g2, 6 + b, -36, b - 3, v, 11, ink7);
      line4(g2, 6 + b, -36, b - 3, v, 8, skin4);
      e(g2, b, v, 10, 5, white, 1.4);
      line4(g2, f * 19, -101, f * 36 + b * 0.42, -78, 10, ink7);
      line4(g2, f * 19, -101, f * 36 + b * 0.42, -78, 7, skin4);
      line4(g2, f * 36 + b * 0.42, -78, f * 43 + b * 0.45, -103 + b * 0.45, 10, ink7);
      line4(g2, f * 36 + b * 0.42, -78, f * 43 + b * 0.45, -103 + b * 0.45, 7, skin4);
    }
    g2.translate(0, -3 * abs2(a));
    p(g2, "M-21 -81L23 -81L24 -55L1 -59L-21 -55Z", "#29416a");
    p(g2, "M-21 -73L-30 -110L-17 -121L14 -122L28 -112L22 -73Z", "#faf8e8");
    p(g2, "M-24 -94L24 -94L24 -88L-24 -88Z", "#da684b", 0);
    at(g2, 0, -111, 1, () => {
      g2.rotate(0.1 * a);
      p(g2, "M-21 -10Q-25 1 7 2L24 -11L26 -4L15 5L17 28L7 29L4 8Q-19 9 -25 -3Z", "#fff5cd", 1.4);
      p(g2, "M7 23L16 22", null, 2.3, "#5999b6");
    });
    g2.translate(0, moving ? 0 : 2.2 * sin3(t * 4));
    e(g2, 0, -145, 31, 31, white, 2);
    p(g2, "M-23 -136Q-31 -179 1 -179Q30 -181 23 -133L17 -127L14 -111L-13 -111L-18 -127Z", scare ? "#ece9d5" : "#deb18f", 1.7);
    for (const s of [-1, 1]) {
      e(g2, s * 11, -145, 8, scare ? 10 : 6, "#322937", 1, s * 0.28);
      if (!scare) e(g2, s * 11, -145, 2, 2, white);
      p(g2, `M${s * 4} -156l${s * 12} -2`, null, 3, white);
    }
    p(g2, "M-4 -132L0 -140L5 -132Z", ink7);
    p(g2, "M-12 -128L12 -128L11 -117L-12 -117Z", white, 1.5);
    p(g2, "M-12 -123H11M-6 -127V-118M0 -127V-118M5 -127V-118", null, 1);
  });
}
function apparition(g2, age, kind) {
  const alpha = min2(ease3(age * 7), ease3((1.65 - age) * 3));
  g2.save();
  g2.globalAlpha = alpha;
  g2.fillStyle = kind === "bill" ? "#443341ae" : "#19263ce8";
  g2.fillRect(0, 0, 960, 540);
  if (kind === "bill") {
    at(g2, 468, 255, 1, () => {
      g2.rotate(-0.06);
      p(g2, "M-157 -134H157V133H-157Z", "#fff3d7", 3);
      g2.fillStyle = ink7;
      g2.textAlign = "center";
      g2.font = "bold 20px sans-serif";
      g2.fillText("松坂老師本月帳單", 0, -75);
      g2.font = "bold 50px sans-serif";
      g2.fillStyle = "#b74444";
      g2.fillText("¥78,000", 0, -9);
      for (let j = 0; j < 4; j++) line4(g2, -110, 20 + 19 * j, 110, 20 + 19 * j, 1.6, "#ac957f");
    });
  } else {
    for (let j = 0; j < 45; j++) {
      const a = j * PI3 * 2 / 45, r = 128 + j * 76 % 117;
      line4(g2, 480 + cos3(a) * r, 245 + sin3(a) * r, 480 + cos3(a) * 650, 245 + sin3(a) * 650, j % 2 ? 2 : 5, "#84a3b5");
    }
    if (kind === "skull") elder(g2, 480, 985, 950, age, false, true);
    else at(g2, 480, 230, 1 + ease3(age) * 0.2, () => {
      p(g2, "M-90 125L-64 36L-151 -130L-52 -68L51 -68L132 -135L80 44L104 129Z", "#142135", 3, "#78a5af");
      for (const [x, y] of [[0, -34], [-38, 12], [38, 12]]) {
        e(g2, x, y, 19, 10, "#ffdf79");
        e(g2, x + 1, y, 5, 10, "#962133");
      }
    });
  }
  g2.restore();
}
function duskMom(g2, t, shout) {
  ground(g2, 755, 335, 55);
  g2.save();
  g2.beginPath();
  g2.rect(685, 98, 139, 72);
  g2.rect(690, 225, 126, 115);
  g2.clip();
  drawMom(g2, 758, 334, 219, t, { look: -1, emotion: "scold", speaking: shout ? 1 : 0 });
  g2.restore();
  at(g2, 755, 166, 1, () => {
    p(g2, "M-5 -1L-7 5L2 9L5 0Z", "#dfcdb1", 1);
    e(g2, -2, -7, 3.8, shout ? 4 + 2 * sin3(16 * t) : 1, "#9e3945", 0.7);
    p(g2, "M-15 37L17 36L22 68L-21 68Z", "#d5f1b2", 1);
    p(g2, "M-7 0L1 7L11 -1L24 3L20 18L17 46L-18 44L-18 17L-25 4Z", "#025d2d", 1);
    for (const d of [-1, 1]) at(g2, 0, 0, 1, () => {
      p(g2, "M22 5L42 21L22 41L15 41L12 37L19 34L31 21L16 15Z", skin4, 1);
      p(g2, "M16 -1L30 8L22 20L12 14", "#145539", 1);
      p(g2, "M15 35L20 36M14 38L19 39", null, 0.9);
    }, d);
  });
}
function trailMark(g2, x, y, boot, face2 = 1) {
  at(g2, x, y, 1, () => {
    if (boot) {
      p(g2, "M-8 -9Q14 -12 17 1Q12 12 -8 10ZM-14 -8L-14 9Q-24 8 -24 0Q-24 -7 -14 -8Z", "#6d483e", 1);
      p(g2, "M-4 -7v14M2 -6V6M9 -4V4", null, 1.5, "#cb9769");
    } else {
      p(g2, "M-9 -6Q-5 -14 4 0Q-5 16 -9 7Z", "#68443a", 1);
      for (const k of [-1, 0, 1]) e(g2, 12 - abs2(k) * 4, k * 8, 4, 3.3, "#6e4e3b");
    }
  }, face2);
}
var titles2 = ["路邊的傳聞", "林中岔路", "白影跑過來了", "樹樁的兩邊", "白影停下來了", "回家的路更可怕"];
var topics = [
  "三眼狗？可是這個印有鞋跟！去林口看清楚吧。",
  "看到三眼狗就會倒霉……你要陪我走啊！",
  "就算是三眼狗，我也記得回家的路！",
  "三眼狗……剛才那邊的樹杈搖了兩次。"
];
var altTopics = [
  "我只聽人說，還沒有親眼見過。",
  "可怕的事？光是想像，我已經不想回家了。",
  "膽小鬼全站到我後面去！",
  "一、二、三……眼睛好多。"
];
var fxMood = ["calm", "mystery", "mystery", "quiet", "mystery", "warm"];
function create2(api2, save2) {
  const s = { n: 1, x: 237, y: 372, d: 1, u: 0, heard: 0, mode: "", timer: 0, step: 0, progress: 0, lead: 0, look: 0, discoveries: {}, ...save2 };
  if (s.mode === "skull") {
    s.mode = "encounter";
    s.timer = 0;
    s.close = false;
  }
  let destination = null, walk = false, foot2 = 0, time2 = 0, back2 = null, bgKey = "", finished = false, focus2 = null;
  let turnDelay = s.n === 4 && s.step === 1 ? 0.29 : 0, blinkAt = -9;
  function mark2(id) {
    const k = s.n + ":" + id;
    if (s.discoveries[k]) return;
    s.discoveries = { ...s.discoveries, [k]: true };
    api2.progress?.();
  }
  const say2 = (who, msg, seconds = 3.3) => api2.say(msg, seconds, who);
  const reverse = () => s.n === 4 && s.step === 1;
  const atHome = () => s.n === 6 && s.step >= 2;
  function music3() {
    const mood2 = s.detour || atHome() && s.step >= 3 ? "quiet" : s.n === 5 && s.step >= 2 ? "calm" : s.n === 3 && s.mode === "encounter" && s.timer >= 1.86 && s.timer < 3.16 ? "daily" : s.n === 3 && (s.step > 0 || s.mode === "encounter") ? "quiet" : fxMood[s.n - 1];
    api2.music(mood2);
  }
  music3();
  function place(step, x, y, d = 1) {
    s.step = step;
    s.x = x;
    s.y = y;
    s.d = d;
    s.u = 0;
    walk = false;
    destination = null;
    focus2 = null;
  }
  function next(n, x = 123, y = 366) {
    s.n = n;
    place(0, x, y);
    music3();
    mark2("enter");
    if (n === 2) s.ally = s.ally ?? s.talk ?? 0;
    if (n === 2) say2(names2[s.ally] || "小新", s.lead ? "我先看樹後！右邊有個白影……" : "陽光下有鞋印！你也可以先到樹根看白影。");
    if (n === 3) say2(s.look === 3 ? "風間" : "正男", s.look === 3 ? "一跳一步，穿着鞋……你覺得牠在跑步嗎？" : s.path === "bright" ? "這些鞋印……怎麼愈來愈大？" : "那個白影向我們跑過來了！");
    if (n === 4) say2("阿呆", "妮妮和正男不見了。看，那邊……有年輪。");
    if (n === 5) say2("妮妮", "一、二、三、四、五。咦，怎麼還有第六個？");
    if (n === 6) say2(s.early ? "小新" : "風間", s.early ? "看吧，甚麼可怕的事也沒有！咦，天黑了？" : "糟了，天快黑了！媽媽還在家等我們。");
  }
  function show(mode, sound) {
    s.mode = mode;
    s.timer = 0;
    walk = false;
    destination = null;
    focus2 = null;
    api2.fx(sound);
  }
  function endShot() {
    const mode = s.mode;
    s.mode = "";
    s.timer = 0;
    if (mode === "bill") say2("小新", "松坂老師最怕帳單！你們剛才說……三眼狗？");
    if (mode === "rumour") say2("風間", topics[0]);
    if (mode === "encounter") {
      s.step = s.view === "wave" ? 2 : 1;
      s.u = 0;
      music3();
      mark2("reveal");
      if (s.view === "wave") {
        s.asked = true;
        say2("伯伯", "我在跑步呀！你兩個朋友往右邊的倒木跑了。", 4);
      } else {
        say2("小新", s.view === "tree" ? "原來是跑步的伯伯！剛才看到甚麼鞋？" : "啊，是伯伯！妮妮和正男跑去哪了？");
        lookAround(s.view);
      }
    }
    if (mode === "nose") {
      s.step = 3;
      s.u = 0;
      music3();
      mark2("ink");
      say2("小新", "想起來了！那隻眼是我畫上去的。", 4);
    }
    if (mode === "home" && !finished) {
      finished = true;
      api2.finish("最可怕的事", s.together ? "正男陪你一起走到門口。三眼狗不可怕，回家太晚才可怕！" : "三眼狗是小白。等在門前、雙手叉腰的媽媽，才是最可怕的！");
    }
  }
  const sights = {
    bright: ["點一下往右走的鞋印", "鞋尖朝右的是右上方那一排。想先看另一邊，點「退後看」。", "查看"],
    dark: ["樹幹之間，甚麼東西在移動？", "往右找一找。白衣服會隨着腳步上下移動。", "仔細看"],
    hill: ["從斜坡上找跑走的兩人", "正男和妮妮藏在右方樹叢。留意紅色的辮子。", "指方向"],
    tree: ["找出草叢底下的跑鞋", "向下看。不是四隻腳，還穿了鞋。", "撥開草"],
    meet: ["正男一組　找出朋友發出的信號", "觀察斷樹後面的動靜。阿呆指着樹杈，風間會舉手，倒木上有跳動的葉子。", "回應"],
    sniff: ["小白哪隻眼一直沒有眨？", "移到額頭上的黑色圖案，點一下看看。", "摸一摸"],
    return: ["想一想，我們從哪條路來？", "鞋底一長一短，白影在樹根後面。看看沿途留下來的線索。", "帶路"]
  };
  function lookAround(kind) {
    s.lens = kind;
    s.ax = kind === "sniff" ? 490 : 255;
    s.ay = kind === "sniff" ? 307 : 285;
    s.u = 0;
    s.extra = "";
    mark2("lens-" + kind);
    destination = null;
    walk = false;
    focus2 = null;
    if (kind === "hill" || kind === "tree") api2.fx("rustle");
  }
  function objects3() {
    const key2 = s.lens, amp = sin3(s.u * 2.5);
    const all = {
      bright: [[221, 238, "這是肉墊！我的鞋底可沒有小圓點。"], [455, 338, "這隻鞋尖向左，是剛才我們來時留下的。"], [682, 224, ""]],
      dark: [[212, 243, "樹枝上掛了一條白毛巾，原來是風吹的。"], [462, 339, "白菇……一點都不會動。"], [717 + 29 * amp, 222, ""]],
      tree: [[440, 166, "我看到一排牙齒……低一點，再低一點。"], [482, 366, ""], [759, 289, "這裏只有一堆枯枝。"]],
      hill: [[312, 274, "這是那個伯伯。他身後還有誰？"], [492, 329, "草叢還在晃，兩個人往右跑了！"], [702, 224, ""]],
      meet: [[239, 253, s.signal === 0 ? "" : "這是阿呆，看看樹後面還有甚麼動靜。"], [480, 189, s.signal === 1 ? "" : "風間看見我們了。再找找剛才約定的信號。"], [719, 314, s.signal === 2 ? "" : "倒木這邊沒有聲音。"]],
      sniff: [[399, 282, "這隻會眨。小白，別動！"], [566, 282, "這隻也會眨。小白，你覺得癢嗎？"], [480, 172, ""]],
      return: [[227, 278, ""], [479, 320, "這些小腳印……原來是我們自己留下的！"], [724, 261, ""]]
    };
    return all[key2];
  }
  function inspect() {
    const targets2 = objects3(), key2 = s.lens;
    if ((key2 === "bright" || key2 === "dark") && s.ax >= 765 && s.ay < 144) {
      s.lens = "";
      s.u = 0;
      s.extra = "";
      api2.fx("leaf");
      say2("小新", s.look ? "去空地會合吧。" : "換另一邊看看吧。", 1.5);
      return;
    }
    let found = -1, dist2 = key2 === "sniff" ? 73 : 106;
    targets2.forEach(([x, y], i) => {
      const d = hypot2(x - s.ax, y - s.ay);
      if (d < dist2) {
        dist2 = d;
        found = i;
      }
    });
    if (found === -1) {
      api2.fx("leaf");
      say2("小新", key2 === "sniff" ? "小白，你的毛還是很軟。" : "這裏看不清，再往旁邊看看。", 1.8);
      return;
    }
    const msg = targets2[found][2];
    mark2("look-" + key2 + found);
    if (msg) {
      s.extra = String(found);
      blinkAt = time2;
      api2.fx(key2 === "sniff" ? "bark" : "grass");
      say2(key2 === "meet" ? "正男" : "小新", msg, 2.6);
      return;
    }
    s.lens = "";
    s.u = 0;
    destination = null;
    focus2 = null;
    if (key2 === "sniff") return show("nose", "pencil");
    if (key2 === "bright" || key2 === "dark") return route2(key2);
    if (key2 === "meet") {
      place(2, 236, 357, 1);
      api2.fx(s.signal === 2 ? "wood" : "whistle");
      say2("妮妮", "他們看見我們了！就在那根斷枝的另一邊。");
      return;
    }
    if (key2 === "return") {
      s.routeBack = found === 0 ? "dark" : "bright";
      s.newWay = s.routeBack !== s.path;
      if (s.newWay) {
        place(1, 165, 300);
        say2("阿呆", "另一條路繞到倒木旁，從那裏也可以回去。");
      } else {
        place(1, 551, 339);
        say2("正男", "我認得！前面就是我們來時的林口。");
      }
      return;
    }
    s.step = key2 === "hill" ? 2 : 1;
    s.u = 0;
    music3();
    say2("小新", key2 === "hill" ? "伯伯在跑步！妮妮和正男往右邊跑了！" : "左腳，右腳……原來是跑步的伯伯！");
  }
  function skill(g2, key2, t) {
    const objs = objects3();
    const [x, y] = [s.ax, s.ay];
    g2.drawImage(back2, 0, 0);
    g2.fillStyle = "#15273b68";
    g2.fillRect(0, 0, 960, 540);
    if (key2 === "sniff") {
      shiro(g2, 480, 549, 493, t, true, false);
      if (s.extra) e(g2, s.extra === "0" ? 344 : 615, 333, 29, 13, "#e6977a85");
    }
    if (key2 === "bright") {
      p(g2, "M70 148Q211 106 410 196Q595 70 911 144L872 404Q662 340 530 424Q310 384 71 417Z", fade2(g2, 104, 409, "#ffdb95", "#c99f66"), 2, "#876e52");
      objs.forEach(([a, b], i) => {
        at(g2, a, b, 2.2, () => trailMark(g2, 0, 0, i > 0, i === 1 ? -1 : 1));
        for (let j = 1; j <= 4; j++) trailMark(g2, a - 35 * j, b + 21 * j + 10 * (j % 2), i > 0, i === 1 ? -1 : 1);
      });
      friend(g2, 0, 161, 401, 131, t, 1, false, "point");
      if (s.extra === "0") {
        at(g2, 234, 379, 1.2, () => {
          g2.rotate(-0.3);
          p(g2, "M-30 -12Q-4 -28 29 -14Q55 1 29 17L-24 14Q-40 -2 -30 -12Z", "#3f536f", 2);
          p(g2, "M-16 -9V10M-5 -10V11M6 -10V10M17 -10V12", null, 3, "#f9eab9");
        });
      }
    }
    if (key2 === "dark") {
      for (const a of [123, 340, 568, 825]) trunk(g2, a, 382, 1.26, true);
      at(g2, 218, 233, 1, () => {
        g2.rotate(0.13 * sin3(t * 4));
        p(g2, "M-33 -30L28 -32L26 44L-26 36Z", white, 2);
        p(g2, "M-22 22L24 26", null, 3, "#93b8b6");
      });
      line4(g2, 124, 199, 333, 205, 5, "#59464a");
      e(g2, 462, 354, 10, 20, white, 2);
      e(g2, 462, 335, 29, 14, white, 2);
      elder(g2, objs[2][0], 288 + sin3(t * 6.6) * 10, 114, t, true, false);
      plant(g2, 692, 297, 2.67, "#2c5252", "#689357");
      if (s.heard & 2 || s.discoveries["2:look-dark0"] && s.discoveries["2:look-dark1"]) friend(g2, 1, 572, 365 + sin3(t * 6.6) * 8, 126, t, 1, true, "point");
    }
    if (key2 === "tree") {
      elder(g2, 445, 394, 291, t, true, false);
      for (const [a, b] of [[208, 392], [339, 396], [687, 396], [818, 410]]) plant(g2, a, b, 5.9, "#265756", "#579258");
      plant(g2, 475, 289, 4.1, "#3e675c", "#689963");
      p(g2, "M714 313l49 -33 26 10 -12 -18 27 -32", null, 9, "#bc976b");
      for (const a of [-1, 1]) trailMark(g2, 489 + a * 42, 377, true);
    }
    if (key2 === "hill") {
      elder(g2, 310, 320, 142, t, true, false);
      for (let j = 0; j < 5; j++) plant(g2, 410 + j * 48 + sin3(t * 5 + j) * 4, 360, 2.2, "#426958", "#829d57");
      const k = 15 * sin3(t * 2);
      friend(g2, 1, 728 + k, 256, 90, t, 1, true, "fear");
      friend(g2, 2, 663 + k, 258, 91, t, 1, true, "fear");
      plant(g2, 688, 278, 2.6, "#274e50", "#54796b");
      if (s.ally === 2 || s.heard & 4) e(g2, 718, 200, 61, 57, null, 2.2, 0, "#ffe3a8");
    }
    if (key2 === "meet") {
      friend(g2, 3, 239, 312, 134, t, 1, false, s.signal === 0 ? "point" : "");
      friend(g2, 0, 480, 260, 126, t, s.signal === 0 ? -1 : 1, false, s.signal === 1 ? "wave" : s.extra === "1" ? "point" : "");
      stump2(g2, 350, 330, 1.35, true, -1);
      p(g2, "M585 314L854 277L862 340L603 366Z", "#825447", 2);
      e(g2, 850, 308, 15, 32, "#cea36d", 2);
      for (let i = 0; i < 5; i++) e(g2, 653 + 27 * i, 301 - i * 3 - (s.signal === 2 ? 20 * abs2(sin3(t * 6)) : 0), 14, 5, "#dfab45", 1, 0.6 * i);
      if (s.pool) {
        e(g2, 279, 375, 124, 32, "#76ada9", 2);
        at(g2, 305, 354, 0.77, () => {
          g2.scale(-1, -0.4);
          stump2(g2, 0, 0, 1, true);
        });
        for (let j = 0; j < 4; j++) line4(g2, 246 + j * 28, 381 + 8 * sin3(j + t), 265 + j * 28, 381 + 8 * sin3(j + t), 2, "#ffefa8");
      }
    }
    if (key2 === "return") {
      trunk(g2, 183, 304, 1, true);
      p(g2, "M113 292L222 276L313 298L228 290L263 331L208 288Z", "#75534d", 2);
      for (let i = 0; i < 6; i++) trailMark(g2, 381 + i * 30, 301 + 16 * (i % 2), true, -1);
      for (let i = 0; i < 5; i++) trailMark(g2, 659 + i * 34, 242 + 32 * (i % 2), true);
      if (s.together) friend(g2, 1, 481, 419, 110, t, s.path === "dark" ? -1 : 1, false, "point");
    }
    const note = { bright: ["肉墊", "鞋尖向左"], dark: ["毛巾", "白菇"], meet: ["阿呆", "風間", "倒木"], hill: ["跑手", "草叢"], tree: ["笑容", "", "枯枝"], sniff: ["會眨", "會眨"], return: ["", "我們的腳印"] };
    for (const [i, [px, py, msg]] of objs.entries()) {
      if (msg && s.discoveries[s.n + ":look-" + key2 + i] && time2 - blinkAt < 4.5) api2.marker(g2, px, py - 63, note[key2][i]);
    }
    const fork = key2 === "bright" || key2 === "dark";
    if (fork) api2.marker(g2, 833, 108, "退後看");
    if (fork && s.u < 1.5 && !s.extra) {
      const a = ease3(s.u / 0.82);
      at(g2, 170 + 542 * a, 412 + 174 * ease3((s.u - 1) / 0.5), 0.85, () => {
        p(g2, "M-45 72L-56 2Q-56 -8 -39 -3L-35 9L-22 -72Q-9 -85 -4 -70L-7 -22Q8 -29 12 -15Q28 -22 30 -3Q48 1 40 22L28 70L27 160L-44 160Z", skin4, 3);
        p(g2, "M-7 -22L-7 4M12 -15L10 6M30 -3L27 11", null, 2);
      });
    }
    const r = key2 === "sniff" ? 29 : 38;
    e(g2, x, y, r + 1, r + 1, null, 5, 0, "#3b30419c");
    e(g2, x, y, r, r, null, 2.6, 0, "#fff6ca");
    for (const a of [-1, 1]) {
      line4(g2, x + a * (r - 5), y, x + a * (r + 7), y, 3, white);
      line4(g2, x, y + a * (r - 5), x, y + a * (r + 7), 3, white);
    }
    if (key2 !== "sniff" && y < 355 && !(fork && x >= 765 && y < 144)) api2.marker(g2, x, y + 58, sights[key2][2], true);
    if (s.u < 4) api2.marker(g2, 478, 106, "直接點一下，或移動圓圈再查看");
  }
  function task() {
    if (s.detour) return s.n === 2 ? "林中小徑　跟同伴找出白影的來處" : "夕陽小徑　正男還記得這裏嗎？";
    if (s.lens) return sights[s.lens][0];
    switch (s.n) {
      case 1:
        return s.heard ? "到右邊林口，選擇誰帶路" : "點朋友問問，三眼狗來過嗎？";
      case 2:
        return s.look ? "可去右邊空地，或再看另一條路" : s.lead ? "看樹根後的白影，或查鞋印" : "查地上的鞋印，或看樹根後";
      case 3:
        return s.mode === "encounter" ? "白影愈來愈近了！" : !s.step ? "躲樹後、上斜坡，或揮手打招呼" : s.step === 1 ? "問伯伯，或看看草叢" : "循晃動的草叢去找朋友";
      case 4:
        return !s.step ? "小新一組　找阿呆所指的斷樹" : s.step === 1 ? "正男一組　認出剛才那棵斷樹" : "兩組人看見了，互相打個招呼";
      case 5:
        return !s.step ? "看白影的正面、繞到側面，或叫牠" : s.step === 1 ? "換個角度，或叫牠走近一點" : s.step === 2 ? "伸手看看額頭上的第三隻眼" : "找到小白了，帶牠去右邊的林口";
      case 6:
        return !s.step ? "循斷樹折返，選擇和誰回家" : s.step === 1 ? "傍晚了，從右邊的林口離開" : s.step === 2 ? "看一看門前那道長長的影子" : "大家都停下來了，向媽媽打招呼";
    }
  }
  function hint() {
    if (s.detour) return s.n === 2 ? "沿水邊往右走可以到空地。想回到剛才的地方，向左走。" : "沿水邊往右走可以回到林口。向左走可以折返。";
    if (s.lens) return sights[s.lens][1];
    switch (s.n) {
      case 1:
        return s.heard ? "沿籬笆往右走。想先看看告示也可以。" : "風間的頭髮尖尖，正男穿綠衣。走到其中一人身旁交談。";
      case 2:
        return s.look ? "右方兩條小徑通往同一片空地。你也可以回頭查另一條路。" : "左上方深色樹根旁能看見白影。下方陽光照到的是一排鞋印。";
      case 3:
        return !s.step ? "左邊看腳步，右邊看朋友。想保持距離，點中間打招呼。" : s.step === 1 ? "走到草坡下，看看草往哪一邊晃動。也可以問伯伯。" : "兩個孩子走到最右邊的草叢裏去了。";
      case 4:
        return !s.step ? "阿呆指着帶叉的斷枝，根部還有紅菇。" : s.step === 1 ? "你現在是正男。倒木換了方向，紅菇仍然在有分叉的樹旁。" : "小新和正男隔着樹幹。走到朋友身旁或揮手吧。";
      case 5:
        return s.step < 2 ? "走近白影看牠眨眼，從旁邊看尾巴。想起牠的名字，便回左邊叫牠。" : s.step === 2 ? "到小白面前，看看那隻不眨的眼睛。" : "走到右方明亮的林口。";
      case 6:
        return !s.step ? "到斷樹旁看路，或往前走到正男身邊。" : s.step === 1 ? "走向右方。想看小白有沒有跟上，回頭找牠。" : "長影一直伸到街道中央。順着影子看看家門。";
    }
  }
  function route2(sign2) {
    mark2("path-" + sign2);
    s.look |= sign2 === "bright" ? 1 : 2;
    if (!s.path) s.path = sign2;
    s.last = sign2;
    s.u = 0;
    s.trackAge = 0;
    api2.fx(sign2 === "bright" ? "stepL" : "rustle");
    if (s.look === 3) say2("風間", "白影移動的方向和鞋印一樣。真的有狗穿鞋嗎？");
    else if (sign2 === "bright") say2("阿呆", "一長一短……是鞋底。狗也穿鞋？");
    else say2("正男", "白影忽高忽低，在樹幹之間跑！");
  }
  function groupChoice(real) {
    if (!real) {
      s.wrong = true;
      api2.fx("wood");
      say2("妮妮", "這裏沒有分叉，樹根也沒有紅菇。換一棵看看。");
      return;
    }
    if (!s.step) {
      s.rings = true;
      api2.fx("leaf");
      api2.choose("怎樣讓另一邊認出你們？", [["阿呆指方向", "指向樹杈，從開口看來人"], ["風間高舉雙手", "從樹冠下方找人影"], ["我來敲倒木", "看倒木哪一邊的葉子跳起來"]], (i) => {
        s.signal = i;
        turnDelay = 0.29;
        mark2("signal");
        place(1, 808, 388, -1);
        say2("正男", ["阿呆指向那棵歪歪的斷樹！", "有一雙手舉得好高！", "倒木的另一頭傳來敲擊聲。"][i], 4);
      });
    } else {
      lookAround("meet");
    }
  }
  function seeDog(side) {
    s.angle = side;
    s.u = 0;
    s.inspected = (s.inspected || 0) | (side ? 2 : 1);
    s.step = 1;
    mark2("dog-" + side);
    api2.fx(side ? "leaf" : "snap");
    if (s.inspected === 3) say2("小新", "尾巴會搖，兩隻眼會眨。只有額頭那一隻一直不動。");
    else say2(side ? "阿呆" : "正男", side ? "白白的尾巴……牠好像很高興。" : "有三隻眼！等一下，為甚麼只有兩隻會眨？");
  }
  function callDog() {
    s.early = !s.inspected;
    s.step = 2;
    s.u = 0;
    s.d = s.x < 456 ? 1 : -1;
    api2.fx("bark");
    music3();
    say2("小新", s.early ? "小白！你又跟着我出來玩？" : "小白，過來。讓我看看你的額頭。");
  }
  function goBack(together) {
    s.together = together;
    s.u = 0;
    s.step = 1;
    api2.fx("birds");
    lookAround("return");
    say2(together ? "正男" : "妮妮", together ? "慢一點。只要一起走，就沒甚麼好怕。" : "看！前面就是我們進來的地方。");
  }
  function companions() {
    const a = ease3((s.u - 0.3) / 1.45);
    const b = s.heard ? ease3((s.follow || 0) / 1.18) : 0;
    const z = s.heard ? 1 : a;
    return [[390 + 212 * b, 352 - 19 * b], [498 - 361 * z, 394 - 42 * z], [638 + 112 * b, 334 - 20 * b], [735 - 260 * b, 401]];
  }
  function enterForest() {
    const options = [["跟風間查鞋印", "他會指向亮路的泥地"], ["我先看樹後", "自己帶路，去暗路找白影"]];
    api2.choose("三眼狗留下了甚麼？", options, (i) => {
      s.lead = i === 1;
      s.ally = i === 1 ? -1 : 0;
      next(2, i ? 250 : 176, i ? 312 : 365);
    });
  }
  function talk(i, x) {
    const had = s.heard & 1 << i;
    if (had) return enterForest();
    if (!s.heard) s.follow = 0;
    mark2("hear" + i);
    s.heard |= 1 << i;
    s.talk = i;
    s.d = s.x < x ? 1 : -1;
    api2.fx(i === 3 ? "rustle" : "leaf");
    say2(names2[i], had ? altTopics[i] : topics[i]);
  }
  function meetRunner(view3, close3) {
    s.view = view3;
    s.fled = view3 === "hill";
    s.d = 1;
    s.close = close3 && view3 !== "wave" && !api2.gentle?.();
    mark2("encounter");
    show("encounter", "rustle");
    music3();
  }
  function peek(id) {
    const tree2 = id === "tree";
    if (api2.gentle?.()) return meetRunner(id, false);
    api2.choose(tree2 ? "樹旁有跑鞋，探頭看嗎？" : "白影向山坡跑來，要靠近嗎？", [
      ["保持距離", tree2 ? "從樹枝間看腳步" : "在坡上看同伴"],
      ["再探頭", "會有一瞬間的驚嚇近鏡"],
      ["向他揮手", "直接打招呼問路"]
    ], (i) => meetRunner(i === 2 ? "wave" : id, i === 1));
  }
  function sideRoad() {
    s.detour = true;
    s.origin = [s.x, s.y, s.d];
    place(s.step, 131, 372);
    api2.fx("grass");
    api2.music("quiet");
    say2(s.n === 2 ? names2[s.ally] || "阿呆" : "正男", s.n === 2 ? "這條路上……樹葉在追自己的影子。" : s.insects ? "那個影子又來了！上次明明只是一隻蟬。" : "我看見翅膀了！難道三眼狗還會飛？");
  }
  function rejoin(through) {
    const home = s.n === 6;
    s.detour = false;
    if (through && !home) return next(3);
    place(s.step, ...through ? [766, 346, 1] : s.origin);
    music3();
    if (through) say2("小新", "正男，終於找到林口啦！");
  }
  function points() {
    const out = [];
    const add = (id, label, x, y, h, cb, main = true) => out.push({ id, label, x, y, h, cb, main });
    const speech = (id, label, x, y, h, who, msg) => add(id, label, x, y, h, () => say2(who, msg), false);
    if (s.detour) {
      const night = s.n === 6;
      add("out", "折返", 103, 354, 136, () => rejoin(false));
      add("pool", "看倒影", 400, 373, 48, () => {
        s.pool = true;
        s.u = 0;
        api2.fx("drip");
        say2(night ? "正男" : "小新", night ? "剛才還是藍色的水，現在變成橙色了。" : "一、二、三……是兩隻眼睛和太陽的倒影！");
      });
      add("tree", "聽樹幹", 622, 283, 132, () => {
        s.insects = true;
        s.u = 0;
        api2.fx("leaf");
        say2(night ? "正男" : names2[s.ally] || "阿呆", night ? "這是蟬蛻。原來它已經飛走了。" : "蟬停在樹幹上，翅膀被陽光照白了。");
      });
      add("pal", names2[s.n === 6 ? 1 : s.ally === -1 ? 3 : s.ally ?? 3], 525, 399, 117, () => {
        s.dare = true;
        s.u = 0;
        api2.fx("whistle");
        const i = s.n === 6 ? 1 : s.ally === -1 ? 3 : s.ally ?? 3;
        say2(names2[i], ["四隻腳踩出兩排腳印，兩隻腳呢？", "我喊一聲，你猜猜是誰在對面回答。", "我先把影子嚇跑！你們站後一點。", "這個方向，和倒木的年輪一樣。"][i]);
      }, false);
      add("through", night ? "林口" : "去空地", 842, 340, 92, () => rejoin(true));
      return out;
    }
    switch (s.n) {
      case 1:
        companions().forEach(([x, y], i) => add("pal" + i, s.heard & 1 << i ? "一起走" : i === 0 ? "問腳印" : "問" + names2[i], x, y, 126, () => talk(i, x), !s.heard));
        add("notice", "看告示", 141, 291, 101, () => {
          s.bill = true;
          show("bill", "paper");
        }, false);
        add("enter", "林口", 857, 342, 76, () => s.heard ? enterForest() : talk(0, 390), !!s.heard);
        break;
      case 2:
        add("dark", "看白影", 306, 294, 75, () => lookAround("dark"), !s.look);
        add("bright", "查鞋印", 429, 428, 49, () => lookAround("bright"), !s.look);
        add("wait", "等一等", 608, 365, 68, () => {
          s.waited = true;
          s.u = 0;
          api2.fx("leaf");
          say2("風間", s.lead ? "還好你停下來了，剛才我只看見你的背影！" : "你看那片葉子，明明沒有風……");
        }, false);
        if (s.look) {
          add("join", "空地", 827, 350, 65, () => next(3));
          add("sidepath", "沿水邊走", 650, 287, 126, sideRoad);
        }
        break;
      case 3:
        if (!s.step) {
          for (const [id, label, x, y] of [["tree", "躲到樹後", 244, 357], ["hill", "上斜坡", 700, 304]]) add(id, label, x, y, 125, () => peek(id));
          add("hello", "打招呼", 487, 350, 151, () => meetRunner("wave", false));
        } else {
          add("runner", "問伯伯", 462, 337, 191, () => {
            s.asked = true;
            s.step = 2;
            s.u = 0;
            say2("伯伯", "那兩個小朋友？剛才穿過草叢，跑到倒木那邊去了！");
          }, s.step === 1);
          add("bush", "看草叢", 661, 359, 64, () => {
            s.step = 2;
            s.u = 0;
            api2.fx("rustle");
            say2("風間", s.fled ? "你在斜坡上看見了吧？他們往右跑了。" : "兩排草倒向右邊，是他們跑過的痕跡。");
          }, s.step === 1);
          if (s.step === 2) add("find", "穿過草叢", 828, 366, 75, () => next(4));
        }
        break;
      case 4:
        if (s.step < 2) {
          const rev = reverse();
          add("fork", "看斷枝", rev ? 325 : 634, 337, 144, () => groupChoice(true));
          add("other", "看樹樁", rev ? 643 : 314, 391, 90, () => groupChoice(false));
          add("log", "倒木", rev ? 767 : 202, 296, 60, () => {
            s.log = true;
            api2.fx("wood");
            say2(rev ? "妮妮" : "阿呆", rev ? "倒木的斷口在右邊。這裏是樹樁另一面！" : "樹樁有一圈又一圈的年輪。那邊的倒木也有。");
          }, false);
          add("yell", "呼喚", 485, 428, 55, () => {
            s.echo = true;
            s.u = 0;
            api2.fx("whistle");
            say2(rev ? "小新" : "正男", rev ? "喂！我在長了紅菇的樹下！" : "小新！你在哪裏？聽到就揮揮手！");
          }, false);
        } else {
          add("wave", "揮手", 412, 374, 93, () => {
            s.wave = true;
            next(5);
          });
          add("gather", "走過去", 692, 342, 117, () => next(5));
        }
        break;
      case 5:
        if (s.step < 2) {
          add("front", "看正面", 560, 367, 112, () => seeDog(0));
          add("side", "看尾巴", 744, 301, 76, () => seeDog(1));
          add("call", "叫小白", 290, 385, 94, callDog);
          if (s.step) add("beckon", "招手", 453, 302, 64, callDog);
        } else if (s.step === 2) {
          add("touch", "看看額頭", 456, 358, 140, () => lookAround("sniff"));
          speech("bo", "問阿呆", 693, 355, 115, "阿呆", "那隻眼……有條線畫出界了。");
        } else {
          add("leave", "回家", 818, 334, 72, () => next(6));
          add("pet", "摸小白", 456, 358, 116, () => {
            s.pet = true;
            s.u = 0;
            api2.fx("bark");
            say2("小新", "小白，別舔！我的臉也沾到墨了！");
          }, false);
          speech("masao", "正男", 578, 358, 108, "正男", "這樣說，看到三眼狗會遇到可怕的事，也是假話嗎？");
        }
        break;
      case 6:
        if (!s.step) {
          add("run", "先走", 366, 325, 140, () => goBack(false));
          add("together", "等正男", 612, 375, 114, () => goBack(true));
        } else if (s.step === 1) {
          add("stream", "看看水邊", 602, 278, 132, sideRoad);
          add("exit", "走出樹林", 821, 333, 82, () => {
            place(2, 141, 374);
            api2.fx("grass");
            api2.music("calm");
            say2("小新", s.together ? "正男，怎麼突然停下來了？" : "好長的影子！門口的是誰？");
          });
          add("look", "回望", 223, 372, 92, () => {
            s.d = -1;
            s.checked = true;
            api2.fx("bark");
            say2("小新", "小白也跟上來了，一個都沒少。");
          }, false);
        } else if (s.step === 2) {
          add("shadow", "看長影", 572, 412, 69, () => {
            s.step = 3;
            s.u = 0;
            api2.fx("whoosh");
            music3();
            say2("正男", "傳聞說的……可怕的事！");
          });
        } else add("mom", "我回來了", 758, 336, 247, () => show("home", "bop"));
        break;
    }
    return out;
  }
  function nearest(list = points()) {
    let best = null, r = 88;
    for (const v of list) {
      const d = hypot2(s.x - v.x, 1.15 * (s.y - v.y));
      if (d < r) {
        best = v;
        r = d;
      }
    }
    return best;
  }
  function interact2(v) {
    walk = false;
    destination = null;
    focus2 = null;
    if (v) {
      s.d = s.x > v.x ? -1 : 1;
      mark2("visit-" + s.step + "-" + v.id);
      v.cb();
    }
  }
  function act2() {
    if (s.lens) return inspect();
    if (finished) return;
    if (s.mode) {
      endShot();
      return;
    }
    const near = nearest();
    if (near) return interact2(near);
    const primary = points().filter((v2) => v2.main);
    const v = primary.sort((a, b) => hypot2(a.x - s.x, a.y - s.y) - hypot2(b.x - s.x, b.y - s.y))[0];
    if (v) approach2(v);
  }
  function approach2(v) {
    if (nearest()?.id === v.id || hypot2(s.x - v.x, s.y - v.y) < 81) return interact2(v);
    if (v.id.startsWith("pal") && s.n === 1) return interact2(v);
    destination = { x: v.x + (s.x < v.x ? -54 : 54), y: v.y + 6, v };
    focus2 = v.id;
  }
  function tap(x, y) {
    if (s.lens) {
      s.ax = clamp3(x, 80, 880);
      s.ay = clamp3(y, 115, 389);
      inspect();
      return;
    }
    if (finished) return;
    if (s.mode) {
      endShot();
      return;
    }
    let score2 = Infinity, match = null;
    for (const v of points()) {
      const dx = abs2(x - v.x), dy = y - (v.y - v.h);
      if (dx > max2(47, 15 + v.label.length * 8) || dy < -29 || dy > v.h + 25) continue;
      const d = dx + min2(abs2(dy), abs2(dy - v.h / 2)) * 0.5;
      if (d < score2) {
        score2 = d;
        match = v;
      }
    }
    if (s.n === 1 && hypot2(x - 339, y - 369) < 50) return talk(0, companions()[0][0]);
    if (match) return approach2(match);
    focus2 = null;
    destination = { x: clamp3(x, 76, 887), y: clamp3(y, 280, 456) };
  }
  const durations = { rumour: 1.65, bill: 1.65, nose: 3.15, home: 3.8, encounter: 4 };
  function tick(dt, x = 0, y = 0) {
    if (finished) return;
    time2 += dt;
    s.u += dt;
    if (s.n === 1 && s.heard) s.follow = (s.follow ?? 2) + dt;
    if (s.n === 1 && !s.heard && !s.intro && s.u < 1 && !s.mode) {
      s.intro = true;
      say2("正男", "見到三眼狗，回家就會遇上可怕的事！", 4.4);
    }
    if (s.n === 2 && s.last) s.trackAge = (s.trackAge || 0) + dt;
    if (s.lens) {
      if (!(x || y)) return;
      s.ax = clamp3(s.ax + x * dt * 250, 80, 880);
      s.ay = clamp3(s.ay + y * dt * 202, 115, 389);
      return;
    }
    if (s.mode) {
      const a = s.timer;
      s.timer += dt;
      if (s.mode === "encounter") {
        for (const [when, key2] of [[0.21, "stepL"], [0.54, "stepR"], [0.88, "rustle"], [1.42, "snap"], [2, "stepL"], [2.37, "stepR"], [2.98, "grass"], [3.35, "leaf"]]) {
          if (a < when && s.timer >= when) api2.fx(key2);
        }
        if (a < 1.86 && s.timer >= 1.86) {
          api2.music("daily");
          say2("伯伯", s.view === "wave" ? "你好呀！今天真適合跑步。" : "讓一讓！還有最後一圈！", 1.9);
        }
        if (a < 3.16 && s.timer >= 3.16) api2.music("quiet");
      }
      if (s.mode === "home" && a < 0.52 && s.timer >= 0.52) say2("美冴", "新之助！你知道現在幾點了嗎？", 3.1);
      if (s.mode === "nose" && a < 1.1 && s.timer >= 1.1) {
        api2.fx("bark");
        say2("小新", "咦？手指沾上墨了……", 1.85);
      }
      if (s.timer >= durations[s.mode]) endShot();
      return;
    }
    if (s.n === 3 && !s.step && Math.floor(s.u / 0.5) !== Math.floor((s.u - dt) / 0.5) && s.u < 4) api2.fx(Math.floor(s.u / 0.5) % 2 ? "stepR" : "stepL");
    if (s.n === 2 && !s.detour && s.u > 1.4 && s.u - dt <= 1.4) api2.fx("rustle");
    let vx = x, vy = y;
    const ox = s.x, oy = s.y;
    if (reverse() && turnDelay > 0 && (x || y)) {
      if (x) s.d = x < 0 ? -1 : 1;
      turnDelay -= dt;
      return;
    }
    if (hypot2(x, y) > 0.09) {
      destination = null;
      focus2 = null;
    } else if (destination) {
      const a = destination.x - s.x, b = destination.y - s.y, r = hypot2(a, b);
      if (r < max2(4, dt * 180)) {
        s.x = destination.x;
        s.y = destination.y;
        return interact2(destination.v);
      }
      vx = a / r;
      vy = b / r;
    } else vx = vy = 0;
    const speed = (s.n === 6 && s.together ? 140 : 180) * dt / max2(1, hypot2(vx, vy));
    s.x = clamp3(s.x + speed * vx, 76, 887);
    s.y = clamp3(s.y + speed * vy, 280, 456);
    if (abs2(vx) > 0.12) s.d = vx < 0 ? -1 : 1;
    if (s.n === 2 && !s.detour && s.x > 344 && s.x < 644 && s.y < 333 && !s.darkLane) {
      s.darkLane = true;
      api2.fx("rustle");
      say2("風間", s.lead ? "慢一點！你從樹叢後面看見甚麼了？" : "樹根後好像有個白影……");
    }
    const dist2 = hypot2(s.x - ox, s.y - oy);
    walk = dist2 > 0.01;
    foot2 += dist2;
    if (foot2 > 54) {
      foot2 -= 54;
      if (reverse()) api2.fx("grass");
    }
  }
  function guide3() {
    if (s.mode || finished) return null;
    if (s.lens) {
      const [x, y] = objects3().find((o) => !o[2]);
      const actor3 = s.lens === "dark" || s.lens === "hill" || s.lens === "meet" && s.signal !== 2;
      return { x, y: actor3 ? y + 47 : y, label: sights[s.lens][2], actor: actor3 };
    }
    const route3 = s.detour ? "through" : [null, "pal0", s.look ? "join" : s.lead ? "dark" : "bright", ["hello", "runner", "find"][s.step], s.step === 2 ? "wave" : "fork", ["front", "call", "touch", "leave"][s.step], ["together", "exit", "shadow", "mom"][s.step]][s.n];
    const v = points().find((q) => q.id === (s.n === 1 && s.heard ? "enter" : route3));
    if (!v) return null;
    const actor2 = ["pal0", "runner", "hello", "front", "touch", "together", "mom"].includes(v.id);
    return { x: v.x, y: actor2 ? v.y : v.y - v.h * 0.38, label: v.label, actor: actor2, labelAlready: true };
  }
  function encounter(g2, t) {
    const a = s.timer, tree2 = s.view === "tree", hill = s.view === "hill";
    const c = ease3((a - 0.6) / 0.85), r = ease3((a - 1.71) / 0.87);
    const runX = tree2 ? 310 + 140 * c : hill ? 602 - 126 * c : 510 - 56 * c;
    const runY = tree2 ? 348 : hill ? 315 + 29 * c : 341;
    const z = tree2 ? 1.8 - 0.8 * r : hill ? 1.25 - 0.25 * r : 1;
    const bx = clamp3(runX + (tree2 ? 49 : 0), 480 / z, 960 - 480 / z), by = clamp3(runY - (tree2 ? 26 : 85), 270 / z, 540 - 270 / z);
    g2.save();
    g2.translate(480, 270);
    g2.scale(z, z);
    g2.translate(-bx, -by);
    g2.drawImage(back2, 0, 0);
    if (tree2 && a < 1.65) {
      const f = ease3((a - 1.22) / 0.4);
      g2.save();
      g2.globalAlpha = 1 - f;
      trunk(g2, runX - 62, 322, 1.36, true);
      g2.restore();
    }
    elder(g2, runX, runY, 165, t, a < 2.7, false);
    if (a < 1.52 && tree2) {
      for (let i = 0; i < 4; i++) plant(g2, 275 + i * 61 + sin3(a * 13 + i) * 3 - 132 * c, 301 + i * 5, 3.2, "#27584b", "#77985e");
    }
    for (let i = 0; i < 5; i++) {
      const j = (a + 0.09 * i) % 1;
      e(g2, runX - 9 - 50 * j, runY + 1 - 14 * j, 7 * (1 - j), 4 * (1 - j), "#ffedbcaa");
    }
    for (let i = 1; i <= 2; i++) {
      const v = ease3((a - 2.09 - 0.12 * i) / 1.04);
      if (v < 1) friend(g2, i, 89 + 84 * i + 760 * v, 377 + 29 * (i - 1) - 11 * c, 104 - 9 * c, t, v > 0 ? 1 : i % 2 ? 1 : -1, v > 0, "fear");
    }
    for (let i = 0; i < 3; i++) plant(g2, 602 + i * 49 + (a > 2.4 ? 7 * sin3(t * 9 + i) : 0), 364 + i * 3, 1.15, "#3c684b", "#a3b764");
    if (a > 1.25 && (!s.close || api2.gentle?.()) && s.view !== "wave" && a < 2.2) {
      plant(g2, runX - 42 - 88 * ease3((a - 1.6) / 0.53), runY - 120, 1.37, "#417256", "#7da960");
    }
    const kx = hill ? 652 : tree2 ? 394 - 39 * r : 371, kd = hill ? -1 : 1;
    api2.kid(g2, kx, 420, 119, kd, 0, a < 1.46 ? "worry" : a < 1.84 ? "surprise" : "smile");
    if (s.view === "wave" || a > 2.4) {
      const dy = 380 - 10 * sin3(t * 11), dx = kx + kd * (51 + 5 * cos3(t * 11));
      line4(g2, kx + kd * 16, 397, dx, dy, 11, ink7);
      line4(g2, kx + kd * 16, 397, dx, dy, 8, skin4);
      e(g2, dx, dy - 2, 6, 7, skin4, 1.6);
    }
    g2.restore();
    if (a > 1.4 && a < 1.9 && s.close && !api2.gentle?.()) apparition(g2, 0.12 + (a - 1.4) * 3, "skull");
    if (a > 3.15) api2.marker(g2, 741, 244, "正男！妮妮！", true);
  }
  function draw3(g2) {
    g2.save();
    g2.lineCap = g2.lineJoin = "round";
    const t = time2, rev = reverse(), home = atHome(), u = s.u, n = s.n;
    if (home) {
      api2.bg(g2, "gate");
      g2.fillStyle = fade2(g2, 0, 540, "#e5574e72", "#97456553");
      g2.fillRect(0, 0, 960, 540);
      const shadow9 = s.step >= 3 ? 1 : 0.2 + 0.8 * ease3(u / 1.63);
      g2.save();
      g2.translate(760, 335);
      g2.scale(shadow9, shadow9);
      g2.translate(-760, -335);
      p(g2, "M749 331L775 337L582 438L593 461L544 503L472 477L426 456L447 421L525 410L580 397Z", "#412942a8", 0);
      g2.restore();
    } else {
      const key2 = n + ":" + rev + ":" + !!s.detour;
      if (key2 !== bgKey) {
        back2 = document.createElement("canvas");
        back2.width = 960;
        back2.height = 540;
        woodland(back2.getContext("2d"), s.detour ? 7 : n, rev, n === 6);
        bgKey = key2;
      }
      if (s.lens) {
        skill(g2, s.lens, t);
        g2.restore();
        return;
      }
      if (s.mode === "encounter") {
        encounter(g2, t);
        g2.restore();
        return;
      }
      g2.drawImage(back2, 0, 0);
      for (let k = 0; k < 10; k++) {
        const a = (t * 37 + k * 119) % 296;
        e(g2, (k * 147 + 104 + sin3(a * 0.045 + k) * 33) % 960, 88 + a, 5.7, 2.1, k % 2 ? "#b9bd66" : "#8fbd83", 0, a * 0.048 + k);
      }
    }
    const items = [];
    const add = (y, f) => items.push([y, f]);
    function kid2(i, x, y, pose3 = "", w = false, h = 105, dir3 = s.x < x ? -1 : 1) {
      add(y, () => friend(g2, i, x, y, h, t, dir3, w, pose3));
    }
    const mx = s.x, my = s.y, dir2 = s.d;
    const height = 100 + (my - 280) * 0.18;
    if (rev) {
      if (u < 3 || time2 < 1.25) e(g2, mx, my, 38 + 4 * sin3(t * 6), 9, null, 3.5, 0, "#fef1aa");
      kid2(1, mx, my, u < 1 || time2 < 0.68 ? "wave" : "", walk, height, dir2);
    } else add(my + 0.01, () => {
      if (n === 1 && !s.heard && u < 6) e(g2, mx, my, 38 + 4 * sin3(t * 6), 9, null, 3.5, 0, "#fff6a9");
      ground(g2, mx, my, height * 0.3);
      api2.kid(g2, mx, my, height, dir2, walk ? 1 : 0, s.mode === "home" ? "surprise" : n === 5 && s.step > 1 ? "grin" : n === 1 ? "smile" : "idle");
      if (n === 5 && s.pet && s.step === 3) e(g2, mx + dir2 * 24, my - height * 0.54, 4.6, 2.15, ink7, 0, 0.28);
    });
    if (s.detour) {
      trunk(g2, 625, 286, 1.07, false);
      p(g2, "M348 263Q551 291 458 356Q361 397 326 419Q279 447 371 513L515 537Q349 462 477 420Q646 304 394 263Z", n === 2 ? "#7fb6ab" : "#e8987e", 2, "#695144");
      for (let i = 0; i < 14; i++) {
        const a = sin3(t * 2 + i * 0.73), b = sin3(i * 2.32);
        line4(g2, 400 + a * 8 + b * 28, 308 + 11 * i, 442 + a * 8 + b * 28, 308 + 11 * i, 2, "#fceec0a8");
      }
      for (const x of [365, 405, 455, 498]) e(g2, x, 389 + 16 * sin3(x), 34, 11, "#8c8174", 1.4);
      if (s.pool) {
        const a = sin3(t * 3) * 2;
        e(g2, 424, 340, 36, 18, "#e7f4df87");
        for (const x of [410, 440]) e(g2, x, 341 + a, 3, 4, ink7);
        e(g2, 422, 331, 5, 4, "#ffdd7c");
      }
      const fly = s.insects && n === 2 ? ease3(u / 2) : 0;
      at(g2, 633 - 177 * fly, 211 - 80 * fly, 1, () => {
        e(g2, 0, 3, 6, 17, "#6d453d", 1.5);
        for (const x of [-1, 1]) e(g2, x * (9 + fly * 7), 5, 7, 16, n === 6 ? "#c69560" : "#fffceaab", 1, x * (-0.35 - fly * abs2(sin3(t * 26))));
      });
      if (s.dare && u < 2) {
        for (let j = 0; j < 3; j++) e(g2, 545, 322, 30 + j * 6 + u * 69, 20 + j * 4 + u * 40, null, 2, 0, "#fff4d58c");
      }
      kid2(n === 6 ? 1 : s.ally === -1 ? 3 : s.ally ?? 3, 525, 399, s.dare && u < 2 ? "wave" : "", false, 103);
      if (n === 6) add(331, () => shiro(g2, 741, 331, 65, t, true, false, false));
      for (let j = 0; j < 5; j++) trailMark(g2, 178 + j * 34, 333 + 15 * (j % 2), n === 2);
    } else if (n === 1) {
      const a = ease3((u - 0.22) / 1.66);
      trailMark(g2, 339, 369, true);
      g2.beginPath();
      g2.ellipse(335, 368, 36, 19, -0.18, 0, 2 * PI3 * max2(0.015, a));
      g2.strokeStyle = "#aa7755";
      g2.lineWidth = 3.5;
      g2.stroke();
      companions().forEach(([x, y], i) => {
        const retreat = !s.heard && i === 1 && u > 0.3 && u < 1.75;
        const march = s.heard && s.follow < 1.18 && i !== 1;
        const facing = march ? i === 3 ? -1 : 1 : i === 0 ? s.heard ? 1 : -1 : i === 1 ? 1 : -1;
        kid2(i, x, y, i === 0 ? "point" : i === 1 ? "fear" : s.talk === i && u < 4 ? "wave" : "", march || retreat, i === 3 ? 118 : 106, facing);
      });
      if (s.heard) {
        for (let k = 0; k < 5; k++) {
          if ((s.follow ?? 2) > 0.21 * k) at(g2, 641 + 40 * k, 373 + 11 * sin3(k * 3.7), 0.54, () => trailMark(g2, 0, 0, true));
        }
      }
    }
    if (n === 2 && !s.detour) {
      const a = sin3(t * 2.2);
      if (s.last === "dark" || !s.last) {
        elder(g2, 423 + a * 66, 247 + 8 * sin3(t * 6.6), 83, t, true, false);
        plant(g2, 429, 264, 3.35, "#245752", "#639565");
      }
      for (let i = 0; i < 6; i++) {
        const x = 355 + i * 35, y = 412 + 8 * sin3(i * 2.8);
        const on = s.look & 1;
        at(g2, x, y, 1, () => {
          g2.rotate(-0.14 + 0.23 * (i % 2));
          e(g2, 0, 0, 8, 4.7, on ? "#784d37" : "#987548");
          e(g2, -10, 0, 3, 4, on ? "#784d37" : "#987548");
        });
      }
      for (let i = 0; i < 4; i++) {
        const follow = s.lead ? -1 : 1;
        const close3 = s.waited ? ease3(u) * 0.28 : 0;
        const rank = s.ally > 0 ? i === s.ally ? 3 : i === 3 ? s.ally : i : i;
        const separation = 82 * (1 - close3);
        const leader = clamp3(mx + follow * (96 + separation * 1.5), 91 + separation * 1.5, 869 - separation * 1.5);
        const xx = leader + follow * (rank - 1.5) * separation;
        const yy = clamp3(my + (rank % 2 ? 62 : -47), 294, 419);
        const march = s.look && i === 0;
        const arrived = ease3((s.trackAge || 0) / 1.76);
        const followStep = !!(s.heard & 2) && i === 1 && u < 5;
        const tx = march ? xx + (720 - xx) * arrived : xx;
        const ty = march ? yy + (334 - yy) * arrived : yy;
        kid2(i, tx, ty, march || !i && !s.lead ? "point" : u > 1.45 && u < 2.6 ? "fear" : "", march ? arrived < 1 : walk || followStep, 95, !i ? 1 : rank === 3 && !walk ? -dir2 : dir2);
      }
      if (s.last === "bright") for (let i = 0; i < 7; i++) {
        at(g2, 543 + 40 * i, 404 - 7 * i + 7 * sin3(3.5 * i), 0.5, () => {
          if (abs2(s.trackAge - i * 0.17) < 0.22) e(g2, 0, 0, 35, 20, "#fff4a1");
          trailMark(g2, 0, 0, true);
        });
      }
      plant(g2, 551 + sin3(t * 6) * 4, 356, 1.72, "#2d6961", "#6e9755");
    }
    if (n === 3) {
      if (!s.step) {
        const r = ease3(u / 4.8);
        add(269 + r * 81, () => {
          elder(g2, 505 - r * 18, 269 + r * 81, 58 + r * 91, t, true, false);
          plant(g2, 490, 282 + r * 69, 2.3 + r * 1.9, "#366947", "#7caa5d");
        });
      } else {
        const a = ease3(u / 0.82);
        add(337, () => elder(g2, 487 - 25 * a, 350 - 13 * a, 162, t, a < 1, false));
        if (!s.discoveries["3:reveal"]) for (let i = 1; i <= 2; i++) {
          const b = ease3((u - (i - 1) * 0.22) / 1.12);
          if (b < 1) kid2(i, 240 + 85 * i + 630 * b, 377 + 29 * (i - 1), "fear", true, 102, 1);
        }
        for (let i = 0; i < 3; i++) plant(g2, 636 + i * 49 + 6 * sin3(t * 9 + i), 364 + i * 3, 1.15, "#3c684b", "#a3b764");
      }
      kid2(0, 195, 335, "fear", false, 96, 1);
      kid2(3, 358, 403, "", false, 107, 1);
      if (!s.step) {
        kid2(1, 273, 394, "fear", false, 98);
        kid2(2, 407, 337, "fear", false, 101);
      }
    }
    if (n === 4) {
      add(337, () => stump2(g2, rev ? 325 : 634, 337, 1, true, rev ? -1 : 1));
      add(391, () => stump2(g2, rev ? 643 : 314, 391, 0.78, false));
      if (!s.step) {
        kid2(0, 245, 319, "", false, 91, 1);
        const a = s.heard & 8 || s.ally === 3 ? ease3(u / 1.6) : 0;
        kid2(3, 487 + 91 * a, 345, "point", a > 0 && a < 1, 109, 1);
        if (s.echo) kid2(1, 786, 256, "wave", false, 58, -1);
      } else if (rev) {
        kid2(2, 730, 345, "point", false, 106, -1);
        if (s.pool) {
          e(g2, 432, 426, 84, 28, "#78afaa", 2);
          at(g2, 437, 409, 0.59, () => {
            g2.scale(-1, -0.49);
            stump2(g2, 0, 0, 1, true);
          });
        }
        if (s.echo || s.wrong || s.signal === 0 || s.signal === 1) kid2(s.signal === 1 ? 0 : 3, 160, 268, s.signal === 0 ? "point" : "wave", false, 66, 1);
        if (s.signal === 2) for (let i = 0; i < 3; i++) e(g2, 705 + i * 18, 255 - 10 * abs2(sin3(t * 5)), 8, 3, "#eca34a", 1, i - 2);
      } else {
        const a = ease3(u / 2.8);
        kid2(0, 184 + 135 * a, 341, "wave", a < 1, 100, 1);
        kid2(3, 328 + 72 * a, 351, s.signal === 0 ? "point" : "wave", a < 1, 109, 1);
        kid2(1, 774 - 250 * a, 374, s.signal === 0 ? "point" : "wave", a < 1, 102, -1);
        if (s.signal === 2) for (let j = 0; j < 3; j++) e(g2, 194 + j * 17, 265 - 14 * abs2(sin3(t * 6)), 10, 5, "#eeac3d", 1, 0.45 * j);
        kid2(2, 843 - 228 * a, 393, "wave", a < 1, 104, -1);
      }
    }
    if (n === 5) {
      const x = s.step === 3 ? 456 : s.step === 2 ? 560 - 104 * ease3(u / 0.82) : 560;
      const h = s.step >= 2 ? 104 : 86;
      add(358, () => shiro(g2, x, 358 - (s.pet && u < 1 ? abs2(sin3(u * 8)) * 14 : 0), h, t, s.step >= 2 || (s.step ? s.angle === 0 : mx < 665), s.step === 2 && u < 0.85));
      const loc = s.step < 2 ? [[217, 318], [368, 345], [803, 397], [819, 281]] : s.step === 2 ? [[201, 341], [316, 311], [585, 384], [693, 355]] : [[215, 355], [578, 358], [679, 334], [307, 397]];
      loc.forEach(([a, b], i) => kid2(i, a + (s.step === 2 && s.early ? (a < 450 ? -1 : 1) * ease3(u / 0.65) * 34 : 0), b, s.step < 2 || s.step === 2 && s.early || u < i * 0.28 ? "fear" : "relief", false, 104, a < 450 ? 1 : -1));
    }
    if (n === 6 && !s.detour) {
      if (!home) {
        for (let i = 0; i < 4; i++) {
          const x = i === 1 ? s.step === 1 && s.together ? clamp3(mx - 78, 85, 819) : 612 : [448, 0, 754, 522][i];
          kid2(i, x, [322, 375, 326, 397][i], !s.step && i === 1 ? "fear" : "", i === 1 && s.together && walk, 104, 1);
        }
        add(371, () => shiro(g2, 223, 371, 68, t, !!s.checked, false, false));
      } else {
        if (s.step > 2) add(334, () => duskMom(g2, t, s.mode === "home"));
        else p(g2, "M735 335L744 223L712 203Q697 185 730 170Q707 111 761 120Q803 117 812 166L794 173L828 210L788 229L790 334Z", "#483049d9", 0);
        for (let i = 0; i < 4; i++) {
          const delay = s.together ? i === 1 ? 0 : 0.38 + i * 0.13 : 0.24 * (3 - i), a = s.step >= 3 ? 1 : ease3((u - delay) / 0.65);
          kid2(i, [132, 213, 292, 392][i] + 60 * a, 314 + 64 * (i % 2), s.step >= 3 || a === 1 ? "fear" : "", a > 0 && a < 1, 100, 1);
        }
        add(404, () => shiro(g2, 354, 404, 64, t, false, false, false));
      }
    }
    items.sort((a, b) => a[0] - b[0]);
    items.forEach(([, f]) => f());
    if (s.mode === "nose") {
      g2.fillStyle = "#263645db";
      g2.fillRect(0, 0, 960, 540);
      const flash2 = s.timer > 1.59;
      if (flash2) {
        g2.fillStyle = "#f6d591";
        g2.fillRect(0, 0, 960, 540);
        api2.kid(g2, 237, 408, 273, 1, 0, "grin");
      }
      const q = ease3((s.timer - 1.91) / 0.67);
      shiro(g2, 500, 395, 296, t, true, false, !flash2 || q > 0.86);
      const a = ease3((s.timer - 0.14) / 0.86) - 0.5 * ease3((s.timer - 1.06) / 0.41);
      if (flash2) {
        if (q > 0 && q < 0.9) {
          g2.beginPath();
          g2.ellipse(500, 164, 33, 21, 0.02, PI3, PI3 + 2 * PI3 * q / 0.86);
          g2.lineWidth = 6;
          g2.strokeStyle = ink7;
          g2.stroke();
        }
        const x = 500 - 33 * cos3(q * PI3 * 2 / 0.86), y = 164 - 21 * sin3(q * PI3 * 2 / 0.86);
        const hx = x * 0.58 + 116, hy = y * 0.58 + 118;
        line4(g2, 270, 284, hx, hy, 22, ink7);
        line4(g2, 270, 284, hx, hy, 16, skin4);
        line4(g2, hx - 33, hy + 25, x, y, 17, ink7);
        line4(g2, hx - 33, hy + 25, x - 9, y + 5, 10, "#c3442c");
        e(g2, hx, hy, 24, 19, skin4, 2);
        api2.marker(g2, 491, 94, "原來是剛才……");
      } else at(g2, 205 + 254 * a, 203 - 30 * a, 1, () => {
        p(g2, "M-424 -30L-69 -17Q-42 -50 -24 -17L42 -11Q52 -2 42 5L-8 6Q9 37 -36 36L-63 21L-424 52Z", skin4, 3);
        p(g2, "M-36 1Q-4 -2 -10 18M-40 12Q-19 11 -21 32", null, 2);
        if (s.timer > 1) e(g2, 41, -3, 7, 5, ink7);
      });
    } else if (s.mode && s.mode !== "home") apparition(g2, s.timer, s.mode);
    else if (!s.mode) {
      const pts = points(), near = nearest(pts);
      const labels2 = [];
      const priority = (v) => v.id === focus2 ? 4 : near === v ? 3 : v.id === "enter" || v.id === "join" || v.id === "leave" ? 2 : v.main ? 1 : 0;
      for (const v of pts.sort((a, b) => priority(b) - priority(a))) {
        const active = v.id === focus2 || near === v && !focus2;
        if (n === 1) {
          if (v.id === "notice" && !active && abs2(v.x - mx) > 70) continue;
          if (v.id === "enter" && !s.heard && !active) continue;
          if (v.id.startsWith("pal") && !active && (v.id !== "pal0" || s.heard)) continue;
        }
        if (!v.main && !active && abs2(v.x - mx) > 176 && v.id !== "pet" && !(n === 2 && ["dark", "bright"].includes(v.id))) continue;
        const label = n === 4 && s.step < 2 && (v.id === "fork" || v.id === "other") ? "看樹樁" : v.label;
        const w = label.length * 10 + 14;
        if (labels2.some(([x, y, r]) => abs2(x - v.x) < w + r + 4 && abs2(y - v.y + v.h) < 44)) continue;
        labels2.push([v.x, v.y - v.h, w]);
        api2.marker(g2, v.x, v.y - v.h, label, active);
      }
    }
    if (destination) {
      e(g2, destination.x, destination.y, 14 + sin3(t * 6) * 2, 5, null, 2.5, 0, white);
    }
    g2.restore();
  }
  return {
    get environment() {
      return s.n === 1 ? "lane" : s.n === 6 ? "gate" : "park";
    },
    get scene() {
      return s.n;
    },
    get title() {
      return titles2[s.n - 1];
    },
    get task() {
      return task();
    },
    get action() {
      return s.lens ? (s.lens === "dark" || s.lens === "bright") && s.ax >= 765 && s.ay < 144 ? "退後看" : sights[s.lens][2] : s.mode ? "略過" : nearest()?.label || "走近";
    },
    guide: guide3,
    get exploring() {
      return !!(s.detour || s.lens && s.n === 2 && s.look);
    },
    get cinema() {
      return !!s.mode;
    },
    skip() {
      if (s.mode && !finished) endShot();
    },
    get hint() {
      return hint();
    },
    snapshot() {
      return { ...s };
    },
    tick,
    tap,
    act: act2,
    draw: draw3
  };
}

// v17/moving.js
var { sin: sin4, cos: cos4, PI: PI4, abs: abs3, hypot: hypot3, min: min3, max: max3 } = Math;
var clamp4 = (n, a = 0, b = 1) => min3(b, max3(a, n));
var ink8 = "#432d29";
var skin5 = "#f6c893";
var pink = "#ea5b76";
var paper = "#fff4d6";
var blue = "#6181a4";
var paths3 = /* @__PURE__ */ new Map();
function cel(g2, d, c, w = 1.7, s = ink8) {
  let p2 = paths3.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    if (!d.includes(".") && paths3.size < 260) paths3.set(d, p2);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = s;
    g2.stroke(p2);
  }
}
function oval7(g2, x, y, a, b, c, w = 0) {
  g2.beginPath();
  g2.ellipse(x, y, a, b, 0, 0, 2 * PI4);
  g2.fillStyle = c;
  g2.fill();
  if (w) {
    g2.strokeStyle = ink8;
    g2.lineWidth = w;
    g2.stroke();
  }
}
function at2(g2, x, y, k, f) {
  g2.save();
  g2.translate(x, y);
  g2.scale(k, k);
  f();
  g2.restore();
}
function tag(g2, x, y, t, s, c = ink8) {
  g2.font = "bold " + s + 'px "Noto Sans TC",sans-serif';
  g2.fillStyle = c;
  g2.textAlign = "center";
  g2.textBaseline = "middle";
  g2.fillText(t, x, y);
}
function shade(g2, x, y, w) {
  oval7(g2, x, y, w, w * 0.21, "#3d293036");
}
function heart(g2, x, y, k) {
  at2(g2, x, y, k, () => cel(g2, "M0 -8C-18 -31 -37 -3 0 18C38 -5 15 -31 0 -8Z", pink, 1.1, "#bd475a"));
}
function adult(g2, who, x, y, dir2, t, pose3, walk, chat) {
  const dad = who === "dad", mom = who === "mom", her = who === "mi", load = pose3 === "lift" || pose3 === "stuck", alone = pose3 === "stuck";
  const pants = mom ? "#f5e8bb" : dad ? "#9baf9f" : her ? "#be4e4f" : "#526998", top2 = mom ? "#273735" : dad ? "#ee853c" : "#aece60";
  let stride2 = walk ? sin4(t * 11) : 0, bend = load ? alone ? 13 : 6 : 0;
  shade(g2, x, y, 42);
  at2(g2, x, y, dad ? 1.06 : her ? 0.93 : 1, () => {
    g2.scale(dir2, 1);
    for (const side of [-1, 1]) {
      g2.save();
      g2.translate(side * (12 + bend) + stride2 * side * 18, -max3(0, side * stride2 * 9));
      cel(g2, "M-9 -8L-6 -15L8 -12Q27 -6 21 -1L-10 0Z", "#593f39");
      g2.translate(-side * bend, 0);
      g2.rotate(-stride2 * side * 0.19);
      cel(g2, "M-15 -101L13 -98L10 -9L-11 -7L-15 -49Z", pants);
      g2.restore();
    }
    g2.translate(alone ? 1.6 * sin4(t * 28) : 0, bend - abs3(stride2 * 4) + 1.3 * sin4(t * 3 + x * 0.01));
    g2.rotate(load ? 0.105 : pose3 === "look" ? 0.12 : 0);
    const arm3 = (xx, u, v) => {
      cel(g2, "M" + xx + " -144L" + (xx + u) * 0.54 + " " + (v - 99) * 0.5 + "L" + u + " " + v, null, 17);
      cel(g2, "M" + xx + " -144L" + (xx + u) * 0.54 + " " + (v - 99) * 0.5 + "L" + u + " " + v, null, 13, top2);
      oval7(g2, u, v, 8, 7, skin5, 1.4);
    };
    arm3(20, load ? 51 : 31 + stride2 * 20, load ? -109 : -75);
    cel(g2, "M-32 -85L-27 -144Q-25 -163 4 -164Q28 -162 29 -138L34 -87Q11 -78 -32 -85Z", top2);
    cel(g2, "M-29 -88Q-5 -83 32 -89M-17 -155Q-3 -138 14 -155", null, 1.3);
    if (!dad && !mom) heart(g2, 5, -119, 1);
    at2(g2, 1, -185, 1, () => {
      g2.rotate(chat ? 0.052 * sin4(t * 16) : pose3 === "look" ? 0.18 : 0);
      cel(g2, "M-13 15L-12 29Q1 38 12 27L11 11Z", skin5);
      if (her) cel(g2, "M-30 19Q-45 -33 -5 -37Q40 -43 34 21L11 16L-18 22Z", "#873e27");
      if (mom) cel(g2, "M-28 28Q-53 37 -46 15L-57 12Q-38 5 -49 -8Q-54 -18 -35 -19L-42 -26Q-31 -23 -22 -36Q-17 -47 -1 -35Q10 -52 24 -38L34 -42L31 -34Q42 -32 37 -17L47 -16Q37 -11 48 7Q52 27 18 25L-1 21Z", "#613022");
      cel(g2, dad ? "M-21 -21L18 -25L23 -5L36 6L26 9L21 33L-11 27L-19 8Q-34 7 -31 -5Q-30 -10 -23 -7Z" : mom ? "M-24 -8L-15 -19L-5 -15L4 -24L20 -16L32 1L29 10L10 36L-19 11Q-33 10 -29 -4L-24 -3Z" : "M-25 -20Q-1 -40 25 -21L26 -4L30 7L5 31L-20 10Q-34 7 -28 -4L-24 -4Z", skin5);
      if (mom) {
        for (const a of [-6, 17]) {
          oval7(g2, a, 2, 7, 10, ink8);
          oval7(g2, a + 0.8, 2, 3.3, 5, paper);
          oval7(g2, a + 1, 3, 2.1, 3.6, ink8);
          cel(g2, "M" + (a - 6) + " -10q6 -6 11 0", null, 1.6);
        }
        if (chat) oval7(g2, 9, 20, 6, 4 + 3 * sin4(t * 18), "#9a4141", 1.3);
        else cel(g2, "M5 19L12 19", null, 1.5);
        return;
      }
      if (dad) {
        cel(g2, "M-24 -1L-32 -23L-26 -24L-32 -32L-18 -31L-17 -37L-7 -33L0 -39L7 -34L23 -34L19 -28L28 -26L19 -20L-10 -19L-14 -5Z", "#2b2422");
        cel(g2, "M-9 18L-4 22L-2 19L4 23L9 21L15 23L23 17L21 32L-10 27Z", "#b88876", 0);
        cel(g2, "M-6 22L-6 24M1 25V27M8 24V26M16 25L17 27", null, 1);
      } else cel(g2, her ? "M-29 9L-32 -19Q-19 -44 13 -34Q36 -29 32 -3L18 -23L16 -13L7 -23L-12 -11L-20 4Z" : "M-25 0L-36 -18L-29 -16L-38 -31L-21 -27L-23 -38L-5 -32L5 -41L9 -32L28 -35L24 -26L36 -22L19 -16L11 -22L3 -15L-7 -19L-15 -7L-17 2Z", her ? "#873e27" : "#352623");
      const blink2 = (t + (dad ? 0.9 : her ? 1.5 : 0)) % 3.8 < 0.1;
      for (const a of [-5, 17]) {
        if (blink2 || load) cel(g2, "M" + (a - 5) + " -1l8 2", null, 2);
        else if (her) oval7(g2, a, 0, 4.2, 6, ink8);
        else oval7(g2, a, 0, 2.5, 3.7, ink8);
        cel(g2, "M" + (a - 6) + " -9q5 " + (alone ? 6 : -5) + " 10 0", null, dad ? 3 : 1.6);
      }
      if (chat || load) oval7(g2, 10, 14, alone ? 9 : 5, chat ? 4 + 3 * sin4(19 * t) : 3, "#a0413b", 1.5);
      else cel(g2, "M4 12Q9 19 15 12", null, 1.6);
      if (alone) at2(g2, 0, 17 * (t * 1.3 % 1), 1, () => cel(g2, "M-20 -5Q-33 13 -21 12Q-14 12 -20 -5Z", "#a0d8e0"));
    });
    if (load) arm3(-19, 53, -70);
    else if (pose3 === "point") arm3(-21, 54, -139 + sin4(t * 5) * 4);
    else if (pose3 === "look") arm3(-20, 33, -89);
    else arm3(-24, -30 - stride2 * 23, -78);
  });
}
function carton(g2, x, y, k, label = "", opened = false) {
  shade(g2, x, y, 54 * k);
  at2(g2, x, y, k, () => {
    cel(g2, "M-47 -59L-24 -76L50 -74L35 -56Z", opened ? "#724728" : "#efd799");
    cel(g2, "M34 -56L50 -74L51 -17L35 -1Z", "#b37b45");
    cel(g2, "M-47 -59L35 -56L35 -1L-46 -4Z", "#dda664");
    cel(g2, "M-44 -54L32 -51M-44 -9L31 -6", null, 1, "#f8cd95");
    if (opened) cel(g2, "M-46 -59L-58 -73L22 -71L35 -56ZM35 -56L50 -74L66 -66L50 -48Z", "#ecd391");
    else cel(g2, "M-15 -58L6 -75L18 -75L-1 -57L0 -44L-14 -45Z", "#fee0a9", 0.8);
    if (label) {
      cel(g2, "M-36 -43L21 -42L23 -14L-37 -16Z", paper, 1);
      if (label === "heart") heart(g2, -7, -28, 0.68);
      else tag(g2, -7, -28, label, 16);
    }
  });
}
function toy(g2, x, y, k, side) {
  at2(g2, x, y, k, () => {
    if (side === 1) {
      cel(g2, "M-12 -18L-20 -28L-15 -32L-5 -23L6 -24L17 -33L22 -30L12 -15L14 -2L6 -2L1 -10L-5 -1L-14 -2Z", blue);
      cel(g2, "M-7 -38L-13 -52M4 -39L13 -52", null, 2);
      oval7(g2, 0, -33, 15, 14, "#50ab92", 1.5);
      for (const a of [-6, 7]) oval7(g2, a, -33, 5, 7, "#e95137", 1.4);
      cel(g2, "M-9 -20L-26 -15L-30 -19L-9 -23H10L7 -18Z", "#df4939");
    } else {
      cel(g2, "M-23 -8L-36 -26L-19 -22L-16 -46L-5 -39L8 -54L20 -42L21 -9Z", "#9978b2");
      oval7(g2, 0, -20, 24, 20, "#8abd70", 1.9);
      for (const a of [-11, 9]) {
        oval7(g2, a, -34, 10, 12, paper, 1.5);
        oval7(g2, a + 2, -32, 3, 5, ink8);
        oval7(g2, a, -3, 10, 4, "#749858", 1.6);
      }
      cel(g2, "M-19 -19Q-5 -9 18 -18Q-3 2 -19 -19Z", "#9c4256");
    }
  });
}
function album(g2, x, y, page, k) {
  at2(g2, x, y, k, () => {
    cel(g2, "M-103 -46L-4 -47L100 -51L104 41H-98Z", "#be4555");
    cel(g2, "M-96 -47Q-38 -58 0 -45Q38 -57 94 -53L98 33Q32 28 2 39Q-33 28 -96 36Z", paper);
    cel(g2, "M0 -45L2 39", null, 1);
    for (const a of [-47, 48]) {
      at2(g2, a, -13, 0.9, () => {
        g2.rotate(a / 900);
        cel(g2, "M-41 -29H41V26H-41Z", page === 1 ? "#ffb16d" : "#64c8da", 1);
        cel(g2, "M-40 6L40 0V25H-40Z", "#5d92b1", 0);
        cel(g2, "M-40 16L40 12V25H-40Z", "#f5cc88", 0);
        oval7(g2, 26, -17, 7, 7, "#fff7af");
        cel(g2, "M-34 17Q-38 -9 -29 -17", null, 3);
        cel(g2, "M-29 -17L-41 -10Q-39 -20 -30 -21Q-27 -30 -22 -24Q-14 -25 -12 -13Z", "#438261", 1);
        for (const n of [-1, 1]) {
          at2(g2, (page === 2 ? 17 : 8) * n, 6, 1, () => {
            cel(g2, "M-6 11L-5 -3H4L7 11Z", "#b6dc59", 1);
            oval7(g2, 0, -7, 7, 8, skin5, 1);
            cel(g2, "M-8 -6Q-8 -23 8 -14L7 -7L0 -12Z", n === 1 ? ink8 : "#954827", 1);
            cel(g2, "M-4 -7q1 -2 2 0 M2 -7q1 -2 2 0 M-1 -5q1 2 2 0", null, 0.7);
            if (!(a > 0 && n === 1 && page === 1)) heart(g2, 0, 5, 0.29);
          });
        }
      });
    }
    tag(g2, 1, 25, ["HAWAII", "夕陽", "又是我倆"][page], 12);
  });
}
function van(g2, x, y) {
  at2(g2, x, y, 0.91, () => {
    shade(g2, 13, 0, 183);
    for (let a of [-110, 132]) {
      oval7(g2, a, -22, 29, 29, ink8);
      oval7(g2, a, -22, 17, 17, "#a7a8a5");
      oval7(g2, a, -22, 9, 9, "#525659");
    }
    cel(g2, "M-193 -43L-194 -182L68 -181L69 -42Z", "#fbefd6", 2.4);
    cel(g2, "M-188 -176H60V-50H-187ZM-180 -52L-181 -173", null, 2, "#949892");
    cel(g2, "M-192 -71L66 -69V-54H-192Z", "#52ab8b", 0);
    tag(g2, -57, -111, "お引越し", 28, "#357964");
    cel(g2, "M69 -38V-154L142 -151L172 -87L184 -78L186 -29L159 -28Q131 -80 104 -29L67 -30Z", "#84c9ad");
    cel(g2, "M81 -142L135 -140L152 -90L81 -91Z", "#73a8bd");
    cel(g2, "M112 -138L125 -138L92 -93L83 -94Z", "#bee4e0", 0);
    cel(g2, "M80 -76H98V-71H80ZM174 -72L184 -70V-56L174 -57Z", paper);
  });
}
function room3(g2, door) {
  cel(g2, "M502 0H960V540H502Z", "#f2deaf");
  cel(g2, "M501 278L961 282V542H506Z", "#deaf76");
  cel(g2, "M511 278L965 278L966 303L511 301Z", "#8d5535");
  cel(g2, "M514 304H966L968 540H514Z", "#c7d091");
  cel(g2, "M512 310L552 540M834 306L919 540M960 395L529 392M690 392L670 305", null, 4, "#698873");
  cel(g2, "M523 0V290M952 0V290M516 69H961", null, 10, "#a76e41");
  cel(g2, "M575 92H804V259H574Z", "#b5804c");
  cel(g2, "M583 99H796V250H582Z", "#a7e0ed");
  cel(g2, "M583 173L615 145L665 168L717 131L796 174V248H583Z", "#7395b6", 0);
  cel(g2, "M583 186Q615 153 655 201Q712 171 736 196Q781 152 796 193V249H583Z", "#65a578", 0);
  cel(g2, "M690 96L690 253M582 182H796M582 216H796", null, 5, "#765846");
  cel(g2, "M557 80L635 81L604 173L623 261L552 263L563 180ZM748 80H816L807 163L826 259H761L780 178Z", "#efb684");
  cel(g2, "M565 90L577 171L568 244M588 92L596 171M787 98L790 164L799 254", null, 2, "#d68c67");
  cel(g2, "M849 113L918 112V185L849 186Z", paper);
  tag(g2, 883, 131, "10月", 17, "#a94029");
  tag(g2, 883, 161, "日", 24, "#a94029");
  carton(g2, 907, 321, 0.85, "食器");
  carton(g2, 902, 258, 0.76);
  cel(g2, "M487 0H526V309L490 328Z", "#91572e");
  cel(g2, "M497 0H517V310L497 319Z", "#c69662");
  at2(g2, 505, 326 - 57 * door, 1, () => {
    cel(g2, "M-10 -240L26 -232V30L-10 48Z", "#a66c42");
    cel(g2, "M-6 -235L18 -226V23L-6 36Z", "#d29c66");
    oval7(g2, 0, -63, 6, 5, "#dad4ba", 1.4);
  });
  cel(g2, "M494 450L527 436V540H494Z", "#b47c46");
}
function fridge(g2, x, y, tilt) {
  shade(g2, x + 2, y + 8, 83);
  at2(g2, x, y, 1, () => {
    g2.rotate(tilt);
    cel(g2, "M-57 1L-57 -187L35 -184L36 1Z", "#d6e6dd", 2);
    cel(g2, "M37 0L63 -19L62 -200L35 -184Z", "#99b2b4");
    cel(g2, "M-57 -187L-31 -203L62 -200L35 -184Z", "#ecf2d9");
    cel(g2, "M-56 -117L36 -116L62 -131M-56 -34L36 -32L62 -46", null, 3, "#536573");
    cel(g2, "M-50 -175V-141H-44V-174ZM-50 -107V-69H-44V-107ZM-52 -10H30V0H-52Z", "#5e727b", 1);
    cel(g2, "M-32 -190L-19 -187L-16 -166L-29 -165ZM8 -188L20 -187L19 -165L10 -164Z", "#dfc78e", 0.8);
    cel(g2, "M-22 -77L15 -93L19 -60L-21 -51Z", paper, 1);
    heart(g2, -3, -72, 0.6);
  });
}
var titles3 = ["", "星期日的貨車", "騰出一個轉角", "最急着打開的一箱", "兩箱秘密收藏", "抬雪櫃的人", "一聲尖叫之後"];
var names3 = { mi: "蜜琪", yo: "席林", dad: "廣志", mom: "美冴", kid: "小新" };
var moods = ["", "calm", "calm", "warm", "joke", "quiet", "quiet"];
function create3(api2, save2) {
  const s = {
    n: 1,
    x: 334,
    y: 414,
    d: 1,
    home: true,
    receipt: false,
    yard: false,
    asked: "",
    door: false,
    box: 0,
    carried: false,
    open: 0,
    page: 0,
    spotted: false,
    first: 0,
    show: 0,
    duet: false,
    guest: false,
    held: false,
    px: 480,
    py: 395,
    photo: false,
    noticed: false,
    windowToys: false,
    visit: false,
    known: [],
    poseTime: 0,
    revealed: false,
    lead: false,
    clear: false,
    pair: false,
    lift: 0,
    view: 0,
    final: 0,
    fan: false,
    called: false,
    ...save2
  };
  const progress3 = (key2) => {
    if (!s.known.includes(key2)) {
      s.known.push(key2);
      api2.progress?.();
    }
    api2.save();
  };
  let t = 0, still = 0, walking = false, target = null, voice = "", chat = 0, last = 0, ended = false;
  let door = s.door ? 1 : 0, tilt = 0, flap = 0, pushTo = null, bump = 0;
  const dist2 = (o) => hypot3(s.x - o.x, (s.y - o.y) * 1.2);
  const say2 = (k, str, sfx = "click") => {
    voice = k;
    chat = 2;
    api2.fx(sfx);
    api2.say(str, 3.1, names3[k]);
  };
  function next(n) {
    s.n = n;
    api2.music(moods[n]);
    still = 0;
    progress3("stage" + n);
  }
  api2.music(s.photo ? "daily" : moods[s.n]);
  function cast() {
    const outer = s.open === 508, closing = s.n >= 5;
    let d = [325, 336], m = [772, 356], y = [621, 329], a = [875, 350];
    if (s.n === 1 && s.asked) {
      m = [655, 353];
      y = [416, 350];
    }
    if (s.n === 2) {
      d = [293, 337];
      y = [421, 334];
    }
    if (s.n === 3) {
      d = s.open ? [205, 343] : [316, 343];
      if (s.carried) {
        y = [546, 335];
        m = [707, 345];
      } else if (!s.open && still > 9) {
        y = [268, 351];
        m = [411, 343];
      }
      if (s.open) {
        y = [s.spotted ? 311 : outer ? 409 : 604, 340];
        m = [outer ? 624 : 804, 355];
        a = [outer ? 790 : 900, 363];
        if (s.poseTime > 0) {
          y = [644, 335];
          m = [716, 341];
          a = [900, 362];
        }
      }
    }
    if (s.n === 4) {
      y = [s.show && !s.duet && s.first === 1 ? 402 : s.first && s.guest && !s.show && s.first === 1 ? 326 : 573, 346];
      m = [s.show && !s.duet && s.first === 2 ? 795 : s.first && s.guest && !s.show && s.first === 2 ? 802 : 731, 340];
      a = [906, 320];
      d = [236, 335];
      if (s.display) {
        y = [s.display[0] ? 714 : 544, 335];
        m = [s.display[1] ? 817 : 639, 335];
      }
    }
    if (closing) {
      d = [190, 364];
      a = [882, 349];
      m = [s.n === 6 ? 755 : s.clear ? 792 : 565, 342];
      y = [s.n === 6 && s.final > 0.52 ? s.called && t - last < 1 ? 556 : 649 : s.pair ? 404 : s.lead ? clamp4(s.x + 62, 404, 718) : s.spotted && !s.duet ? 442 : 711, 362];
    }
    return { dad: d, mi: m, yo: y, mom: a };
  }
  const people = cast();
  function task() {
    switch (s.n) {
      case 1:
        return s.home ? "紙箱送錯了？看單據或出門查地址" : s.asked ? "帶他們到右邊新居的木門" : "弄清楚紙箱要送給誰";
      case 2:
        return s.held ? landing() ? "按「放手」放好空箱" : bump ? "點門拉開，或往左推" : "點放箱位置，或推到框內再放手" : !s.box ? "挪開門口的空箱" : !s.door ? "拉開木門，讓兩人通過" : "請爸爸試走一次";
      case 3:
        return s.photo ? "哪張相片少了一顆心？也可合上相簿" : !s.open ? s.carried ? "挑個地方，打開心形箱" : "看看兩人急着找哪一箱" : s.page === 0 ? "和他們一起翻相簿" : "留意門外，誰還在搬箱？";
      case 4:
        return s.display ? "兩件收藏要放門邊還是窗前？" : !s.first ? "打開其中一人的收藏箱" : !s.show ? "拿給另一人看，或打開另一箱" : "決定兩件收藏怎樣放";
      case 5:
        return !s.lead ? "叫席林來幫爸爸" : !s.pair ? "帶席林走到雪櫃右邊" : !s.clear ? "騰出門邊的空位" : !s.lift ? "站在旁邊，示意一起抬" : "走到想看搬運的位置";
      default:
        return s.final < 2 ? s.view === 3 ? "蜜琪腳邊有甚麼？" : "誰放開了雪櫃？" : s.final >= 20 ? "辛苦爸爸了！" : s.final < 10 ? "看看地上或回頭幫爸爸" : "回頭看看還在街上的爸爸";
    }
  }
  const watch = [["街上", 239, 423], ["扶門", 504, 397], ["屋內", 772, 390]];
  function spots2() {
    const all = [];
    const add = (x, y, label, run, h = 70, priority = true) => all.push({ x, y, label, run, h, priority });
    const actor2 = (k, label, run, p2 = true) => add(people[k][0], people[k][1], label, run, 222, p2);
    function goOut() {
      s.home = false;
      s.x = 394;
      s.y = 421;
      if (s.receipt) s.asked = "note";
      progress3("outside");
      say2("dad", s.receipt ? "鄰座 101 室？這又不是我們的地址！" : "我沒有訂這麼多東西啊！", "horn");
    }
    if (s.home) {
      add(678, 355, s.receipt ? "帶單出門" : "看看貨車", goOut, 172);
      add(236, 368, "看送貨單", () => {
        s.receipt = true;
        progress3("receipt");
        say2("kid", "101 室，收件人是……蜜琪和席林？", "paper");
      }, 73, !s.receipt);
      add(481, 330, "從院子繞出", () => {
        goOut();
        s.yard = true;
        s.asked = "yard";
        say2("kid", "從兩個箱子中間，看到隔壁的 101 室了！", "rustle");
      }, 119, false);
      return all;
    }
    if (s.n === 1) {
      const ask = (k) => () => {
        s.asked = k;
        progress3("ask" + k);
        say2(k, k === "dad" ? "簽收？等等！他們住在右邊那扇木門後面。" : "新居還未收拾好。先寄放在你們門口吧！", k === "dad" ? "paper" : "double");
      };
      if (s.asked) add(506, 375, "往新居", () => {
        next(2);
        say2("dad", "哎呀，箱角卡住了！幫我們挪開門檻那個空箱。", "knock");
      }, 155);
      actor2("dad", s.receipt ? "遞單給爸爸" : "問爸爸", ask("dad"), !s.asked);
      actor2("mi", "問新鄰居", ask("mi"), !s.asked);
      add(137, 352, "看地址", () => {
        s.asked = "tag";
        s.receipt = true;
        progress3("tag");
        say2("kid", "隔壁 101 室。爸爸，這些箱全是別人的！", "paper");
      }, 90, !s.asked);
    }
    if (s.n === 2) {
      if (s.held) return all;
      add(s.px, s.py, "推空箱", () => {
        s.held = true;
        s.box = 0;
        s.x = s.px - 48;
        s.y = s.py + 12;
        s.d = 1;
        tilt = 0.4;
        progress3("liftBox");
        say2("kid", "靠牆就讓出轉角。放屋內，窗前會少一個位。", "rustle");
      }, 83, !s.box);
      if (s.box && !s.tunnel) add(s.box === 194 ? 105 : 786, 357, "鑽紙箱", () => {
        s.x = s.box === 194 ? 290 : 562;
        s.y = 414;
        s.tunnel = true;
        progress3("tunnel");
        say2("kid", "隧道通車！只限五歲以下。", "whoosh");
      }, 108, false);
      add(519, 316, s.door ? "關上木門" : "拉開木門", () => {
        s.door = !s.door;
        if (s.door) progress3("door");
        api2.fx(s.door ? "wood" : "knock");
      }, 122, !s.door);
      actor2("dad", s.door && s.box ? "示意通過" : "叫爸爸停步", () => {
        if (!s.door || !s.box) {
          say2("dad", !s.box ? "扁箱還在門檻上，左右都可以推。" : "我手上有東西，幫我拉開門。", "knock");
          return;
        }
        next(3);
        say2("yo", "最重要那箱呢？我們倆都在上面畫了心！", "double");
      }, !!s.box && s.door);
    }
    if (s.n === 3) {
      if (s.photo) return all;
      if (!s.open && !s.carried) add(675, 324, "看看新房", () => {
        s.visit = true;
        progress3("visit");
        say2("mi", "床還沒搬來，今晚倒有很多箱子可以睡。", "rustle");
      }, 129, false);
      if (!s.open) {
        if (!s.carried) {
          add(170, 366, "揭開紅印箱", () => {
            s.carried = true;
            progress3("heart");
            say2("mi", "就是它！可以帶進來，或者在門邊拆。", "rustle");
          });
          add(358, 409, "搖一搖", () => say2("kid", "叮噹響的，原來是湯匙。", "ting"), 75, false);
          actor2("yo", "看他的手勢", () => say2("yo", "左邊！有一顆紅心的那箱。", "swish"), false);
        } else {
          const open2 = (x) => () => {
            s.carried = false;
            s.open = x;
            flap = 0.48;
            progress3("open" + x);
            say2("mi", "我們的夏威夷蜜月相簿！", "paper");
          };
          add(508, 385, "門邊開箱", open2(508));
          add(713, 404, "放在屋裏", open2(713));
        }
      } else {
        add(s.open, 401, "翻看相簿", () => {
          if (!s.page) {
            s.page = 1;
            s.photo = true;
            s.cursor = 0;
            progress3("album");
            api2.music("daily");
            say2("mi", "兩張相片看似一樣……仔細看看我們的衣服。", "paper");
          } else {
            s.page = s.page === 1 ? 2 : 1;
            flap = 0.5;
            say2("mi", "這一張的分別？我們換了站位呀。", "paper");
          }
        }, 84, !s.page);
        if (s.page && s.open === 508 && !s.spotted) actor2("yo", "提醒席林", () => {
          s.spotted = true;
          s.poseTime = 0;
          progress3("notice");
          say2("yo", "啊，廣志先生一個人搬？我就來！", "snap");
        }, true);
        if (s.page && s.open === 713 && !s.spotted) actor2("mi", "讓蜜琪翻頁", () => {
          s.open = 508;
          progress3("nearDoor");
          say2("mi", "站在門邊光線真好！席林，你順便看看外面。", "paper");
        }, false);
      }
      actor2("dad", s.page ? "幫爸爸找人" : "看看爸爸", () => {
        if (!s.page) {
          say2("dad", "剛才幫我的人呢？", "thud");
          return;
        }
        next(4);
        say2("dad", s.spotted ? "還好叫住了他。這兩箱又寫着誰的名字？" : "只剩我一個！這兩箱「私人」又是誰的？", "crate");
      }, s.page > 0);
    }
    if (s.n === 4) {
      if (s.display) {
        let display = function(win) {
          s.duet = true;
          s.display = null;
          s.clear = win && s.box === 194;
          s.windowToys = win;
          next(5);
          say2("dad", s.clear ? "窗邊可以擺展覽，門口也通了！" : "兩位還在看展覽？誰來接手？", "wood");
        };
        add(570, 398, "排在門邊", () => display(false), 94);
        add(788, 398, s.box === 655 ? "窗前有箱" : "排在窗前", () => {
          if (s.box !== 655) return display(true);
          api2.choose("空箱佔了窗前的位置", [["請兩人移箱", "讓出窗前，收藏放一起"], ["收起一件", "多留一點空位"], ["改放門邊", "待會再讓路"]], (i) => {
            if (i === 2) return display(false);
            if (i === 0) {
              s.box = 194;
              s.shifted = true;
              api2.fx("crate");
              return display(true);
            }
            s.single = s.first;
            s.windowToys = true;
            s.duet = false;
            s.clear = false;
            s.display = null;
            next(5);
            say2("mi", "剩下這件就放在窗前的箱子上吧！", "rustle");
          });
        }, 94);
        return all;
      }
      const box3 = (i, x, k) => add(x, 405, s.first === i ? "放回收藏" : s.first ? "一起展示" : "看" + names3[k] + "的箱", () => {
        if (s.first === i) {
          s.first = 0;
          s.show = 0;
          s.guest = false;
          s.duet = false;
          say2("kid", "蓋好！我甚麼也沒看見。", "crate");
          return;
        }
        if (s.first) {
          s.show = 3;
          s.duet = true;
          progress3("showBoth");
          say2("yo", "這些都是小時候最要好的朋友啊！", "bounce");
          return;
        }
        api2.choose(names3[k] + "的私人箱", [["掀開蓋子", "讓物主自己拿出來"], ["拿出來看看", "帶給對方欣賞"]], (v) => {
          s.first = i;
          s.guest = !v;
          progress3("collect" + i + v);
          say2(v ? "kid" : k, i === 1 ? "有一大箱英雄人偶！" : "這隻怪物有三排牙齒！", "snap");
        });
      }, 80, !s.show);
      box3(1, 342, "yo");
      box3(2, 825, "mi");
      if (s.first && !s.show) {
        const k = s.first === 1 ? "mi" : "yo";
        actor2(k, "給" + names3[k] + "看", () => {
          s.show = 3;
          progress3("showOther");
          say2(k, s.first === 1 ? "你還留着人偶？咦，別拿我的怪物出來！" : "這些怪物才嚇人吧？我的人偶多可愛！", "bop");
        });
      }
      if (s.show) {
        add(586, 414, "安排收藏", () => api2.choose("兩位都捨不得丟。", [["分開收好", "先讓出轉角"], ["排在一起", "請兩人一起看展覽"]], (i) => {
          if (i) {
            s.display = [0, 1];
            progress3("display");
            say2("kid", s.box === 655 ? "窗前有空箱，放哪邊好呢？" : "靠門近爸爸，窗邊光線好。", "click");
            return;
          }
          s.duet = false;
          s.clear = s.box === 194;
          next(5);
          say2("dad", "只差雪櫃了。席林，你在哪裏？", "wood");
        }), 76);
      }
    }
    if (s.n === 5) {
      if (!s.lead) actor2("yo", "請席林幫忙", () => {
        s.lead = true;
        progress3("lead");
        say2("yo", "帶我到街上吧，我扶右邊。", "stepL");
      });
      else if (!s.pair) add(399, 375, "帶到把手", () => {
        s.x = 350;
        s.y = 399;
        pairUp();
      }, 130);
      else if (!s.clear) {
        actor2("mi", "請她退一步", () => {
          s.clear = true;
          progress3("stepBack");
          say2("mi", "這裏夠闊了吧？", "stepR");
        });
        if (s.duet) add(639, 410, "移到窗前", () => {
          s.clear = true;
          s.windowToys = true;
          s.box = 194;
          progress3("moveToys");
          say2("mi", "挪到窗前，光線也好得多！", "rustle");
        });
      } else if (!s.lift) add(290, 398, "一起抬", () => {
        s.lift = 0.01;
        progress3("lift");
        say2("kid", "一、二……三！", "squeak");
      }, 190);
      else if (s.lift > 1.12) watch.forEach(([l, x, y], i) => add(x, y, l, () => {
        s.view = i + 1;
        s.x = x;
        s.y = y;
        s.d = i === 2 ? -1 : 1;
        next(6);
        s.final = 0.01;
        say2("mi", "啊——！席林！快過來！", "whistle");
      }));
      if (!s.lift) actor2("dad", "聽爸爸說", () => say2("dad", "小新只需要幫我們看路，雪櫃由大人抬。", "knock"), false);
    }
    if (s.n === 6 && s.final >= 2 && s.final < 20) {
      const end = () => {
        s.final = 20;
        s.revealed = true;
        progress3("back");
        say2("dad", s.fan ? "謝謝你……但誰來接手？" : "喂……我還在這邊呀！", "squeak");
      };
      if (s.final >= 10) actor2("dad", "回看爸爸", end);
      else {
        actor2("dad", "幫爸爸撥風", () => {
          s.fan = true;
          s.final = 10;
          s.revealed = true;
          progress3("fan");
          say2("kid", "爸爸，屋裏有曱甴，你這邊怎麼也流汗？", "swish");
        });
        if (!s.called) actor2("yo", "叫席林回頭", () => {
          s.called = true;
          s.revealed = true;
          last = t;
          progress3("call");
          say2("yo", "我馬上回……蜜琪？你又怎麼了？", "whoosh");
        }, s.view === 1);
        add(793, 406, "看看地上", () => {
          s.final = 10;
          s.revealed = true;
          progress3("floor");
          say2("mom", "一隻曱甴而已。你們兩個，雪櫃呢？", "smack");
        }, 70);
      }
    }
    return all;
  }
  const nearest = (all = spots2()) => all.sort((a, b) => dist2(a) - dist2(b))[0];
  const close3 = () => {
    const o = nearest();
    return o && dist2(o) < 83 ? o : null;
  };
  const best = () => nearest(spots2().filter((o) => o.priority));
  const yTag = (o) => max3(84, o.y - o.h - (o.h === 222 ? 33 : 19));
  function pairUp() {
    if (!s.lead || s.pair || s.n !== 5) return;
    s.pair = true;
    target = null;
    walking = false;
    progress3("handle");
    say2("yo", s.clear ? "右邊扶穩了。小新，幫我們喊一二三。" : "我扶右邊。先請蜜琪讓開轉角。", "wood");
  }
  function guide3() {
    if (s.final >= 20) return;
    if (s.held) return landing() ? { x: s.px, y: s.py - 38, label: "放手" } : { x: bump ? 510 : 194, y: bump ? 167 : 249, label: bump ? "拉開木門" : "靠牆放" };
    if (s.photo) return { x: 767, y: 123, label: "看右邊的衣服" };
    const o = best();
    return o && { x: o.x, y: yTag(o), label: o.label };
  }
  function activate(o) {
    if (!o) return;
    target = null;
    still = 0;
    walking = false;
    s.d = o.x >= s.x ? 1 : -1;
    o.run();
  }
  function steer(o) {
    if (!o) return;
    const off = o.x >= s.x ? -49 : 49;
    target = { x: clamp4(o.x + off, 60, 920), y: clamp4(o.y + 12, 312, 466), hit: o };
    still = 0;
  }
  function tap(x, y) {
    if (s.final >= 20) return;
    if (s.photo) {
      if (y > 330 && y < 407 && abs3(x - 636) < 87) {
        leavePhoto();
        return;
      }
      if (y > 92 && y < 328 && x > 345 && x < 921) {
        s.cursor = x > 633 ? 1 : 0;
        photo();
      }
      return;
    }
    if (s.held) {
      if (abs3(x - s.px) < 49 && abs3(y - (s.py - 30)) < 46) {
        drop3();
        return;
      }
      if (!s.door && abs3(x - 510) < 62 && y < 292) {
        s.door = true;
        bump = 0;
        progress3("door");
        api2.fx("wood");
        return;
      }
      pushTo = { x: clamp4(x, 170, 816), y: clamp4(y, 319, 445) };
      if (x < 272 && y < 375) pushTo = { x: 194, y: 344 };
      else if (x > 590 && x < 754 && y > 269) pushTo = { x: 655, y: 397 };
      return;
    }
    const score2 = (o2) => {
      const dx = abs3(o2.x - x);
      if (dx < 62 && abs3(y - yTag(o2)) < 23) return dx * 0.2;
      if (dx > 58 || y < o2.y - o2.h - 6 || y > o2.y + 20) return 999;
      return 14 + dx + abs3(o2.y - o2.h * 0.42 - y) * 0.3;
    };
    let o = spots2().sort((a, b) => score2(a) - score2(b))[0];
    if (o && score2(o) < 200) {
      if (dist2(o) < 85) activate(o);
      else steer(o);
      return;
    }
    target = { x: clamp4(x, 65, 906), y: clamp4(y, 318, 463) };
  }
  function act2() {
    if (s.held) {
      drop3();
      return;
    }
    if (s.photo) {
      if (s.cursor === 2) leavePhoto();
      else photo();
      return;
    }
    const here = close3();
    if (here) activate(here);
    else steer(best());
  }
  function leavePhoto() {
    s.photo = false;
    s.page = 2;
    flap = 0.36;
    still = 0;
    walking = false;
    api2.music("warm");
    progress3("leavePhoto");
    if (s.noticed) {
      s.poseTime = 3.4;
      say2("mi", "右邊少了顆心！席林，再擺一次當年的姿勢！", "snap");
      return;
    }
    if (s.open === 508) {
      s.spotted = true;
      say2("yo", "幸好關了相簿，廣志先生還在外面！", "paper");
      return;
    }
    say2("dad", s.open === 508 ? "席林，趁你還在門口，過來幫個忙！" : "坐着看相片真好……誰來接我手上的箱？", "paper");
  }
  function photo() {
    if (s.cursor) {
      s.noticed = true;
      leavePhoto();
    } else if (s.checked) {
      s.cursor = 1;
      say2("kid", "左邊兩顆都在。選右圖，或者合上相簿吧。", "paper");
    } else {
      s.checked = true;
      s.cursor = 1;
      say2("kid", "左邊有兩顆。右邊那件綠衣服呢？", "paper");
    }
  }
  function landing() {
    if (abs3(s.px - 194) < 58 && abs3(s.py - 344) < 33) return 194;
    if (abs3(s.px - 655) < 63 && abs3(s.py - 397) < 39) return 655;
    return 0;
  }
  function drop3() {
    s.box = landing();
    s.held = false;
    s.clear = s.box === 194;
    tilt = 0.33;
    walking = false;
    pushTo = null;
    if (s.box) {
      s.px = s.box;
      s.py = s.clear ? 344 : 397;
      progress3("place" + s.box);
    }
    say2("dad", s.clear ? "靠牆放，兩個人並肩也能過。" : s.box ? "門前夠闊了，屋裏要讓開一點。" : "這裏仍擋路，可以由另一邊再拉回來。", "crate");
  }
  function push(dt, x, y) {
    bump = max3(0, bump - dt);
    const v = 137 * dt;
    if (abs3(x) + abs3(y) > 0.15) pushTo = null;
    if (pushTo) {
      const dx = pushTo.x - s.px, dy = pushTo.y - s.py;
      if (abs3(dx) < 2 && abs3(dy) < 2) {
        pushTo = null;
        if (landing()) drop3();
        return;
      }
      if (abs3(dx) > 1.5) {
        x = clamp4(dx / v, -1, 1);
        y = 0;
      } else {
        y = clamp4(dy / v, -1, 1);
        x = 0;
      }
    }
    if (abs3(y) > abs3(x)) x = 0;
    else y = 0;
    walking = abs3(x) + abs3(y) > 0.06;
    const blocked2 = !s.door && s.px <= 484 && s.px + x * v > 483;
    if (blocked2) {
      x = 0;
      pushTo = null;
      if (!bump) {
        say2("dad", "點木門拉開，或把箱推向左邊。", "knock");
        bump = 2.6;
      }
    }
    s.px = clamp4(s.px + v * x, 170, 816);
    s.py = clamp4(s.py + v * y, 319, 445);
    s.x = s.px - 55;
    s.y = s.py + 9;
    s.d = 1;
  }
  function tick(dt, x = 0, y = 0) {
    t += dt;
    still += dt;
    chat = max3(0, chat - dt);
    tilt = max3(0, tilt - dt);
    flap = max3(0, flap - dt);
    s.poseTime = max3(0, s.poseTime - dt);
    if (s.lift) s.lift = min3(5, s.lift + dt);
    if (s.final && s.final < 4) {
      s.final = min3(4, s.final + dt);
      if (s.final >= 0.52 && s.final - dt < 0.52) api2.fx("whoosh");
      if (s.final >= 1.86 && s.final - dt < 1.86 && s.view !== 1) {
        api2.fx("smack");
        s.revealed = true;
        say2("mom", "拿拖鞋來！原來是一隻曱甴！", "wood");
      }
    }
    if (s.final >= 20) {
      s.final += dt;
      if (!ended && s.final > 23.4) {
        ended = true;
        api2.finish(
          ["", "街上的爸爸", "門裏門外", "一隻曱甴"][s.view],
          (s.fan ? "小新在旁撥風，" : s.called ? "席林回頭看了一眼，" : s.duet ? "兩件收藏終於放在一起，" : "大家都在屋內，") + "廣志還在街上獨力撐着雪櫃。"
        );
      }
      return;
    }
    door += (Number(s.door) - door) * min3(1, dt * 10);
    if (s.held) {
      push(dt, x, y);
      return;
    }
    if (s.photo) {
      if (abs3(y) > 0.35) s.cursor = y > 0 ? 2 : 0;
      else if (abs3(x) > 0.35) s.cursor = x > 0 ? 1 : 0;
      return;
    }
    let speed = (s.carried ? 165 : 218) * dt;
    if (abs3(x) + abs3(y) > 0.12) target = null;
    if (target) {
      const dx = target.x - s.x, dy = target.y - s.y;
      if (abs3(dx) < 2 && abs3(dy) < 2) {
        const hit2 = target.hit;
        target = null;
        if (hit2) activate(hit2);
      } else if (abs3(dx) > 1.8) {
        x = clamp4(dx / speed, -1, 1);
        y = 0;
      } else {
        x = 0;
        y = clamp4(dy / (speed * 0.78), -1, 1);
      }
    }
    if (abs3(y) > abs3(x)) x = 0;
    else y = 0;
    walking = abs3(x) + abs3(y) > 0.01;
    if (x) s.d = Math.sign(x);
    if (walking) {
      s.x = clamp4(s.x + x * speed, 60, 920);
      s.y = clamp4(s.y + y * speed * 0.78, 312, 466);
    }
    if (s.n === 5 && s.lead && !s.pair && s.x <= 431 && abs3(s.y - 377) < 88) pairUp();
    for (const [k, v] of Object.entries(cast())) {
      const a = people[k], dx = v[0] - a[0], dy = v[1] - a[1], ds = hypot3(dx, dy);
      const rate = min3(1, dt * (s.final ? 482 : 239) / max3(0.01, ds));
      a[0] += dx * rate;
      a[1] += dy * rate;
      a[2] = ds > 3 ? Math.sign(dx) : 0;
    }
  }
  function draw3(g2) {
    g2.save();
    g2.lineJoin = "round";
    g2.lineCap = "round";
    const n = s.n, lift2 = clamp4((s.lift - 0.22) * 2), f = s.final, stuck = f > 0.52;
    if (s.home) {
      api2.bg(g2, "entry");
      g2.save();
      g2.beginPath();
      g2.rect(594, 102, 159, 220);
      g2.clip();
      van(g2, 635, 297);
      g2.restore();
      const drop4 = clamp4(t * 1.8), stack = clamp4((t - 0.38) * 2.2);
      carton(g2, 684, 350 - 95 * (1 - drop4), 1.17, "101");
      carton(g2, 779, 342 - 107 * (1 - stack), 1.05, "heart");
      adult(g2, "dad", 342, 368, -1, t, "lift", false, t < 2);
      carton(g2, 294, 293 + 9 * sin4(t * 2), 0.98, "101");
      if (t > 0.6 && t < 3.5) {
        cel(g2, "M338 109Q336 93 355 93H536Q556 93 556 116V127Q555 141 537 141H422L405 159L407 141H356Q338 141 338 124Z", paper);
        tag(g2, 446, 117, "全部送給我的？", 21);
      }
      at2(g2, 232, 340, 1, () => {
        cel(g2, "M-33 -12L19 -21L41 23L-9 38Z", paper);
        tag(g2, 2, 4, "101", 16);
        cel(g2, "M-4 20L28 13", null, 1.8);
      });
      if (t % 3 < 1.3) cel(g2, "M781 116l13 -16M788 133l28 -3M782 152l22 12", null, 5, "#fce595");
    } else {
      api2.bg(g2, "gate");
      if (n < 5) van(g2, n === 1 ? 130 : 28, 287);
      if (n === 1) carton(g2, 130, 348, 1.1, "101");
      room3(g2, door);
      if (n === 1) {
        cel(g2, "M459 141L530 139L531 181L459 183Z", paper);
        tag(g2, 496, 162, "101", 23);
        if (s.asked) carton(g2, 526, 337, 1.02, "heart");
      }
      if (n === 2) {
        const jam = !s.box && !s.held && still < 2;
        const k = jam ? min3(1, still * 2) : 0;
        if (k > 0.8) cel(g2, "M488 210l-19 -15M486 213l-32 2M486 220l-18 16", null, 4, "#ffe385");
      }
      if (n > 2 && n < 5 && s.box) {
        if (s.box === 194) carton(g2, 81, 414, 0.8, "空箱", true);
        else if (!s.display) carton(g2, 658, 421, 0.82, "空箱", true);
      }
      if (n >= 2 && n < 5) {
        carton(g2, 69, 337, 0.83);
        carton(g2, 77, 284, 0.78, "衣物");
        if (n === 2 && !s.held) carton(g2, s.px, s.py + sin4(tilt * 9) * 6, 0.93, "空箱", true);
        if (n === 3) {
          if (!s.open && !s.carried) carton(g2, 170, 365, 0.94, "heart");
          carton(g2, 355, 408, 0.87, "廚房");
        }
      }
      if (n === 5 && !s.clear && s.box === 655) carton(g2, 665, 390, 0.85, "空箱");
      if (n === 5 && s.single) toy(g2, 665, s.clear ? 382 : 333, 1.1, s.single);
      if (n === 5 && s.duet) {
        toy(g2, s.windowToys ? 794 : 603, 382, 0.94, 1);
        toy(g2, s.windowToys ? 852 : 658, 391, 0.9, 2);
      }
      for (const k of ["mom", "mi", "yo", "dad"]) {
        const [x, y, w] = people[k], speaking = voice === k && chat > 0;
        if (k === "mom") {
          adult(g2, k, x, y, -1, t, f > 0 ? "look" : "", w, speaking);
          continue;
        }
        let face2 = w || (k === "mi" || k === "yo" && !s.open ? -1 : 1);
        if (s.n === 4 && s.show) face2 = k === "yo" ? 1 : k === "mi" ? -1 : 1;
        if (n >= 5 && k === "yo") face2 = s.called && t - last < 1 ? -1 : stuck ? 1 : -1;
        let pose3 = s.open && n === 3 && k !== "dad" ? "look" : n === 3 && !s.open && k !== "dad" || n === 2 && k === "dad" || n === 4 && s.show ? "point" : "";
        if (n === 1 && s.asked && (k === "mi" || k === "yo")) {
          pose3 = "point";
          face2 = k === "mi" ? -1 : 1;
        }
        if (n === 3 && s.open && k === "yo") face2 = s.spotted || s.open === 508 ? -1 : 1;
        if (n === 3 && s.poseTime > 0 && k !== "dad") {
          pose3 = "point";
          face2 = k === "mi" ? -1 : 1;
        }
        if (n >= 5 && k === "dad" && (s.pair || s.lift)) pose3 = stuck ? "stuck" : "lift";
        if (k === "yo" && (s.pair || s.lift) && !stuck) pose3 = "lift";
        const jump = f && f < 1.1 && k === "mi" ? 33 * abs3(sin4(f * 7)) : 0;
        adult(g2, k, x, y - jump, face2, t, pose3, w, speaking);
        if (n === 3 && s.poseTime > 0 && k === "mi") heart(g2, 681, 96 + 8 * sin4(4 * t), 0.9);
        if (n === 3 && s.open && k === "dad") {
          const drop4 = s.spotted ? 0 : 6 + 11 * abs3(sin4(4 * t));
          cel(g2, "M" + (x + 50) + " " + (y - 188) + "l7 -13m-3 23l18 -4", null, 4, "#fff3b7");
          oval7(g2, x + 31, y - 149 + drop4, 4, 7, "#8cced4", 1);
        }
        if (n === 2 && k === "dad") {
          const carry = still < 2 && !s.box && !s.held ? min3(1, still * 2) : 0;
          carton(g2, 356 + 36 * carry, 262 + 8 * abs3(sin4(6 * carry)), 1.15, "101");
        }
        if (n === 3 && k === "dad") carton(g2, x + (s.spotted ? 52 : 32), y - 72 + (s.spotted ? 0 : 13 * abs3(sin4(3 * t))), 0.89, "雜物");
        if (n === 4 && s.show && !s.display && k !== "dad") toy(g2, x + face2 * 32, y - 100, 1, k === "yo" ? 1 : 2);
        if (f && f < 1.75 && k !== "dad") cel(g2, "M" + (x + 26) + " " + (y - 208) + "l12 -18m-6 27l21 -9", null, 4, "#fff1ab");
      }
      if (n === 3 && s.open) {
        album(g2, s.open, 360, s.page, 0.91);
        if (flap) at2(g2, s.open, 353, 1, () => {
          g2.scale(cos4(flap * PI4 * 2), 1);
          cel(g2, "M0 -36L75 -47L82 21L0 39Z", paper);
        });
      }
      if (n === 4) {
        carton(g2, 342, 405, 1, "席林", s.first === 1 || !!s.show);
        if (s.display) {
          cel(g2, "M529 377L828 378L864 420L517 419Z", "#f2b8a4");
          g2.save();
          g2.globalAlpha = 0.66;
          for (const x of [570, 788]) {
            toy(g2, x - 23, 408, 0.99, 1);
            toy(g2, x + 27, 408, 1, 2);
          }
          g2.restore();
          if (s.box === 655) carton(g2, 762, 416, 0.74, "空箱", true);
        } else carton(g2, 825, 405, 1, "蜜琪", s.first === 2 || !!s.show);
        if (s.first && !s.show && s.guest) {
          const [x, y] = people[s.first === 1 ? "yo" : "mi"];
          toy(g2, x - 34, y - 79, 1.1, s.first);
        }
      }
      if (n >= 5) {
        const q = stuck ? min3(1, (f - 0.52) * 2) : 0;
        fridge(g2, 292, 372 - lift2 * 24 + q * 9, stuck ? 0.113 + sin4(t * 13) * 0.012 : sin4(lift2 * PI4) * 0.03);
        if (s.pair || s.lift) {
          for (const a of stuck ? [-1] : [-1, 1]) {
            oval7(g2, 292 + a * 53, 300 + (a < 0 ? 8 : 0), 10, 7, skin5, 1.6);
            cel(g2, "M" + (292 + a * 53) + " 300l" + -a * 7 + " -1", null, 1);
          }
        }
        if (f > 0) {
          const bx = 833 - max3(0, 1.82 - f) * 54 + sin4(t * 13) * 3;
          if (f < 10 || s.view === 1 && s.revealed && f < 20) at2(g2, bx, 389, 1, () => {
            cel(g2, "M-6 -4L-13 -14M-8 -3L-23 -5M-3 3L-14 9M2 4L11 11M4 -2L15 -12M-2 -4L-6 -12", null, 1.7);
            oval7(g2, 0, 0, 10, 5, "#5b3325", 1.5);
          });
          const down2 = s.view === 1 && !s.revealed ? 0 : f >= 10 ? 1 : clamp4((f - 1.59) * 4);
          at2(g2, 851, 261 + down2 * 120, 1, () => {
            g2.rotate(-0.4 + down2 * 0.66);
            cel(g2, "M-37 -13Q-55 0 -37 14L22 13Q38 -1 23 -13Z", "#c55056");
            cel(g2, "M-26 -14L-4 -13L-5 13L-26 13Z", "#ed9b96");
          });
        }
      }
    }
    const height = 103 + 0.16 * (s.y - 315);
    api2.kid(g2, s.x, s.y, height, s.d, walking ? 1 : 0, f && f < 2 ? "surprise" : s.carried ? "smile" : s.first ? "grin" : "idle");
    if (s.held) {
      g2.save();
      for (const [x, y] of [[194, 344], [655, 397]]) {
        g2.fillStyle = x === landing() ? "#fcef8390" : "#fffbd735";
        g2.fillRect(x - 62, y - 53, 124, 72);
        g2.strokeStyle = paper;
        g2.lineWidth = 3;
        g2.setLineDash([9, 6]);
        g2.strokeRect(x - 62, y - 53, 124, 72);
      }
      g2.strokeStyle = s.px > 415 && s.px < 603 ? "#c34a37" : "#367558";
      g2.lineWidth = 4;
      g2.beginPath();
      g2.moveTo(276, 373);
      g2.quadraticCurveTo(486, 338, 570, 434);
      g2.stroke();
      g2.beginPath();
      g2.moveTo(276, 426);
      g2.quadraticCurveTo(460, 397, 518, 476);
      g2.stroke();
      g2.restore();
      carton(g2, s.px, s.py + sin4(t * 18) * (walking ? 1.5 : 0), 0.94, "空箱", true);
      oval7(g2, s.px - 40, s.py - 38, 7, 6, skin5, 1.4);
      api2.marker(g2, 194, 249, "靠牆讓路", landing() === 194);
      api2.marker(g2, 655, 300, "放窗前", landing() === 655);
      if (!s.door) api2.marker(g2, 510, 167, "拉開木門");
    }
    if (s.photo) {
      g2.fillStyle = "#46242055";
      g2.fillRect(327, 68, 633, 472);
      album(g2, 633, 276, 1, 2.85);
      g2.strokeStyle = "#ffdf61";
      g2.lineWidth = 5;
      if (s.cursor !== 2) g2.strokeRect(s.cursor ? 651 : 378, 153, 238, 166);
      g2.fillStyle = s.cursor === 2 ? "#ffdb72" : paper;
      g2.fillRect(556, 335, 160, 56);
      g2.lineWidth = 2;
      g2.strokeStyle = ink8;
      g2.strokeRect(556, 335, 160, 56);
      tag(g2, 636, 363, "合上相簿", 21);
      api2.marker(g2, 498, 123, "左邊", !s.cursor);
      api2.marker(g2, 767, 123, "右邊", s.cursor === 1);
    }
    if (s.carried) carton(g2, s.x + s.d * 28, s.y - 27, 0.55, "heart");
    if (n === 4 && s.first && !s.guest && !s.show) toy(g2, s.x + s.d * 33, s.y - 30, 0.82, s.first);
    if (s.fan) at2(g2, s.x - 32, s.y - 47, 1, () => {
      g2.rotate(-0.48 + sin4(t * 16) * 0.73);
      cel(g2, "M0 0V-22", null, 4);
      oval7(g2, 0, -34, 22, 21, paper, 1.8);
      heart(g2, 1, -33, 0.79);
    });
    if (f > 0 && s.view !== 2) {
      const outside = s.view === 1;
      const amount2 = outside && !s.revealed ? clamp4(f * 5) : outside ? 0 : clamp4(f * 5) * clamp4((2.45 - f) * 1.4);
      const width = 397 * amount2;
      if (width > 1) {
        g2.save();
        g2.translate(504, 0);
        g2.scale(outside ? 1 : -1, 1);
        g2.beginPath();
        g2.rect(0, 0, width, 540);
        g2.clip();
        g2.translate(width - 397, 0);
        cel(g2, "M0 0H397V540H0Z", "#965834");
        cel(g2, "M14 0H375V528H14Z", "#d7a16b");
        for (const x of [56, 162, 271, 354]) {
          cel(g2, "M" + x + " 0q-9 110 -2 356t-5 186", null, 1.5, "#b57f4f");
        }
        cel(g2, "M13 239H375M13 426H375", null, 9, "#ae7047");
        oval7(g2, 352, 305, 9, 29, "#815139", 2);
        g2.restore();
        if (outside && f >= 1.3 && f < 4) {
          tag(g2, 683, 188, "屋內傳來尖叫聲…", 21, ink8);
          cel(g2, "M646 216l-17 15M705 215l14 13M673 214l-2 19", null, 3, "#fff1c5");
        }
      }
    }
    if (f >= 20) {
      cel(g2, "M128 132l-18 -19M121 147l-24 -7M121 161l-20 8", null, 5, "#ffea82");
    }
    if (target) {
      oval7(g2, target.x, target.y, 13, 5, "#fff3aaa0", 1);
    }
    const near = close3();
    for (const o of spots2()) {
      const active = near?.label === o.label;
      if (active || o.priority) api2.marker(g2, o.x, yTag(o), o.label, active);
      else oval7(g2, o.x, yTag(o) + sin4(4 * t) * 3, 5, 5, paper, 1.4);
    }
    g2.restore();
  }
  return {
    get reading() {
      return !!s.photo && still < 4;
    },
    get guidancePaused() {
      return !!s.final && (s.final < 2 || s.final >= 20) || s.n === 5 && s.lift > 0 && s.lift < 1.12;
    },
    get environment() {
      return s.home ? "entry" : s.n < 3 ? "lane" : "room";
    },
    get scene() {
      return s.n;
    },
    get title() {
      return titles3[s.n];
    },
    get task() {
      return task();
    },
    get action() {
      return s.held ? "放手" : s.photo ? s.cursor === 2 ? "合上" : s.cursor ? "選右邊" : "選左邊" : close3()?.label || (best() ? "走近" : "看看");
    },
    get hint() {
      if (s.held) return "點左邊「靠牆讓路」或點木門再往右推。控制桿可推到框內再放手。";
      if (s.photo) return "比較兩件綠衣。點右相找出分別，或點「合上相簿」。控制桿向下可選合上。";
      const o = best();
      if (!o) return s.n === 5 ? "等兩人把雪櫃抬起。" : "望向門外，看看誰還扶着雪櫃。";
      return (o.x < 480 ? "往左邊" : o.x > 550 ? "往右邊" : "走到門口") + "「" + o.label + "」。點一下標記便會走過去。";
    },
    snapshot() {
      return structuredClone(s);
    },
    tick,
    tap,
    act: act2,
    draw: draw3,
    guide: guide3,
    replayState() {
      return { ...structuredClone(s), n: 5, x: 471, y: 412, d: -1, lift: 1.3, final: 0, view: 0, fan: false, called: false, revealed: false, pair: true, lead: true, clear: true };
    }
  };
}

// v17/treasure.js
var { sin: sin5, cos: cos5, abs: abs4, hypot: hypot4, min: min4, max: max4 } = Math;
var clamp5 = (n, a, b) => min4(b, max4(a, n));
var ink9 = "#412e27";
var red2 = "#ce4a36";
var teal = "#317367";
var cream3 = "#fff2ce";
var navy2 = "#38567b";
var rooms = ["客廳", "廚房", "庭院", "樓上", "玄關"];
var places = ["", "雪櫃旁的紙盒", "樹下的泥土", "被褥櫃"];
var symbols = ["箭嘴", "圓圈", "匙形"];
var names4 = ["", "誰拿了我的玩具？", "妹妹找不到的地方", "蠟筆藏寶圖", "誰看得懂？", "意外的收穫", "誰拿着車匙？"];
function at3(g2, x, y, k, f) {
  g2.save();
  g2.translate(x, y);
  g2.scale(k, k);
  f();
  g2.restore();
}
function toy2(g2, x, y, id, k = 1) {
  at3(g2, x, y, k, () => {
    if (id === 1) {
      path3(g2, "M-38 -6L-31 -16L-21 -17L-10 -32L14 -33L24 -18L36 -15L41 -2L31 3H-35Z", "#efba36", 2.3);
      path3(g2, "M-14 -18L-8 -28H0V-18ZM6 -28L13 -29L20 -18H6Z", "#a9d1dd", 1.4);
      for (let u of [-22, 24]) {
        oval5(g2, u, 1, 10, 10, ink9);
        oval5(g2, u, 1, 5, 5, cream3);
      }
      oval5(g2, 34, -10, 4, 4, cream3, 1);
    } else {
      path3(g2, "M-16 -2V-32L-27 -23L-31 -38L-18 -48L16 -48L30 -37L26 -23L16 -34L17 -3L4 -2L1 -20L-5 -1Z", "#427ba5", 2);
      rect(g2, -16, -68, 32, 24, 6, "#da5544", 2);
      path3(g2, "M-17 -64L-26 -73L-20 -54H20L25 -74L12 -62Z", "#ffce52");
      path3(g2, "M-12 -57L-5 -52L-11 -51ZM12 -57L6 -52L12 -51Z", ink9);
      path3(g2, "M-15 -40L0 -35L15 -40L1 -25Z", "#ffce52");
      for (let u of [-13, 12]) rect(g2, u - 9, -10, 19, 11, 3, red2, 2);
    }
  });
}
function key(g2, x, y, k = 1) {
  at3(g2, x, y, k, () => {
    g2.rotate(0.41);
    path3(g2, "M-6 -14L-7 19L-3 24L4 19L1 16L5 12L1 9L5 5L4 -14Z", "#b8bdbf", 2);
    rect(g2, -13, -33, 26, 22, 6, "#434857", 2);
    oval5(g2, 0, -27, 5, 2.6, cream3);
    oval5(g2, 13, -33, 14, 12, "#ffeeac80", 2);
    oval5(g2, 25, -31, 7, 9, red2, 1.5);
  });
}
function roomArt(g2, api2, s, t) {
  const n = s.room;
  if (n === 0) {
    api2.bg(g2, "tatami");
    return;
  }
  if (n === 4) {
    api2.bg(g2, "entry");
    return;
  }
  if (n === 2) {
    api2.bg(g2, "park");
    for (let i = 0; i < 8; i++) {
      oval5(g2, i * 132, 348, 92, 30, "#77934c");
      oval5(g2, i * 132, 336, 82, 26, "#91ae57");
    }
    path3(g2, "M0 355Q202 331 391 368T960 336V540H0Z", "#c1cb74", 1.5, "#82975c");
    path3(g2, "M0 379Q248 411 446 380T960 414V540H0Z", "#e6c788", 1.4, "#b59865");
    path3(g2, "M565 383Q637 325 612 212L566 122L600 108L643 184L703 94L727 118Q637 208 677 332L726 372L668 356L641 386L634 363Z", "#9c7552", 2);
    path3(g2, "M581 375Q631 314 618 223L634 302L644 219L661 350L641 382L634 362Z", "#7e5d47", 0);
    for (let [x, y] of [[483, 81], [790, 57], [710, 89], [591, 74], [669, 29]]) {
      oval5(g2, x, y, 125, 90, "#678747", 1);
      oval5(g2, x - 14, y - 23, 114, 88, "#84a451");
      oval5(g2, x - 6, y - 39, 100, 64, "#9fbc68");
    }
    for (let i = 0; i < 25; i++) {
      let x = i * 39, y = 387 + sin5(i * 57) * 20;
      path3(g2, "M" + x + " " + y + "l-4 -10l8 8l3 -12", null, 2, "#8eac62");
    }
    oval5(g2, 616, 391, 75, 17, "#b58a59");
    if (s.hide === 2 && !s.got) path3(g2, "M559 387Q582 353 625 359Q655 362 679 389Q620 402 559 387", "#bf9768", 1.8, "#815a42");
    return;
  }
  path3(g2, "M0 0H960V540H0Z", n === 1 ? "#ffefcb" : "#eed8a5", 0);
  rect(g2, -5, 335, 975, 225, 0, n === 1 ? "#dfb37c" : "#c9c182");
  for (let i = 0; i < 7; i++) {
    const x = i * 160;
    path3(g2, "M" + x + " 335l" + (x - 480) * 0.35 + " 215", null, 1.3, "#866e495a");
  }
  for (let y of [337, 378, 429, 495]) path3(g2, "M0 " + y + "h960", null, 1.3, "#88604477");
  rect(g2, 0, 309, 960, 25, 0, "#ae7949", 2);
  rect(g2, 16, 33, 179, 306, 0, "#885842", 2);
  rect(g2, 29, 42, 151, 293, 0, "#85999e", 2);
  rect(g2, 36, 44, 134, 238, 0, "#c8decf", 1);
  if (n === 1) {
    rect(g2, 206, 54, 382, 185, 3, "#b2d1cf", 2);
    for (let i = 0; i < 7; i++) {
      rect(g2, 215 + i * 53, 62, 47, 136, 0, i % 2 ? "#e7f4e5" : "#d8eada", 1);
    }
    rect(g2, 195, 224, 425, 119, 2, "#df9b68", 2);
    for (let i = 0; i < 3; i++) {
      rect(g2, 208 + i * 126, 238, 113, 95, 1, "#ecc190", 1);
      rect(g2, 240 + i * 126, 245, 48, 6, 3, "#99664b", 1);
    }
    rect(g2, 193, 207, 428, 26, 4, "#c7d8cf", 2);
    path3(g2, "M264 207v-52q2 -22 35 -15v15h-10v-6h-14v58Z", "#a7b7b7", 2);
    for (let i = 0; i < 4; i++) {
      rect(g2, 365 + i * 37, 167 - i % 2 * 13, 31, 40 + i % 2 * 13, 6, ["#eac254", "#d18363", "#99a86b", "#fbf3cd"][i], 1.6);
      oval5(g2, 380 + i * 37, 167 - i % 2 * 13, 16, 4, cream3, 1.5);
    }
    rect(g2, 631, 28, 237, 323, 12, "#a5b9b9", 2);
    rect(g2, 640, 31, 215, 315, 10, "#e2e7d6", 2);
    rect(g2, 640, 141, 216, 8, 2, "#8b9e9d", 2);
    for (let y of [70, 174]) rect(g2, 653, y, 12, 54, 5, "#94b7ad", 1.8);
    at3(g2, 746, 207, 0.8, () => {
      g2.rotate(-0.11);
      rect(g2, -42, -46, 84, 94, 0, cream3, 1.3);
      oval5(g2, -7, -39, 8, 7, red2, 1.4);
      txt(g2, "牛奶", 0, -3, 19);
      txt(g2, "雞蛋", 2, 24, 18);
    });
    path3(g2, "M452 306L507 289L609 293L569 309Z", "#ac7749", 2);
    path3(g2, "M569 309L609 293V365L566 384Z", "#bc8c58", 2);
    rect(g2, 452, 305, 117, 79, 1, "#dbad6b", 2);
    txt(g2, "みかん", 510, 357, 19, "#a14a32");
    if (s.hide === 1 && !s.got) {
      if (s.item === 1) {
        rect(g2, 465, 299, 62, 8, 3, "#f6bc37", 1.5);
        oval5(g2, 480, 301, 6, 6, ink9);
      } else toy2(g2, 543, 335, 2, 0.75);
      path3(g2, s.item === 1 ? "M452 300L508 284L606 288L576 306Z" : "M452 301L508 272L606 281L576 292Z", "#e8bf84", 2);
      if (s.item === 2) rect(g2, 454, 306, 110, 34, 0, "#dbad6b");
    }
  } else {
    rect(g2, 224, 0, 674, 342, 0, "#986341", 3);
    rect(g2, 251, 19, 618, 302, 0, "#765342", 2);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) {
      let x = 475 + i % 2 * 12, y = 275 - i * 39 - j * 150;
      rect(g2, x, y, 349, 50, 24, ["#98bfc4", "#f2d9af", "#e7a696", "#e9d3a6"][(i + j) % 4], 2);
      for (let l = 0; l < 7; l++) oval5(g2, x + 36 + l * 46, y + 21, 6, 6, "#fff9dc80");
      path3(g2, "M" + (x + 297) + " " + (y + 36) + "q24 -14 32 -9", null, 1.7);
    }
    if (s.hide === 3 && !s.got && !s.buried) {
      path3(g2, "M514 277Q560 270 606 257Q661 249 702 267L767 271Q718 294 620 288Z", "#f2d9af", 2);
      if (s.item === 1) {
        path3(g2, "M610 276L636 265H674L684 278Z", "#f2bf40", 2);
        oval5(g2, 669, 278, 6, 6, ink9);
      } else path3(g2, "M663 278L646 255L652 249L673 274Z", "#ce5146", 1.8);
    } else if (s.visited.includes(3)) path3(g2, "M602 267Q623 272 641 268T693 269", null, 1.7, "#b28765");
    rect(g2, 244, 162, 638, 17, 0, "#c18955", 2);
    rect(g2, 243, 0, 226, 333, 0, "#edd4ac", 2);
    oval5(g2, 444, 161, 11, 15, "#694432", 2);
    rect(g2, 305, 320, 100, 45, 7, "#ae7265", 2);
    rect(g2, 295, 303, 117, 27, 5, "#c48d7a", 2);
  }
}
function scribble(g2, m, x, y, k) {
  at3(g2, x, y, k, () => {
    g2.rotate(-0.12);
    for (let n = 0; n < 2; n++) {
      let d = ["M-25 21L24 -14L3 -13M23 -14L18 9", "M-2 -21C-43 -25 -26 24 -2 21C35 24 29 -22 -7 -23", "M-3 4C-43 2 -37 -33 -13 -24Q8 -19 -3 3L23 22L29 15M17 17L21 10"][m];
      path3(g2, d, null, 3.3, n ? "#cb4935c9" : "#c37746");
      g2.translate(2, -1);
    }
  });
}
var blocks2 = [[1, 257, 287], [3, 459, 169], [2, 670, 288], [0, 461, 320]];
var findBlock = (i) => blocks2.find((b) => b[0] === i);
function paper2(g2, s, t, cursor, drag) {
  rect(g2, 0, 0, 960, 540, 0, "#281b1988");
  path3(g2, "M131 82L792 74L837 93L820 464L120 481Z", "#a56b44", 2);
  path3(g2, "M123 75L789 67L828 85L812 461L115 472Z", "#fff5cf", 2);
  for (let i = 0; i < 13; i++) path3(g2, "M129 " + (96 + 28 * i) + "l675 -9", null, 1, "#8cb9c13b");
  txt(g2, "小新的秘密地圖", 159, 113, 24, ink9, 900, "left");
  txt(g2, drag?.moved ? drag.end ? "放手可標記終點　" + rooms[drag.end] : "塗鴉　連到房間可加箭嘴" : s.dots.length ? "家人看紅色記號，不看藍色塗鴉" : "點房間加記號，或拖動塗鴉", 779, 111, 18, teal, 700, "right");
  for (const [r, x, y] of blocks2) {
    let active = r === (drag?.moved ? drag.end : cursor);
    if (r === 0) {
      path3(g2, "M374 266L545 263L548 362L370 367Z", "#e6c88e80", 2.5, teal);
      txt(g2, "兩邊之間", x, y + 5, 18);
    } else {
      rect(g2, x - 82, y - 43, 164, r === 3 ? 102 : 122, 12, active ? "#ffdf8c8c" : "#fff9db99", active ? 3 : 1.5);
      txt(g2, rooms[r] + (s.visited.includes(r) ? "" : " ？"), x, y - 16, 19, navy2);
      if (r === 1) {
        rect(g2, x - 36, y, 32, 50, 4, "#c6d9c9", 1.5);
        path3(g2, "M" + (x - 36) + " " + (y + 21) + "h32", null, 2);
      }
      if (r === 3) for (let j = 0; j < 3; j++) rect(g2, x - 59, y + 2 + 11 * j, 60, 13, 6, j === 1 ? "#da957d" : "#99bac2", 1.4);
      if (r === 2) {
        rect(g2, x - 32, y + 16, 9, 30, 0, "#a17447", 1.8);
        oval5(g2, x - 27, y + 7, 24, 22, "#a2c468", 1.7);
      }
    }
    if (active) path3(g2, "M" + (x - 67) + " " + (y - 32) + "l-10 5l2 -13", null, 4, red2);
  }
  for (let [i, m] of s.dots.entries()) {
    let [, x, y] = findBlock(m.r);
    scribble(g2, m.pen, x + (m.r ? 37 : 0), y + (m.r ? 24 : 24), 0.91);
    txt(g2, String(i + 1), x + 59, y + 48, 15, red2);
  }
  if (s.line.length > 1) {
    g2.beginPath();
    for (let p2 of s.line) g2.lineTo(...p2);
    g2.strokeStyle = "#305586b8";
    g2.lineWidth = 3.1;
    g2.stroke();
  }
  if (drag?.moved && drag.end) {
    const [, x, y] = findBlock(drag.end);
    g2.save();
    g2.globalAlpha = 0.68;
    scribble(g2, 0, x + 37, y + 22, 0.9);
    g2.restore();
  }
  for (let [x, k, v] of [[220, "擦一筆", 0], [371, "給小白看", 1], [523, "改藏玩具", 3], [680, "畫好了", 2]]) {
    rect(g2, x - 69, 380, 138, 55, 10, v === 2 ? "#ffdb66" : "#fffbe9", 2);
    txt(g2, k, x, 416, 21);
  }
}
function create4(api2, save2) {
  const s = { n: 1, room: 0, x: 474, y: 427, dir: -1, item: 0, trial: 0, hide: 0, visited: [0], dots: [], line: [], finds: [], board: false, reader: "", got: false, ending: 0, walked: 0, heldHigh: false, buried: false, known: [], reads: [], ...save2 };
  const progress3 = (key2) => {
    if (!s.known.includes(key2)) {
      s.known.push(key2);
      api2.progress?.();
    }
    api2.save();
  };
  if (s.n === 4 && s.reader && !s.review) s.plan = s.plan || 2.1;
  let t = 0, goal = null, walking = 0, flash2 = 0, cursor = s.hide || 1, wait = 0, drag = null, peep = 0, done = false, showToy = 0, watching = 0, react = 0;
  const item = () => s.item === 1 ? "小車" : "機械人", dad = () => s.reader === "爸", who = () => dad() ? "廣志" : "美冴";
  const misread = () => s.reader && !s.checked && (s.target !== s.hide || s.what !== "box");
  const mood2 = () => api2.music(s.ending ? "quiet" : misread() ? "daily" : ["", "calm", "warm", "quiet", "warm", "mystery", "warm"][s.n]);
  mood2();
  function stage(n) {
    s.n = n;
    goal = null;
    walking = 0;
    progress3("stage" + n);
    mood2();
  }
  function go(r, x = 210) {
    s.room = r;
    s.x = x;
    s.y = 415;
    s.dir = x > 510 ? -1 : 1;
    goal = null;
    if (!s.visited.includes(r)) {
      s.visited.push(r);
      progress3("room" + r);
    }
    if (s.n === 5 && r === s.target) progress3("target" + r + s.what);
    api2.fx(r === 2 ? "grass" : "wood");
    flash2 = 0.22;
    api2.save();
  }
  function interpret() {
    const m = s.dots.at(-1), both = s.dots.length === 2, actual = m.r || s.dots[0].r;
    let where = actual || 1, what = "box";
    if (dad() && m.pen !== 0 && !both) {
      where = m.pen === 1 ? 1 : 3;
      what = m.pen === 1 ? "cup" : "scoop";
    } else if (!actual) {
      where = dad() ? 3 : 1;
      what = dad() ? "scoop" : "cup";
    } else if (s.watch && s.hide === 2 && where !== 2 && s.reader === "媽") {
      where = 2;
    }
    if (dad() && !s.buried && where === 3 && s.hide === 3 && what === "scoop") what = "box";
    return { where, what };
  }
  function destination() {
    const { where, what } = interpret();
    return what === "cup" ? "廚房的杯" : what === "scoop" ? "樓上的針線盒" : places[where];
  }
  function task() {
    if (s.ending) return "大家可以出門了";
    if (s.board) return s.dots.length ? "再加一個記號，或按「畫好了」" : "點選房間，標上你選的圖案";
    if (s.review) return "跟去看看，或叫住他們改圖";
    if (s.n === 1 && s.heldHigh) return "踮腳夠不到，點高架拿回玩具";
    if (s.n === 1) return s.item ? "試放玩具，或者直接找地方藏起來" : "挑一件玩具，別讓小葵拿走";
    if (s.n === 2) return s.room === 0 ? "到廚房、樓上或庭院找個秘密角落" : s.room === 4 ? "回到客廳找地方藏玩具" : "找地方藏好" + item() + "，也可回客廳再挑";
    if (s.n === 3) return s.dots.length ? "可改地圖，也可交出原圖" : "找蠟筆畫圖，或把玩具取回另藏";
    if (s.n === 4) return s.room ? "取出寶藏，或回客廳拿地圖給家人" : s.reader ? who() + "正走向" + destination() : "給爸爸或媽媽看地圖，幫忙找車匙";
    if (s.n === 5 && s.checked) return s.room === s.hide ? "點藏處讓他們看看真正的寶藏" : s.room === 0 ? "可改圖、換人看，或去玄關" : "點「我帶路」，或回客廳改圖";
    if (s.n === 5) return s.room === 0 ? "可換人看圖，或到" + rooms[s.hide] + "帶路" : s.room === s.target ? "看看" + who() + "發現甚麼，或自己揭曉" : "到" + rooms[s.target] + "找" + who() + "，或自己帶路";
    return s.room === 4 ? "看看媽媽手上拿着甚麼" : "車匙呢？到玄關看看媽媽";
  }
  function hint() {
    if (s.board) return "點房間加紅色記號。拖線後選「改成箭嘴」，家人才會跟着終點走。";
    if (s.review) return "點「跟去看看」便能搜查。要改圖可先叫住他們。";
    if (s.heldHigh) return "點高架拿回玩具，或找小白幫忙。";
    if (s.n === 1) return s.item ? "按「藏起來」，或試試矮櫃和高架。" : "點黃色小車或藍色機械人。";
    if (s.n === 2) return s.room === 0 ? "點左邊的廚房、中間的樓梯或右邊的庭院。" : "按紙盒、樹下或被褥櫃，按「藏在這裏」。";
    if (s.n === 3) return "點" + (s.dots.length ? "「改地圖」" : "「拿蠟筆」") + "畫藏寶圖，也可到原處把玩具取回另藏。";
    if (s.n === 4) return s.room ? "回客廳給父母看圖，或直接揭曉玩具。" : "爸爸先看形狀，媽媽先看房間。也可直接到玄關。";
    if (s.n === 5) return "回客廳可改圖。玩具一直藏在" + places[s.hide] + "，車匙就在玄關。";
    return "回到客廳，走到後面的玄關，指出媽媽握着的車匙。";
  }
  function spots2() {
    const p2 = [], r = s.room, n = s.n;
    const add = (key2, label, x, y, top2, body = 0) => p2.push({ key: key2, label, x, y, top: top2, body });
    if (r === 0) {
      if (n === 1) {
        if (s.heldHigh) {
          add("high", "取回", 799, 356, 126, 167);
          add("doghelp", "叫小白", 546, 428, 316, 90);
          return p2;
        }
        if (s.item !== 1) add("car", "小車", 236, 436, 355, 53);
        if (s.item !== 2) add("bot", "機械人", 378, 406, 303, 83);
        if (s.item) {
          add("low", "矮櫃", 644, 373, 215, 96);
          add("high", "高架", 799, 356, 136, 139);
          add("hide", "藏起來", 515, 457, 333, 72);
        }
      } else {
        if (n < 6) {
          add("r1", "廚房", 99, 374, 217, 141);
          add("r3", "上樓", 363, 354, 167, 145);
          add("r2", "庭院", 855, 367, 219, 130);
        }
        if (n >= 4) {
          add("r4", "玄關", n === 6 ? 355 : 497, 370, n === 6 ? 168 : 258, 83);
          if (n < 6) {
            add("father", "給爸爸看", 232, 423, 132, 245);
            add("mother", "給媽媽看", 692, 405, 113, 245);
          } else if (!s.call) add("call", "叫爸爸", 651, 425, 142, 248);
        }
        if (n === 2) add("swap", "換玩具", 555, 428, 240, 120);
        if (n === 3 || n === 4 || n === 5) add("map", s.dots.length ? "改地圖" : "拿蠟筆", 594, 454, 361, 69);
      }
    } else {
      add("r0", r === 3 ? "下樓" : "回客廳", 109, 372, 224, 127);
      if (r === 4) {
        add("keys", "看她的手", 661, 423, 161, 248);
        if (!s.call) add("call", "叫爸爸", 312, 387, 263, 113);
        add("rack", "鞋櫃", 442, 432, 324, 80);
      } else {
        const px = [0, 511, 616, 693][r];
        const names6 = ["", "紙盒", "樹下", "被褥櫃"];
        if (n === 2 || s.hide === r && !s.got || n === 5 && s.target === r && s.what === "box" && !s.checked)
          add("box", n === 2 ? names6[r] : r === s.hide ? n === 3 ? "取回" : n === 5 && s.target === r && s.what === "box" && !s.checked ? "一起打開" : "揭曉" : "找一找", px, 407, r === 3 ? 206 : 296, 95);
        if (n === 3) add("map", s.dots.length ? "改地圖" : "拿蠟筆", 271, 443, 358, 77);
        if (n === 5 && !s.checked && s.target === r && s.what !== "box") add("search", s.what === "cup" ? "看看杯底" : "針線盒", 360, 381, 191, 147);
        else if (r === 1) add("fridge", s.chill ? "關雪櫃" : "開雪櫃", 764, 362, 127, 188);
        else if (r === 2) add("dog", s.watch ? "放小白玩" : "請小白守着", s.watch ? 495 : 360, 393, 253, 113);
        else add("cloth", s.hide === 3 && n === 3 ? s.buried ? "露出一角" : "推好被褥" : "翻被褥", 359, 370, 216, 102);
        if (n === 5 && s.checked && s.hide !== r) add("guide", "我帶路", 769, 441, 349);
        if (n === 5 && !s.checked && s.target === r && r !== s.hide) add("guide", "說出藏處", 770, 437, 350);
      }
    }
    return p2;
  }
  function guide3() {
    if (s.ending) return;
    if (s.board) {
      if (s.dots.length) return { x: 667, y: 405, label: "畫好了" };
      const [, x, y] = findBlock(s.hide);
      return { x, y, label: "點這個房間" };
    }
    if (s.review) return { x: 651, y: 359, label: "跟去看看" };
    const n = s.n, r = s.room;
    const key2 = n === 1 ? s.heldHigh ? "high" : s.item ? "hide" : "car" : n === 2 ? r ? "box" : "r1" : n === 3 ? "map" : n === 4 ? r ? "r0" : s.reader ? "r" + s.target : "father" : n === 5 ? r === s.hide && (s.checked || s.target !== r) ? "box" : s.checked ? r ? "guide" : "map" : r === s.target ? s.what === "box" ? "box" : "search" : r ? "r0" : "r" + s.target : r === 4 ? "keys" : r ? "r0" : "r4";
    const o = spots2().find((v) => v.key === key2);
    return o && { x: o.x, y: o.top, label: o.label };
  }
  function finish3() {
    if (s.ending) return;
    s.ending = 2.9;
    s.early = !s.got;
    stage(6);
    api2.music("quiet");
    api2.fx("key");
    api2.say(s.call ? "咦？搵咗咁耐，一直都喺你手上！" : "嗱！齊人就快啲出門啦。", 2.8, s.call ? "廣志" : "美冴");
  }
  function showBoard() {
    s.board = true;
    s.review = false;
    cursor = s.hide;
    s.reader = "";
    s.checked = false;
    s.what = "";
    s.target = 0;
    peep = 0;
    stage(3);
    api2.fx("rustle");
  }
  function placeMark(r, i) {
    cursor = r;
    s.dots = s.dots.filter((d) => d.r !== r);
    s.dots.push({ r, pen: i });
    s.dots = s.dots.slice(-2);
    api2.fx("pencil");
    progress3("mark" + r + i);
    api2.say(symbols[i] + "畫好了。" + (s.dots.length === 2 ? "第二個記號是終點。" : "還可以加一個地標。"), 2);
  }
  function stamp4(r) {
    cursor = r;
    api2.choose("在" + (r ? rooms[r] : "兩間房之間") + "畫甚麼？", [["箭嘴", "位置很清楚"], ["圓圈", "會不會是一隻杯？"], ["匙形", "好像藏了車匙"], ["不畫了", "保留原圖"]], (i) => {
      if (i === 3) return;
      placeMark(r, i);
    });
  }
  function tool(i) {
    if (i === 0) {
      if (s.line.length) s.line = [];
      else s.dots.pop();
      api2.fx("rustle");
      api2.save();
      return;
    }
    if (i === 1) {
      progress3("sniff");
      peep = 1.9;
      api2.fx("bark");
      api2.say("小白只聞到蠟筆的味道。", 1.8);
      return;
    }
    if (i === 3) {
      api2.choose("要到" + places[s.hide] + "取回" + item() + "嗎？", [["改藏玩具", "保留這張圖，換個藏處"], ["繼續畫", "不動玩具"]], (n) => {
        if (n) return;
        s.board = false;
        go(s.hide, 330);
        s.hide = 0;
        s.watch = false;
        s.buried = false;
        stage(2);
        api2.say("攞返喇。幅圖唔改都得！", 2.5, "小新");
      });
      return;
    }
    if (!s.dots.length) {
      api2.say("先點一個房間，畫上記號。");
      return;
    }
    s.board = false;
    go(0, 538);
    stage(4);
    peep = s.pirate ? 0 : -1.45;
    s.pirate = true;
    api2.fx("whistle");
    api2.say("小新！出門喇，見唔見車匙呀？", 3, "美冴");
  }
  function boardMenu() {
    api2.choose("藏寶圖", [["畫在這裏", cursor ? rooms[cursor] : "兩間房之間"], ["擦一筆", "先擦線，再擦圖案"], ["改藏或試看"], ["畫好了", "拿給家人"]], (i) => {
      if (i === 2) return api2.choose("地圖與玩具", [["改藏玩具"], ["給小白看"], ["返回"]], (n) => {
        if (n !== 2) tool(n === 0 ? 3 : 1);
      });
      if (i === 0) stamp4(cursor);
      else tool(i - 1);
    });
  }
  function lead() {
    s.checked = true;
    s.got = true;
    s.lastFound = "";
    stage(6);
    api2.fx("ting");
    api2.say("係我嘅" + item() + "呀！邊個話係車匙啫？", 3.2, "小新");
  }
  function investigate() {
    if (s.what === "box" && s.room === s.hide) return lead();
    s.checked = true;
    api2.music("quiet");
    const f = s.what === "cup" ? "杯底的硬幣" : s.what === "scoop" ? "耳挖" : s.room === 1 ? "私己錢" : s.room === 2 ? "小白的骨頭" : "私己錢";
    const again = s.finds.includes(f);
    if (!again) s.finds.push(f);
    s.lastFound = f;
    react = again ? 0.6 : 2.45;
    progress3("find" + f);
    api2.fx(f === "私己錢" ? "paper" : "ting");
    api2.say(again ? "又係呢度？幅圖係咪要改一改呀？" : f === "私己錢" ? "呢筆錢……係留嚟幫屋企買餸㗎！" : f === "耳挖" ? "咁似車匙，原來係我支耳挖！" : "咦？搵到" + f + "喎！", 3.2, f === "私己錢" ? "廣志" : who());
  }
  function use(k) {
    if (s.ending || !k) return;
    walking = 0;
    goal = null;
    api2.fx("sock");
    if (k.startsWith("r") && k.length === 2) {
      let r = +k[1];
      if (r === 4) stage(6);
      else if (s.n === 4 && s.reader) stage(5);
      go(r, r ? 210 : [0, 176, 763, 377, 454][s.room]);
      return;
    }
    if (s.heldHigh && (k === "high" || k === "doghelp")) {
      s.heldHigh = false;
      s.timer = 0;
      s.trial = 0;
      if (k === "doghelp") {
        watching = 1.65;
        api2.fx("bark");
        api2.say("小白頂一頂就夠高喇！", 2, "小新");
      } else {
        api2.fx("snap");
        api2.say("再高啲，點知真係攞得返！", 2, "小新");
      }
      progress3("recover");
      return;
    }
    if (k === "car" || k === "bot") {
      s.item = k === "car" ? 1 : 2;
      s.trial = 0;
      s.timer = 0;
      showToy = 0.75;
      progress3(k);
      api2.fx(k === "car" ? "wheel" : "snap");
      api2.say(s.item === 1 ? "妹妹，架車借我玩一陣好唔好？" : "你玩架車啦！呢個畀我。", 2.5, "小新");
    }
    if (k === "low" || k === "high") {
      s.trial = k === "low" ? 1 : 2;
      s.heldHigh = k === "high";
      s.timer = 1.75;
      showToy = 0;
      progress3(k);
      api2.fx(s.item === 1 ? "wheel" : "knock");
      api2.say(s.trial === 2 ? "糟糕，我自己都攞唔到！" : s.item === 1 ? "架車自己碌返落嚟喎！" : "個頭露咗出嚟，小葵見到喇！");
    }
    if (k === "hide") {
      showToy = 0;
      watching = 0;
      stage(2);
      s.timer = 0;
      api2.say("有冇一個淨係我識去嘅地方呢？");
    }
    if (k === "swap") {
      s.item = 3 - s.item;
      progress3("swap" + s.item);
      api2.say("換咗" + item() + "，另一件畀妹妹玩。");
    }
    if (k === "box") {
      if (s.n === 2) {
        api2.choose("把" + item() + "藏在" + places[s.room] + "？", [["藏在這裏", "記住附近的地標"], ["再找找", "可以隨時回來"]], (i) => {
          if (i) return;
          s.hide = s.room;
          s.buried = false;
          s.x = [0, 412, 726, 562][s.room];
          s.dir = s.room === 2 ? -1 : 1;
          s.chill = false;
          progress3("hide" + s.hide);
          api2.fx(s.room === 2 ? "grass" : "rustle");
          stage(3);
          api2.say(s.dots.length ? "換咗地方。改地圖，定借舊圖整蠱佢哋？" : "嘿，連我都差啲搵唔返！畫低先。", 3, "小新");
        });
      } else if (s.n === 3) {
        s.hide = 0;
        s.watch = false;
        s.buried = false;
        stage(2);
        api2.say(s.dots.length ? "舊圖仲喺度，想藏去邊？" : "換一處藏吧。");
      } else if (s.n === 5 && s.target === s.room && s.what === "box" && !s.checked) investigate();
      else lead();
    }
    if (k === "fridge") {
      s.chill = !s.chill;
      progress3("cold");
      api2.fx("squeak");
      api2.say(s.chill ? "如果機械人變咗雪條……" : "好凍，閂返門先。");
    }
    if (k === "dog") {
      s.watch = !s.watch;
      watching = s.watch ? 2 : 0;
      progress3("watch");
      api2.fx("bark");
      api2.say(s.watch ? "媽媽正望向小白。她也許會猜中。" : "小白跑開了。現在只剩地圖的提示。");
    }
    if (k === "cloth" && s.hide === 3 && s.n === 3) {
      s.buried = !s.buried;
      progress3("fold");
      api2.fx("cloth");
      api2.say(s.buried ? "推平被褥，爸爸就看不見了。" : "露出一角，爸爸會不會發現？");
      return;
    }
    if (k === "cloth") {
      s.bed = !s.bed;
      api2.fx("cloth");
      api2.say(s.bed ? "咦，呢對係爸爸嘅襪……好臭！" : "執好先，唔好畀人發現。");
    }
    if (k === "map") showBoard();
    if (k === "father" || k === "mother") {
      s.reader = k === "father" ? "爸" : "媽";
      s.checked = false;
      s.review = true;
      s.lastFound = "";
      peep = 0;
      react = 0;
      const { where, what } = interpret();
      s.target = where;
      s.what = what;
      s.plan = 4;
      const code = s.reader + where + what;
      s.again = s.reads.includes(code);
      if (!s.again) s.reads.push(code);
      stage(4);
      progress3("read" + code);
      api2.fx("paper");
      api2.say(s.again ? "又係呢個地方？今次信多你一次。" : reason(), 3.5, who());
    }
    if (k === "search") investigate();
    if (k === "guide") {
      go(s.hide, 278);
      s.checked = true;
      mood2();
      progress3("lead");
      api2.say("你帶路吧，我不再猜了。", 2, who());
    }
    if (k === "rack") {
      s.shoe = true;
      progress3("rack");
      api2.say("沒有車匙。剛才的金屬聲好像隨着媽媽移動。");
      api2.fx("key");
    }
    if (k === "call") {
      s.call = true;
      progress3("call");
      api2.say("爸爸行過來了，跟你一起望向媽媽。");
      api2.fx("wood");
    }
    if (k === "keys") finish3();
  }
  function reason() {
    if (s.what === "cup") return "畫咗個圈，一定係廚房隻杯！";
    if (s.what === "scoop") return "咁似支針，上樓搵針線盒先。";
    if (!dad() && s.watch && s.hide === 2 && s.dots.at(-1)?.r !== 2) return "小白守住棵樹，唔通……";
    if (dad() && s.hide === 3 && !s.buried && s.dots.length === 1 && s.dots[0].pen === 2) return "被褥有啲嘢凸出嚟！";
    return (s.dots.length === 2 ? "跟最後一筆，去" : "地圖畫嘅係") + destination() + "。";
  }
  function review(i) {
    s.review = false;
    if (i === 1) return showBoard();
    if (i === 2) {
      s.reader = "";
      s.target = 0;
      s.what = "";
      mood2();
      api2.save();
      api2.say("同一張圖，換個人又會點睇？", 2.1, "小新");
      return;
    }
    stage(5);
    go(s.target, 224);
    api2.say("跟着" + who() + "來到" + rooms[s.target] + "。一起看看。");
  }
  function nearest() {
    let p2 = spots2();
    return p2.sort((a, b) => hypot4(a.x - s.x, a.y - s.y) - hypot4(b.x - s.x, b.y - s.y))[0];
  }
  function tap(x, y) {
    if (s.ending) return;
    if (peep < 0) peep = 0;
    if (s.review) {
      if (y >= 318 && y <= 400 && x >= 221 && x <= 742) review(x < 396 ? 1 : x < 565 ? 2 : 0);
      return;
    }
    if (s.board) {
      if (y > 376) {
        let i = [220, 371, 680, 523].findIndex((v) => abs4(x - v) < 73);
        if (i >= 0 && y <= 450) tool(i);
        return;
      }
      if (x < 130 || x > 810 || y < 113) return;
      let b = blocks2.slice().sort((a, b2) => hypot4(a[1] - x, a[2] - y) - hypot4(b2[1] - x, b2[2] - y))[0];
      cursor = b[0];
      drag = { x, y, r: cursor, old: s.line, moved: false };
      return;
    }
    let list = spots2().map((p2) => [p2, min4(hypot4(x - p2.x, y - p2.top), hypot4(x - p2.x, y - clamp5(y, p2.y - p2.body, p2.y)))]);
    let best = list.sort((a, b) => a[1] - b[1])[0];
    goal = best && best[1] < 56 ? best[0] : { x: clamp5(x, 76, 881), y: clamp5(y, 355, 488) };
    if (s.n === 4 && s.reader && goal.key?.startsWith("r") && goal.key !== "r4") stageBeforeMoving();
  }
  function stageBeforeMoving() {
    let g2 = goal;
    stage(5);
    goal = g2;
  }
  function tick(dt, u, v) {
    t += dt;
    flash2 = max4(0, flash2 - dt);
    watching = max4(0, watching - dt);
    react = max4(0, react - dt);
    showToy = max4(0, showToy - dt);
    if (s.review) {
      s.plan = max4(0, s.plan - dt);
      return;
    }
    if (s.ending) {
      s.ending = max4(0.01, s.ending - dt);
      if (s.ending < 0.02 && !done) {
        done = true;
        const title = s.call ? "父子心照不宣" : s.early ? "一眼看穿" : "媽媽若無其事";
        api2.finish(title, (s.call ? "兩父子交換了一個眼神。" : "美冴一握緊手，車匙便響了。") + (s.got ? item() + "已經找回。" : item() + "還在" + places[s.hide] + "。") + (s.finds.length ? "意外找到" + s.finds.join("、") + "。" : ""));
      }
      return;
    }
    if (peep !== 0) peep = Math.sign(peep) * max4(0, abs4(peep) - dt);
    if (s.board) {
      if ((u || v) && wait <= 0) {
        let order = [1, 3, 2, 0], i = order.indexOf(cursor);
        cursor = order[(i + (u + v > 0 ? 1 : 3)) % 4];
        wait = 0.27;
        api2.fx("pencil");
      }
      wait = u || v ? wait - dt : 0;
      return;
    }
    if (s.timer > 0) {
      s.timer = max4(0, s.timer - dt);
      if (!s.timer && !s.heldHigh) {
        api2.fx("snap");
        api2.say("要快過小葵！攞返去第二度藏。", 2.4, "小新");
      }
    }
    if (u || v) {
      goal = null;
      peep = 0;
    }
    if (s.n === 4 && s.reader && !s.review && !goal) {
      s.plan = max4(0, s.plan - dt);
      if (!s.plan) {
        stage(5);
        go(s.target, 224);
        api2.say("地圖帶我們來到" + rooms[s.target] + "。一起看看吧。");
      }
    }
    if (goal) {
      let dx = goal.x - s.x, dy = goal.y - s.y, d = hypot4(dx, dy);
      if (d < max4(4, dt * 236)) {
        let k = goal.key;
        goal = null;
        walking = 0;
        use(k);
        return;
      }
      u = dx / d;
      v = dy / d;
    }
    walking = !!(u || v);
    if (u) s.dir = Math.sign(u);
    if (!goal && u && v) {
      if (abs4(u) > abs4(v)) v = 0;
      else u = 0;
    }
    s.x = clamp5(s.x + u * dt * 236, 76, 881);
    s.y = clamp5(s.y + v * dt * 182, 349, 492);
  }
  function draw3(g2) {
    const r = s.room, n = s.n;
    roomArt(g2, api2, s, t);
    let actors2 = [];
    const later2 = (y, f) => actors2.push([y, f]);
    if (r === 0 && n < 4) {
      let bx = n === 1 && s.timer > 0 ? 607 : s.item === 1 ? 308 : s.item ? 312 : 622;
      let by = n === 1 ? 441 : 417;
      if (s.item !== 1) toy2(g2, 237, 430, 1, 1.15);
      if (s.item !== 2) toy2(g2, 377, 413, 2, 1.13);
      if (n === 1 && s.item) {
        path3(g2, "M583 284L698 281V338L583 340Z", "#bb7850", 1.8);
        path3(g2, "M590 290L691 288V325L590 328Z", "#dca677", 1.5);
        path3(g2, "M631 300L655 299", null, 4, "#774431");
        path3(g2, "M746 184L847 181V193L746 198Z", "#c88a56", 1.9);
      }
      if (watching > 0 && n === 1) neighbour(g2, "dog", 717, 394, 75, t, { react: true, face: 1 });
      if (showToy > 0) {
        const k = 1 - showToy / 0.75;
        at3(g2, s.x + 34 * sin5(k * 3.14), s.y - 6 - 25 * k, 0.81, () => {
          g2.rotate(s.item === 2 ? -0.32 * sin5(k * 3.14) : 0);
          toy2(g2, 0, 0, s.item);
        });
      }
      if (n === 1 && s.item && (s.timer > 0 || s.heldHigh)) {
        let k = min4(1, 1.75 - s.timer);
        toy2(g2, 661 + 114 * (s.trial - 1) - (s.trial === 1 ? (s.item === 1 ? 105 : 54) * k : 0), s.trial === 2 ? 186 : 287 + 118 * k * k, s.item, 0.8);
      }
      later2(by, () => baby(g2, bx, by, 105, t, { joy: true, reach: 0.68 + sin5(t * 6) * 0.29, face: s.item ? 1 : -1, walk: s.timer > 0 }));
    }
    if (r === 0 && n >= 4) {
      let step = n === 4 && s.reader && !s.review ? clamp5((2.35 - s.plan) / 2.35, 0, 1) : 0;
      let target = [0, 111, 836, 374][s.target] || 400;
      if (n !== 6 || !s.call) {
        let dx = n === 6 ? 651 : 232 + (dad() ? step * (target - 232) : 0);
        later2(417, () => adult(g2, "dad", dx, 417, dad() && target < 230 ? -1 : 1, t, s.reader && dad() ? "look" : "", step > 0 && dad(), dad() && s.plan > 2.35));
      }
      if (n < 6) {
        let mx = 692 + (!dad() ? step * (target - 692) : 0);
        later2(391, () => api2.mom(g2, mx, 391, 251, !dad() && target > 692 ? 1 : -1, "idle"));
      }
    }
    if (r === 2) {
      later2(398, () => neighbour(g2, "dog", s.watch ? 495 : 358, 398, 86, t, { face: s.watch ? -1 : 1, react: s.watch }));
      if (watching && s.watch) later2(349, () => api2.mom(g2, 182, 349, 219, 1, "idle"));
    }
    if (r === 1 && s.chill) {
      rect(g2, 645, 152, 203, 191, 4, "#b0c8d3", 2);
      for (let i = 0; i < 3; i++) {
        rect(g2, 650, 201 + i * 54, 193, 8, 2, "#e4f8fa", 1);
        for (let j = 0; j < 3; j++) rect(g2, 665 + j * 51, 165 + i * 54, 38, 36, 7, ["#e7ce9b", "#a8c974", "#f39675"][(i + j) % 3], 1.6);
      }
      toy2(g2, 756, 249, 2, 0.78);
      path3(g2, "M849 152L897 128L900 356L849 342Z", "#e0ede0", 2);
    }
    if (r === 3 && s.bed) path3(g2, "M345 312L369 311L374 338L397 342Q403 351 394 359L348 359Z", "#a5bf82", 2);
    if (r === 1 && s.what === "cup") path3(g2, "M332 170H364V205H332ZM364 176Q390 177 365 194", "#fff7d9", 2);
    if (r === 4) {
      later2(422, () => {
        api2.mom(g2, 671, 422, 264, -1, s.ending ? "surprise" : "idle");
        if (!s.ending && t % 2.6 < 0.7) {
          const p2 = sin5(t % 2.6 / 0.7 * Math.PI);
          at3(g2, 641, 324, p2, () => path3(g2, "M0 -20L5 -5L19 0L5 5L0 19L-5 5L-19 0L-5 -5Z", "#fffacc", 1.5, "#b88525"));
        }
        key(g2, 623 + sin5(t * 3) * 3, 348, s.ending ? 1.63 : 0.61);
      });
      if (s.call) later2(393, () => adult(g2, "dad", 347, 393, 1, t, "look", false, !!s.ending));
      if (s.shoe) path3(g2, "M393 378Q428 371 459 381L457 392H392Z", "#588592", 2);
    } else if (n === 5 && r > 0 && (s.target === r || s.checked)) {
      let dx = s.what === "box" ? 423 : 493;
      later2(407, () => dad() ? adult(g2, "dad", dx, 407, s.what === "box" ? 1 : -1, t, "look", false, !s.checked) : api2.mom(g2, dx, 407, 246, 1, "idle"));
      if (s.checked && s.finds.length) {
        const item2 = s.lastFound || s.finds.at(-1);
        rect(g2, 415, 83, 226, 70, 11, cream3, 2);
        txt(g2, item2, 553, 124, 18);
        at3(g2, 456, 119, 1, () => {
          if (react && item2 === "耳挖") scribble(g2, 2, 0, 0, 0.95);
          if (react && item2 === "私己錢") {
            const p2 = sin5(react / 2.45 * Math.PI);
            at3(g2, 100 - 87 * p2, -13, 0.9, () => path3(g2, "M56 -14L-4 -12Q-31 -10 -25 -5Q-35 1 -25 2Q-29 9 -14 11L38 9Z", "#f1bd86", 1.8));
          }
          if (item2 === "私己錢") {
            g2.rotate(-0.2);
            rect(g2, -34, -15, 68, 30, 1, "#c2cc99", 2);
            oval5(g2, 17, 0, 8, 10, "#8e9b6c");
            txt(g2, "1000", -10, 3, 11);
          } else if (item2 === "耳挖") {
            path3(g2, "M-19 -21L20 19", null, 5, "#a67046");
            oval5(g2, -19, -21, 6, 4, "#cd945d", 1);
          } else if (item2.includes("骨")) path3(g2, "M-16 -6Q-29 -24 -26 -4Q-41 16 -16 8H16Q38 17 27 1Q31 -20 16 -6Z", "#fff", 2);
          else oval5(g2, 0, 0, 15, 15, "#d6b25e", 2);
        });
      }
    }
    if (n === 3 || (n === 4 || n === 5) && r === 0) icon(g2, 2, r ? 271 : 594, r ? 423 : 444, 0.75, t);
    later2(s.y, () => {
      let raised = n === 1 && s.timer > 0 && s.trial === 2;
      let x = s.x, y = s.y - (raised ? abs4(sin5(t * 8)) * 13 : 0);
      api2.kid(g2, x, y, 139, s.dir, walking, s.ending ? "surprise" : n === 3 || s.got ? "grin" : "smile");
      if (s.item && (n === 2 || n === 1 && !s.timer && !s.heldHigh && !showToy || s.got)) toy2(g2, x + s.dir * 36, y - 30, s.item, 0.63);
    });
    actors2.sort((a, b) => a[0] - b[0]).forEach((p2) => p2[1]());
    if (s.ending) {
      rect(g2, 381, 105, 205, 110, 18, cream3, 2);
      key(g2, 412, 176, 1.45);
      txt(g2, "在這裏！", 515, 172, 18, red2);
    } else {
      let near = nearest();
      if (!s.review && !s.board) for (const p2 of spots2()) {
        const selected = p2.key === (goal?.key || near?.key);
        const important = ["doghelp", "r0", "r4", "map", "keys", "box", "search", "guide", "hide", "car", "bot", "high", "low"].includes(p2.key);
        const homeAction = r === 0 && (n >= 4 && !p2.key.startsWith("r") || n === 2 && p2.key.startsWith("r"));
        if (selected || important || homeAction || n === 5 && p2.key === "r" + s.target)
          api2.marker(g2, p2.x, p2.top, p2.label, selected);
        else oval5(g2, p2.x, p2.top + 3 * sin5(4 * t), 6, 6, cream3, 1.7);
      }
      if (s.hide && n >= 4 && r !== 4 && !s.review) {
        const shift = r ? -18 : -284;
        g2.save();
        g2.translate(shift, 20);
        rect(g2, 667, 65, 169, 43, 9, cream3, 1.8);
        if (s.got) txt(g2, "找到" + item(), 752, 93, 17);
        else {
          txt(g2, "我的圖", 705, 93, 17);
          for (let [i, m] of s.dots.entries()) scribble(g2, m.pen, 758 + 44 * i, 87, 0.52);
        }
        g2.restore();
      }
    }
    if (s.board) {
      paper2(g2, s, t, cursor, drag);
      if (peep > 0) neighbour(g2, "dog", 778, 418, 131, t, { react: true, face: -1 });
    } else if (s.review) {
      rect(g2, 0, 0, 960, 540, 0, "#25181765");
      rect(g2, 201, 130, 558, 282, 16, cream3, 2);
      txt(g2, who() + "眼中的藏寶圖", 480, 169, 24, teal);
      const m = s.dots.at(-1), a = min4(1, (4 - s.plan) / 1.4);
      for (let [i, v] of s.dots.entries()) {
        const x2 = s.dots.length === 1 ? 342 : 283 + i * 121;
        scribble(g2, v.pen, x2, 228, 0.91);
        txt(g2, v.r ? rooms[v.r] : "中間", x2, 294, 19, navy2);
      }
      if (s.dots.length === 2) path3(g2, "M321 229H364L354 219M364 229L354 239", null, 3, ink9);
      if (s.what === "cup") path3(g2, "M546 194H603L597 242H553ZM604 203Q647 209 600 226", "#fff9ea", 2.5);
      else if (s.what === "scoop") {
        rect(g2, 549, 209, 95, 39, 7, "#d9a37c", 2);
        path3(g2, "M558 199L611 239M587 194L572 220", null, 3, navy2);
      } else icon(g2, 2, 590, 229, 0.85, t);
      txt(g2, destination(), 588, 293, 19, ink9);
      let x = (s.dots.length === 1 ? 342 : 283) + min4(1, a * 2) * (s.dots.length === 1 ? 0 : 121);
      const angle = min4(1, a * 2) * Math.PI * 2;
      if (m.pen === 1 && s.dots.length === 1) {
        x += 25 * cos5(angle);
      }
      const follow = clamp5((a - 0.52) * 2.2, 0, 1);
      at3(g2, x + (589 - x) * follow, 225 + (m.pen === 1 ? 19 * sin5(angle) : 0) + follow * 11, 0.95, () => {
        path3(g2, "M-5 10V-14Q0 -24 5 -13L7 3Q20 -5 24 10L20 32L-4 34L-18 12Q-19 2 -5 10Z", "#f9c597", 2);
      });
      for (const [cx, label] of [[308, "叫停改圖"], [480, "換人看"], [651, "跟去看看"]]) {
        rect(g2, cx - 77, 327, 154, 57, 11, cx === 651 ? "#ffdd69" : "#fff9e8", 2);
        txt(g2, label, cx, 363, 21);
      }
    } else if (peep < 0) {
      g2.fillStyle = "#2e3758aa";
      g2.fillRect(0, 0, 960, 540);
      at3(g2, 460, 306 + sin5(t * 6) * 6, 1, () => {
        path3(g2, "M-258 24L242 4L168 111L-174 100Z", "#b07943", 3);
        for (let x = -141; x <= 150; x += 70) oval5(g2, x, 57, 14, 14, navy2, 3);
        path3(g2, "M-145 17V-188M-146 -169L-39 -131L-146 -91Z", "#2d273b", 5);
        path3(g2, "M-137 -145L-90 -123M-89 -148L-132 -121", null, 6, cream3);
        api2.kid(g2, 1, 6, 173, 1, 0, "grin");
        path3(g2, "M-86 -146Q-39 -155 -26 -184Q8 -219 38 -182L82 -145L64 -123L-77 -119Z", "#352d38", 3);
        oval5(g2, 1, -160, 15, 13, cream3);
        oval5(g2, -5, -160, 3, 4, ink9);
        oval5(g2, 6, -160, 3, 4, ink9);
        icon(g2, 2, 68, -47, 1, t);
      });
    }
    if (flash2 > 0) rect(g2, 0, 0, 960, 540, 0, "rgba(255,247,218," + flash2 * 2 + ")");
  }
  return {
    get environment() {
      return ["room", "dining", "gate", "room", "entry"][s.room];
    },
    get scene() {
      return s.n;
    },
    get title() {
      return names4[s.n];
    },
    get task() {
      return task();
    },
    get hint() {
      return hint();
    },
    get action() {
      return s.review ? "跟去" : s.ending ? "出門" : s.board ? "畫圖" : nearest()?.label || "查看";
    },
    get inputOwner() {
      return s.board ? "map" : s.review ? "review" : "floor";
    },
    get reading() {
      return !!s.review && s.plan > 0;
    },
    get exploring() {
      return peep > 0 || watching > 0;
    },
    get guidancePaused() {
      return !!s.ending || !!drag || peep < 0;
    },
    get byPad() {
      return s.x < 170 || s.x > 790;
    },
    snapshot() {
      return structuredClone(s);
    },
    tick,
    draw: draw3,
    tap,
    guide: guide3,
    replayState() {
      return { ...structuredClone(s), n: 4, room: 0, x: 543, y: 421, dir: -1, ending: 0, early: false, call: false, shoe: false, got: false, reader: "", target: 0, what: "", review: false, checked: false, plan: 0, lastFound: "" };
    },
    act() {
      if (s.ending) {
        s.ending = 0.01;
        return;
      }
      if (s.review) {
        api2.choose("照這樣找？", [["跟去看看"], ["叫停改圖"], ["換人看"]], review);
        return;
      }
      if (s.board) {
        boardMenu();
        return;
      }
      let p2 = nearest();
      if (!p2) return;
      if (hypot4(p2.x - s.x, p2.y - s.y) < 76) use(p2.key);
      else goal = p2;
    },
    drag(x, y) {
      if (!s.board || !drag || hypot4(x - drag.x, y - drag.y) < 9 && !drag.moved) return;
      if (!drag.moved) {
        s.line = [[drag.x, drag.y]];
        drag.moved = true;
        api2.fx("pencil");
      }
      const point3 = [Math.round(clamp5(x, 142, 797)), Math.round(clamp5(y, 123, 370))];
      if (s.line.length < 240) s.line.push(point3);
      else s.line[s.line.length - 1] = point3;
      const b = blocks2.find(([id, bx, by]) => id && abs4(x - bx) < 88 && y > by - 46 && y < by + (id === 3 ? 63 : 82));
      drag.end = b?.[0] || 0;
    },
    release(cancelled) {
      if (!drag) return;
      const d = drag;
      drag = null;
      if (cancelled) {
        s.line = d.old;
        return;
      }
      if (!d.moved) stamp4(d.r);
      else if (d.end) api2.choose("路線到達" + rooms[d.end], [["改成箭嘴", "家人會看這個終點"], ["保留塗鴉", "只有紅色記號才是線索"]], (i) => {
        if (i === 0) placeMark(d.end, 0);
      });
      else api2.say("這是塗鴉。再點一個房間，畫上線索。", 2.3);
    }
  };
}

// shoulder.js
var paths4 = /* @__PURE__ */ new Map();
function ink10(g2, d, fill, w = 2.25, color2 = misaePaint.ink) {
  let p2 = paths4.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    paths4.set(d, p2);
  }
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (w) {
    g2.strokeStyle = color2;
    g2.lineWidth = w;
    g2.stroke(p2);
  }
}
var hair3 = [
  "M-218 -28 C-241 -56 -231 -122 -209 -137 Q-201 -143 -182 -150 C-176 -154 -180 -178 -162 -180 L-137 -182 Q-129 -182 -131 -193 Q-135 -207 -119 -206 L-84 -204 Q-76 -204 -70 -213 L-18 -266 Q-12 -274 0 -268 Q57 -237 88 -212 Q94 -207 106 -208 L144 -209 Q159 -209 157 -195 Q154 -176 167 -175 C213 -170 234 -127 229 -82 C227 -56 208 -35 188 -31 Q169 -26 156 -36 Q139 -49 122 -41 C104 -31 97 -27 82 -35 Q70 -43 55 -39 C42 -34 27 -37 16 -45 Q1 -58 -22 -48 Q-38 -41 -48 -34 C-68 -22 -84 -24 -96 -32 Q-108 -41 -127 -30 Q-151 -16 -166 -15 Q-202 -8 -218 -28Z",
  "M-220 -27 C-244 -57 -231 -119 -211 -135 C-200 -144 -188 -143 -183 -149 Q-178 -154 -174 -171 Q-172 -179 -157 -179 L-136 -180 Q-126 -182 -129 -195 Q-131 -208 -118 -206 L-86 -204 Q-74 -204 -69 -214 L-16 -266 Q-10 -274 0 -267 Q56 -238 87 -213 Q94 -208 107 -209 L143 -211 Q158 -212 157 -199 Q155 -177 166 -176 C209 -174 232 -133 228 -89 C226 -53 204 -35 184 -32 Q166 -29 155 -38 Q139 -50 123 -42 Q98 -26 82 -36 Q67 -44 56 -40 C41 -35 29 -37 17 -46 Q0 -59 -20 -49 Q-34 -44 -51 -33 C-73 -21 -86 -22 -99 -32 Q-112 -40 -132 -27 Q-153 -13 -173 -13 Q-201 -9 -220 -27Z",
  "M-214 -31 C-236 -54 -232 -121 -209 -139 Q-202 -145 -183 -151 C-176 -155 -180 -178 -163 -181 L-138 -182 Q-131 -182 -132 -195 Q-134 -209 -119 -207 L-84 -204 Q-77 -204 -70 -213 L-17 -266 Q-11 -274 0 -268 Q56 -238 88 -211 Q94 -206 107 -207 L143 -208 Q159 -208 157 -193 Q155 -175 168 -173 C216 -168 237 -122 231 -78 Q224 -39 192 -29 Q171 -24 157 -35 Q141 -47 124 -39 C103 -27 98 -29 85 -34 Q70 -42 56 -38 C41 -33 27 -36 16 -45 Q1 -57 -23 -48 Q-38 -41 -48 -34 Q-73 -18 -94 -33 Q-108 -42 -124 -32 C-149 -17 -189 -2 -214 -31Z"
];
function shoulders(g2, lift2) {
  const a = (b, c) => Math.round((b + (c - b) * lift2) * 10) / 10;
  ink10(g2, `M${a(-193, -194)} ${a(199, 197)} L${a(-204, -201)} ${a(196, 174)}
  Q-195 123 ${a(-187, -190)} ${a(60, 65)} Q-185 31 ${a(-159, -164)} 25
  Q-87 14 ${a(-44, -43)} ${a(-2, 2)} L${a(43, 47)} ${a(-9, -11)}
  Q96 ${a(0, -9)} ${a(155, 150)} ${a(1, -10)} Q183 ${a(2, -11)} ${a(185, 189)} ${a(26, 19)}
  L${a(193, 198)} ${a(176, 155)} L${a(163, 161)} ${a(180, 163)} L149 194 L125 302 H-139 L-149 205Z`, misaePaint.blouse);
  ink10(g2, `M${a(-204, -199)} ${a(195, 174)} L-156 ${a(196, 178)} Q-141 188 -130 216 L-142 296 C-162 296 -181 283 -187 257Z
  M160 ${a(178, 162)} L${a(193, 197)} ${a(174, 154)} C196 205 207 244 174 265 L143 283 L129 234Z`, misaePaint.skin);
  ink10(g2, "M-158 140 Q-160 222 -148 250 L-155 327 H141 Q134 304 141 266 Q155 190 151 100", misaePaint.blouse);
  ink10(g2, `M${a(151, 145)} ${a(155, 133)} L${a(142, 135)} 111 M-159 148 L-155 122`, null, 1.4, misaePaint.detail);
  ink10(g2, "M-54 -95 L48 -86 Q47 -22 69 -5 Q-4 22 -72 7 Q-44 -20 -54 -95Z", misaePaint.skin);
  ink10(g2, "M-53 -84 L47 -82 Q46 -52 55 -26 L-46 -21Z", misaePaint.neck, 0);
  ink10(g2, "M-69 7 Q-17 25 68 -5", null, 1.6, misaePaint.detail);
  ink10(g2, "M-155 292 Q-31 304 140 291 L146 338 L-155 338Z", misaePaint.skirt, 2.2);
}
var poses = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [8, 1, -1, 8e-3, 0, 0, 0, 0],
  [9, 5, -3, 0.031, 1, 1, -1, 0],
  [10, 8, -4, 0.044, 2, 2, -2, 0],
  [12, 6, -2, 0.036, 0, 2, -1, 0],
  [16, 4, -2, 0.024, 0, 2, -1, 0],
  [17, 2, -5, -0.012, 2, 2, -1, 0],
  [18, -3, -10, -0.074, 2, 0, -4, 1],
  [19, -6, -11, -0.086, 1, -2, -5, 1],
  [21, -4, -7, -0.061, 0, -2, -3, 1],
  [25, -3, -6, -0.055, 0, -2, -3, 1],
  [29, 0, -4, -0.038, 0, -1, -3, 1],
  [30, 4, -2, -0.023, 1, 0, -1, 0],
  [31, 10, 2, 9e-3, 1, 3, 0, 0],
  [32, 12, 4, 0.018, 2, 4, 1, 0],
  [34, 10, 3, 0.01, 0, 4, 1, 0],
  [38, 9, 2, 3e-3, 0, 4, 0, 0],
  [39, 2, -5, -0.029, 2, 1, -2, 0],
  [40, -7, -10, -0.05, 2, -3, -4, 1],
  [41, -9, -12, -0.063, 1, -5, -6, 1],
  [43, -6, -8, -0.035, 0, -4, -4, 1],
  [48, -4, -6, -0.027, 0, -2, -3, 0]
];
function inbetween(i, n, f) {
  const p2 = poses[i], q = poses[i + 1];
  if (!q || f <= p2[0]) return p2[n];
  const span = q[0] - p2[0], u = (f - p2[0]) / span;
  const prev2 = poses[i - 1], next = poses[i + 2];
  const d = (q[n] - p2[n]) / span;
  const tangent = (a2, b2) => {
    if (!a2 || !b2) return 0;
    const e2 = (b2[n] - a2[n]) / (b2[0] - a2[0]);
    return e2 * d > 0 ? 2 * e2 * d / (e2 + d) : 0;
  };
  const a = tangent(prev2, p2), b = tangent(q, next);
  return p2[n] + (q[n] - p2[n]) * u * u * (3 - 2 * u) + span * u * (1 - u) * ((1 - u) * a - u * b);
}
function shoulder2(g2, t, op = {}) {
  const frame2 = Math.max(0, (t - (op.start ?? 12.86)) * 12);
  let i = poses.length - 1;
  while (i > 0 && poses[i][0] > frame2) i--;
  const at5 = (n) => inbetween(i, n, frame2);
  const lift2 = Math.round(at5(7) * 10) / 10;
  g2.save();
  g2.lineJoin = "round";
  g2.lineCap = "round";
  g2.save();
  g2.translate(at5(5), at5(6));
  shoulders(g2, lift2);
  g2.restore();
  g2.translate(at5(1), at5(2) - 42);
  g2.rotate(at5(3));
  g2.translate(0, 42);
  ink10(g2, hair3[poses[i][4]], misaePaint.hair, 2.55);
  g2.restore();
}

// reverseKid.js
var { ink: ink11, skin: skin6, black: black3, red: red3, sock: sock2, shorts: shorts2 } = shinPaint;
var paths5 = /* @__PURE__ */ new Map();
function draw(g2, d, fill, weight = 1.8, line8 = ink11) {
  let path6 = paths5.get(d);
  if (!path6) {
    path6 = new Path2D(d);
    paths5.set(d, path6);
  }
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(path6);
  }
  if (weight) {
    g2.strokeStyle = line8;
    g2.lineWidth = weight;
    g2.stroke(path6);
  }
}
var listen = [
  [0, 0, 0, 0, 0],
  [-0.018, -1, 0, -9e-3, 0.013],
  [-0.037, -3, 1, -0.03, 0.05],
  [-0.077, -5, 2, -0.068, 0.087],
  [-0.058, -4, 2, -0.095, 0.094],
  [-0.043, -3, 1, -0.18, 0.18],
  [-0.022, -2, 1, -0.21, 0.227]
];
function head3(g2, turn, chin) {
  const low2 = chin * 2;
  g2.save();
  g2.translate(turn * 0.43, low2);
  draw(g2, "M-101 -86 C-111 -94 -122 -78 -124 -57 Q-128 -24 -108 -29 Q-93 -30 -87 -48Z", skin6);
  draw(g2, "M-105 -68 Q-112 -62 -108 -46", null, 1.5);
  draw(g2, "M94 -79 Q105 -103 118 -76 C129 -55 126 -21 103 -33 Q91 -35 89 -49Z", skin6);
  draw(g2, "M99 -67 Q108 -62 104 -50", null, 1.45);
  g2.restore();
  g2.translate(turn, -low2);
  draw(
    g2,
    chin > 1.96 ? "M-105 -74 C-102 -123 -44 -158 1 -158 C54 -159 100 -113 103 -77 C108 -28 52 -7 -1 -7 C-60 -7 -112 -33 -105 -74Z" : "M-105 -75 C-101 -122 -43 -163 4 -163 C54 -163 97 -118 102 -79 C111 -33 59 -8 3 -8 C-56 -6 -111 -31 -105 -75Z",
    black3,
    1.85,
    black3
  );
}
function arms2(g2, left, right, tv2, remote2, wrist2) {
  g2.save();
  g2.translate(-63, -24);
  g2.rotate(left);
  g2.translate(63, 24);
  draw(g2, "M-124 34 L-130 37 L-148 28 Q-150 29 -141 39 L-156 49 Q-159 53 -144 51 Q-156 64 -139 56 Q-141 69 -136 64 L-130 56 Q-124 63 -124 57 L-124 47 L-116 42Z", skin6, 1.7);
  draw(g2, "M-47 -34 Q-59 -37 -72 -26 Q-102 -1 -129 33 L-121 45 Q-85 32 -60 12 L-40 -1Z", red3);
  g2.restore();
  if (tv2) {
    g2.save();
    g2.translate(73, -16);
    g2.rotate(wrist2);
    g2.translate(-68, 16);
    if (remote2) {
      draw(g2, "M120 -13 L143 -42 L138 -65 L159 -70 L170 -48 L163 -25 L131 3Z", skin6);
      draw(g2, "M138 -38L136 -93Q138 -98 143 -98L166 -99Q171 -98 171 -93L172 -34Q171 -30 165 -31L144 -30Z", "#363443");
      draw(g2, "M141 -77L140 -93L164 -94L165 -77Z", "#6a6b79", 1);
      draw(g2, "M145 -89H151L152 -83H145Z", "#e46d50", 1.3);
      draw(g2, "M157 -89H162V-84H157Z M145 -74H152V-69H145Z M156 -74H163V-69H156Z", "#eaefda", 1.2);
      draw(g2, "M139 -39Q130 -51 137 -59Q143 -67 150 -62Q154 -59 150 -56L146 -49 M172 -57Q180 -57 178 -47Q183 -40 175 -35Q177 -24 161 -23L148 -14", skin6);
      draw(g2, "M175 -48L168 -47M175 -37L166 -36", null, 1.45);
    } else {
      draw(g2, "M119 -11 L144 -40 Q141 -51 146 -53 Q149 -55 153 -49 L162 -66 Q167 -75 171 -71 Q174 -68 167 -52 Q177 -54 176 -46 Q183 -44 179 -36 Q183 -28 167 -23 L160 -22 L133 4Z", skin6);
      draw(g2, "M167 -52 L164 -45 M176 -46 L171 -40 M179 -36 L174 -33", null, 1.35);
    }
    draw(g2, "M49 -37 Q69 -38 88 -21 L106 -9 L130 -30 Q142 -18 153 -9 L119 20 Q106 30 93 27 L61 14Z", red3);
    g2.restore();
  } else {
    g2.save();
    g2.translate(62, -22);
    g2.rotate(right);
    g2.translate(-62, 22);
    draw(g2, "M113 36 L121 45 Q123 51 120 56 Q120 61 128 53 L132 63 Q134 67 136 55 L142 62 Q147 66 144 55 L155 59 Q160 59 144 43 L138 38 Q146 34 143 32 Q142 30 125 34 L118 29Z", skin6, 1.7);
    draw(g2, "M40 -32 Q64 -40 75 -26 L123 27 Q118 38 112 42 L64 18 L37 6Z", red3);
    g2.restore();
  }
}
function base(g2) {
  draw(g2, "M-62 112 L-59 140 L-58 151 L-41 151 L-36 110Z M33 108 Q37 127 40 147 L58 150 L62 108Z", skin6);
  draw(g2, "M-58 142 L-40 142 L-40 169 Q-42 174 -48 174 L-75 173 Q-78 171 -72 167 L-59 160Z M40 142 L58 143 L59 162 L72 169 Q78 173 71 174 L42 174 Q37 173 39 166Z", sock2);
  draw(g2, "M-66 65 Q-15 52 66 66 L73 119 Q39 123 8 123 L2 116 L-2 124 Q-34 126 -72 123Z", shorts2);
  draw(g2, "M2 116 L-3 111", null, 1.7);
}
function reverseKid(g2, t, op = {}) {
  const age = op.age ?? 1;
  const tv2 = !!op.tv;
  const keys = [9.06, 9.18, 9.25, 9.34, 9.48, 9.99, 10.14];
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1]) i++;
  const q = Math.min(1, Math.max(0, (t - keys[i]) / (keys[i + 1] - keys[i])));
  const beat = q * q * (3 - 2 * q);
  const wrist2 = 0.1 * Math.cos(age * 16) * Math.exp(-age * 6);
  const [tilt, turn, up, a, b] = tv2 ? [0.052 - wrist2 * 0.3, 5, 2, -0.18, 0] : listen[i].map((p2, j) => p2 + (listen[i + 1][j] - p2) * beat);
  g2.save();
  g2.lineCap = "round";
  g2.lineJoin = "round";
  base(g2);
  arms2(g2, a, b, tv2, op.remote, wrist2);
  draw(g2, "M-65 -28 L64 -30 L66 10 Q65 47 70 85 Q7 89 -70 87 Q-65 38 -67 10Z", red3, 0);
  draw(g2, "M-67 6 Q-65 38 -70 87 Q7 89 70 85 Q65 47 66 8", null);
  g2.rotate(tilt);
  head3(g2, turn, up);
  g2.restore();
}

// crt.js
var contour = "#142931";
var curves = /* @__PURE__ */ new Map();
function shape(g2, d, fill, stroke2 = contour, w = 1.32) {
  let p2 = curves.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    curves.set(d, p2);
  }
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (stroke2) {
    g2.strokeStyle = stroke2;
    g2.lineWidth = w;
    g2.stroke(p2);
  }
  return p2;
}
function oval8(g2, x, y, w, h, c, r = 0, s = "#392a30", edge = 1.16) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, r, 0, Math.PI * 2);
  g2.fillStyle = c;
  g2.fill();
  if (s) {
    g2.strokeStyle = s;
    g2.lineWidth = edge;
    g2.stroke();
  }
}
function cabinet(g2) {
  const p2 = (...args) => shape(g2, ...args);
  p2("M5 353L40 381L171 358L153 325L6 328Z", "#154624ac", null);
  p2("M37 368L50 366L50 378L38 381ZM150 350H163V361L151 363Z", "#183339");
  p2("M6 265L39 289L39 375L6 349Z", "#3f526c");
  p2("M39 289L169 272L169 354L39 375Z", "#536989");
  p2("M40 366L168 346V354L40 375Z", "#35466b");
  p2("M45 294L163 278V343L45 362Z", "#253754");
  p2("M49 298L159 283L159 339L49 356Z", "#7d9bc8");
  g2.save();
  g2.clip(curves.get("M49 298L159 283L159 339L49 356Z"));
  p2("M23 361L85 288L112 282L49 357Z M81 357L143 281L173 279L116 351Z", "#a6c4e6", null);
  p2("M48 310L55 304V341L50 349Z M94 347L151 282H154L100 347Z", "#b9d4eb", null);
  g2.restore();
  p2("M103 290L103.5 348", null, contour, 1.55);
  p2("M96 291L103 290L103 302L96 303ZM104 290L111 289L111 301L104 302Z", "#d6e0ee", contour, 1.35);
  p2("M7 164L132 159L168 165L40 175Z", "#526983");
  p2("M7 164L40 175L39 287L6 268Z", "#374663");
  p2("M7 214L24 223L24 277L6 268Z", "#2b3a54", null);
  p2("M7 214L24 223V277 M24 223L25 170", null, "#284c55", 1.04);
  p2("M40 175L168 165L169 273L39 290Z", "#354560");
  p2("M44 179L164 169L165 268L44 283Z", "#192637");
  p2("M44 179L164 169L165 268", null, "#283950", 1.22);
  p2("M57 186Q100 181 150 179Q155 179 155 184Q158 216 156 251Q156 257 152 257Q110 264 58 269Q54 269 54 263Q51 224 53 193Q53 187 57 186Z", "#182f38", contour, 0.88);
  p2("M41 288L168 271V274L41 291Z", "#254751", contour, 0.95);
}
function programme(g2, t, rabbit) {
  const frame2 = Math.floor(t * 12), dark3 = "#392a30";
  g2.fillStyle = rabbit ? "#74c9db" : "#565a9b";
  g2.fillRect(-15, -9, 142, 109);
  for (let i = 0; i < 4; i++) {
    const a = (frame2 * (0.5 + 0.18 * i) + i * 41) % 160 - 25, b = 13 + i * 17 % 45;
    const tone2 = rabbit ? "#f7f2da" : "#aeb4df";
    oval8(g2, a, b, 14, 4, tone2, 0, null);
    oval8(g2, a + 3, b - 3, 7, 5, tone2, 0, null);
  }
  shape(g2, "M-10 62Q27 46 58 65Q91 50 121 58V94H-10Z", rabbit ? "#aada89" : "#788abe", null);
  shape(g2, "M-10 75Q30 60 62 70Q95 62 120 70V95H-10Z", rabbit ? "#86bf72" : "#6673ae", null);
  const fur2 = rabbit ? "#fffae6" : "#ecb75c", inner = rabbit ? "#f39893" : "#c77750";
  const wave = Math.sin(frame2 * 0.49), blink2 = frame2 % 37 < 2, hop = Math.sin(frame2 * 0.36);
  g2.save();
  g2.translate(50 + 11 * Math.sin(frame2 / 20), 54 + hop * 2.1);
  g2.rotate(hop * 0.08);
  oval8(g2, 0, 21, 14, 16, rabbit ? "#eb686c" : "#8a66a6");
  oval8(g2, -15, 18, 4, 8, fur2, 0.4);
  g2.save();
  g2.translate(12, 17);
  g2.rotate(0.72 + 0.64 * wave);
  oval8(g2, 0, -8, 4.6, 10, fur2);
  g2.restore();
  for (const k of [-1, 1]) {
    oval8(g2, k * 10, -16, 6.3, rabbit ? 15 : 6.4, fur2, k * 0.23 + hop * 0.09);
    oval8(g2, k * 10, -16, 3.2, rabbit ? 10 : 3.5, inner, k * 0.23 + hop * 0.09, null);
  }
  oval8(g2, 0, 0, 18, 14.3, fur2);
  for (const k of [-1, 1]) {
    oval8(g2, k * 7, -3, 1.26, blink2 ? 0.49 : 2.28, dark3, 0, null);
    if (!rabbit) oval8(g2, k * 6, 2, 3, 1.7, "#e59856", 0, null);
  }
  if (!rabbit) oval8(g2, 0, 4, 8, 6, "#ffe4ab", 0, null);
  oval8(g2, 0, 1, 2.4, 1.46, rabbit ? "#e68879" : dark3, 0, dark3, 0.8);
  if (frame2 % 7 < 4) shape(g2, "M-3 5Q0 6 3 5Q2 10 0 10Q-3 9 -3 5Z", "#c9545c", dark3, 0.93);
  else shape(g2, "M-3 5Q0 7 3 5", null, dark3, 0.91);
  g2.restore();
}
function tv(g2, t = 0, channel = 0) {
  g2.save();
  g2.lineJoin = "round";
  g2.lineCap = "round";
  g2.transform(-0.86, 0, 0, 0.86, 968, 186);
  cabinet(g2);
  const screen = shape(g2, "M58 187Q100 182 150 180Q154 180 154 186Q157 218 155 251Q155 256 151 256Q104 263 59 268Q55 268 55 262Q53 224 54 193Q54 188 58 187Z", "#b3b8c8", contour, 0.95);
  g2.save();
  g2.clip(screen);
  g2.transform(1, -0.105, 0, 1, 54, 190);
  if (channel === 1 || channel === 2) programme(g2, t, channel === 1);
  g2.globalAlpha *= channel ? 0.09 : 0.3;
  shape(g2, "M-10 72L51 -9H73L4 83H-10Z M30 91L107 -8H114L37 91Z", "#edfff1", null);
  g2.restore();
  oval8(g2, 151, 263, 1.4, 1.15, channel ? "#b4de85" : "#9b4442", 0, null);
  g2.restore();
}
function onAir(g2, t, channel) {
  if (!channel) return;
  g2.save();
  const glass = shape(g2, "M471 67 Q473 62 478 62 Q546 54 622 61 Q631 61 631 68 Q636 117 631 168 Q631 174 625 174 Q551 181 475 174 Q471 174 471 169 Q466 113 471 67Z", "#223649", "#172331", 1);
  g2.clip(glass);
  g2.translate(473, 59);
  g2.scale(1.52, 1.41);
  programme(g2, t, channel === 1);
  shape(g2, "M-4 52L32 0H62L1 82H-4Z M24 86L91 0H100L37 85Z", "#ffffff22", null);
  shape(g2, "M4 8Q9 4 14 8L10 14Q5 14 4 8Z M95 12Q101 10 100 18Z", "#fffde592", null);
  g2.restore();
}

// views.js
var pair;
var low;
async function loadViews(decode2 = async (file) => {
  const im = new Image();
  im.src = file;
  await im.decode();
  return im;
}) {
  const [a, b] = await Promise.allSettled(["angles.webp", "partition.webp"].map(decode2));
  pair = a.value;
  low = b.value;
}
function view(r) {
  const t = r.t;
  if (r.title) return "";
  if (!r.startedMoving && !r.free) {
    if (pair && t >= 4.76 && t < 7.61) return "overhead";
    if (pair && t >= 8.91 && t < 10.62) return "reverse";
    if (low && t >= 12.86 && t < 17.31) return t >= 15.94 ? "laugh" : "shoulder";
  }
  if (!r.free || r.a.walk || r.p.goal || t >= r.until - 0.12) return "";
  const age = t - r.until + 1.75;
  if (pair && r.reaction === "tv") return r.viaRemote ? "remote" : "tune";
  if (age < 0.12) return "";
  if (pair && r.reaction === "dining" && r.zone === "dining") return "doorway";
  if (low && r.reaction === "mom") return "shoulder";
  return "";
}
var paths6 = /* @__PURE__ */ new Map();
function shape2(g2, d, fill = null, stroke2 = null, weight = 1.7) {
  if (!paths6.has(d)) paths6.set(d, new Path2D(d));
  const p2 = paths6.get(d);
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (stroke2) {
    g2.strokeStyle = stroke2;
    g2.lineWidth = weight;
    g2.stroke(p2);
  }
}
function floorShadow(g2, x, y, rx, ry) {
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g2.fillStyle = "#14373033";
  g2.fill();
}
var line5 = "#39211a";
function acrossTable(g2, extras2) {
  shape2(g2, "M176 506L765 503L825 537L814 553H165Z", "#34301d58");
  shape2(g2, "M207 462L238 467L236 575H207ZM729 460L760 469L759 564L728 561Z", "#53200f", line5);
  shape2(g2, "M196 469L769 467L765 532L201 535Z", "#562410", line5);
  shape2(g2, "M177 488L784 489L783 507L177 505Z", "#783010", line5, 2.3);
  shape2(g2, "M179 490L785 490L695 351L276 353Z", wood.middle, line5, 2.1);
  shape2(g2, "M183 488L277 354H341L261 488Z", wood.far);
  shape2(g2, "M185 487L778 488M280 356L694 354L777 484", null, wood.rim, 1.9);
  shape2(g2, "M277 354L580 353L464 367L286 368L239 431Z", "#f2e1a811");
  if (extras2) {
    placeProp(g2, "remote", 305, 387, 1.36, 0.64, 1.15);
    placeProp(g2, "bowl", 645, 393, 1.55);
    placeProp(g2, "orange", 645, 393, 1.55);
  }
  placeProp(g2, "paper", 407, 434, 1.92, 0.55, 1.7);
  placeProp(g2, "tea", 539, 411, 1.87);
}
function sideTable(g2) {
  shape2(g2, "M70 458L200 361L574 373L646 532L601 558H0Z", "#64311d56");
  shape2(g2, "M568 372L589 371L589 447L569 446Z", "#6c2d12", line5);
  shape2(g2, "M650 509L647 565L622 565L622 481Z", "#491b0c", line5);
  shape2(g2, "M33 507L665 523L662 541L35 524Z", "#5a230d", line5);
  shape2(g2, "M665 523L660 541L571 375L575 354Z", "#7d3815", line5);
  shape2(g2, "M34 507L205 347L575 354L665 523Z", wood.middle, line5, 2);
  shape2(g2, "M38 506L207 349L249 350L101 507Z", wood.far);
  shape2(g2, "M40 505L207 350L573 357M45 505L658 520", null, wood.rim);
  shape2(g2, "M86 468L209 350L550 357L474 364L215 360Z", "#ffe29e38");
  placeProp(g2, "paper", 510, 446, 1.73, 0.53, 1.32);
  placeProp(g2, "tea", 412, 411, 1.64);
}
function nearTable(g2) {
  shape2(g2, "M101 572L205 406L692 405L953 568Z", wood.middle, line5, 2.32);
  shape2(g2, "M105 571L207 408L278 408L186 571Z", wood.far);
  shape2(g2, "M180 453L209 410L693 408", null, wood.rim, 1.9);
  shape2(g2, "M216 412L614 410L576 419L246 422L171 497Z", "#ffe8bf24");
  placeProp(g2, "paper", 345, 496, 2.5, 1.2, 1.37);
  placeProp(g2, "tea", 527, 484, 2.38);
}
function windows(g2, t, channel) {
  g2.drawImage(pair, 0, 667, 1182, 663, 0, 0, 960, 540);
  onAir(g2, t, channel);
}
function high(g2) {
  g2.drawImage(pair, 0, 0, 1182, 663, 0, 0, 960, 540);
}
function steam(g2, t) {
  g2.save();
  g2.lineCap = "round";
  g2.strokeStyle = "#fbffeed9";
  g2.lineWidth = 1.6;
  for (let i = 0; i < 2; i++) {
    const n = (t * 0.62 + i * 0.5) % 1;
    const x = 555 + Math.sin(t * 1.8 + i * 4) * 3, y = 204 - n * 26;
    g2.globalAlpha = Math.sin(n * Math.PI) * 0.82;
    g2.beginPath();
    g2.moveTo(x, y);
    g2.bezierCurveTo(x - 8, y - 6, x + 7, y - 10, x - 2, y - 19);
    g2.stroke();
  }
  g2.restore();
}
function player(g2, r, x, y, h, dir2, pose3) {
  floorShadow(g2, x, y - 1, h * 0.32, h * 0.061);
  drawKid(g2, { x, y }, { shown: dir2, rest: 1, phase: 0 }, h, r.t, pose3);
}
function renderView(g2, shot, r, emotion) {
  const t = r.t, pose3 = r.pose(), age = t - r.until + 1.75;
  g2.save();
  g2.lineJoin = "round";
  g2.lineCap = "round";
  if (shot === "overhead" || shot === "doorway") {
    high(g2);
    if (shot === "doorway") {
      player(g2, r, 543, 230, 186, 1, { ...pose3, look: 0, tilt: -0.08 });
    } else {
      player(g2, r, 486, 324, 245, t < 5.16 ? 1 : 0, { ...pose3, look: 0 });
    }
    acrossTable(g2, r.free);
  } else if (shot === "reverse") {
    windows(g2, t, r.tv);
    floorShadow(g2, 769, 487, 76, 13);
    drawMom(g2, 769, 489, 461, t, { look: -1, emotion, speaking: r.mouth("mom") });
    sideTable(g2);
    g2.translate(216, 443);
    g2.scale(1.31, 1.31);
    reverseKid(g2, t);
  } else if (shot === "remote") {
    windows(g2, t, r.tv);
    floorShadow(g2, 721, 456, 67, 12);
    g2.save();
    g2.translate(721, 346);
    g2.scale(-0.62, 0.62);
    reverseKid(g2, t, { tv: true, age, remote: true });
    g2.restore();
    sideTable(g2);
    placeProp(g2, "bowl", 498, 378, 1.43);
    placeProp(g2, "orange", 498, 378, 1.43);
    g2.translate(159, 391);
    g2.scale(1.11, 1.11);
    shoulder2(g2, t, { start: r.until - 1.75 });
  } else if (shot === "tune") {
    g2.translate(-238, -21);
    g2.scale(1.52, 1.52);
    windows(g2, t, r.tv);
    g2.translate(334, 306);
    g2.scale(0.93, 0.93);
    reverseKid(g2, t, { tv: true, age });
  } else {
    if (shot === "laugh") {
      g2.translate(449, 280);
      g2.scale(1.54, 1.54);
      g2.translate(-340, -236);
    } else if (r.free) {
      g2.translate(450, 244);
      g2.scale(1.34, 1.34);
      g2.translate(-425, -255);
    }
    g2.drawImage(low, 0, 0, 960, 540);
    steam(g2, t);
    player(g2, r, 333, 434, 342, 2, { ...pose3, look: 1 });
    nearTable(g2);
    g2.translate(838, 336);
    g2.scale(-1.02, 1.02);
    shoulder2(g2, t, { start: r.free ? r.until - 1.63 : 12.86 });
  }
  g2.restore();
}
function pick(shot, x, y, free = false) {
  if (shot === "laugh") {
    x = (x - 449) / 1.54 + 340;
    y = (y - 280) / 1.54 + 236;
  } else if (shot === "shoulder" && free) {
    x = (x - 450) / 1.34 + 425;
    y = (y - 244) / 1.34 + 255;
  }
  switch (shot) {
    case "remote":
      if (x > 594 && x < 832 && y > 235 && y < 480) return "remote";
      if (x > 421 && x < 682 && y < 338) return "remote";
      if (x < 405 && y > 90) return "mom";
      if (x > 443 && x < 551 && y > 320 && y < 403) return "orange";
      if (x > 380 && x < 451 && y > 351 && y < 421) return "tea";
      if (x > 407 && x < 609 && y > 406) return "news";
      if (y < 357) return "garden";
      break;
    case "tune":
      if (x > 408 && x < 802 && y < 500) return "tv";
      if (x < 420 && y < 400) return "garden";
      break;
    case "reverse":
      if (x > 684 && x < 875 && y > 25 && y < 496) return "mom";
      if (x > 379 && x < 446 && y > 350 && y < 418) return "tea";
      if (x < 391 && y > 240) return "self";
      if (x > 427 && x < 680 && y > 26 && y < 341) return "tv";
      if (x < 406 && y < 320) return "garden";
      if (x > 418 && x < 596 && y > 411 && y < 489) return "news";
      if (x > 858 && y < 300) return "garden";
      if (x > 652 && y > 338) return { x: 720 + (y - 408) * 0.94, y: 416 + (x - 720) * 0.34 };
      break;
    case "overhead":
    case "doorway":
      if (free && x > 588 && x < 712 && y > 313 && y < 412) return "orange";
      if (free && x > 260 && x < 340 && y > 355 && y < 411) return "remote";
      if (x > 511 && x < 574 && y > 340 && y < 424) return "tea";
      if (x > 314 && x < 507 && y > 388 && y < 478) return "news";
      if (x > 375 && x < 613 && y > 44 && y < 340) return shot === "doorway" ? "return" : "self";
      if (x > 294 && x < 659 && y < 238) return "dining";
      if (x > 784 && y < 311) return "door";
      if (x > 857 && y > 320) return "books";
      if (y > 238) return { x: 90 + (y - 230) * 1.72, y: 398 - (x - 480) * 0.23 + (y - 230) * 0.26 };
      break;
    case "shoulder":
    case "laugh":
      if (x > 586 && y > 53) return "mom";
      if (x > 483 && x < 568 && y > 396 && y < 493) return "tea";
      if (x > 219 && x < 479 && y > 444) return "news";
      if (x > 188 && x < 508 && y > 78 && y < 417) return "self";
      if (x > 306 && x < 770 && y < 390) return "dining";
      if (y > 388) return { x: 170 + (y - 388) * 1.1, y: 410 - (x - 340) * 0.15 };
  }
  return null;
}

// cueC.js
var sampleRate = 24e3;
var sheets = {
  ja1: {
    jaC_errand: [0, 104400, 0.94],
    jaC_careful: [104400, 76968, 0.94],
    jaC_okay: [181368, 13080, 0.94],
    jaC_call: [194448, 53040, 0.94],
    jaC_miss: [247488, 24720, 0.94],
    jaC_line: [272208, 37416, 0.94],
    jaC_welcome: [309624, 86880, 0.94],
    jaC_take: [396504, 82800, 0.94],
    jaC_found: [479304, 67920, 0.94]
  },
  ja2: {
    jaC_lost: [0, 64800, 0.94],
    jaC_kazama: [64800, 81600, 0.94],
    jaC_oops: [146400, 25680, 0.94],
    jaC_rest: [172080, 108240, 0.94],
    jaC_couple: [280320, 84e3, 0.94],
    jaC_rush: [364320, 64800, 0.94],
    jaC_cheer: [429120, 6e4, 0.94]
  },
  ja3: {
    jaC_home: [0, 54744, 0.94],
    jaC_reply: [54744, 74160, 0.94],
    jaC_breath: [128904, 20064, 0.94],
    jaC_proud: [148968, 77520, 0.94],
    jaC_gasp: [226488, 11400, 0.94],
    jaC_grab: [237888, 170880, 0.94]
  },
  zh1: {
    zhC_errand: [0, 103680, 0.94],
    zhC_careful: [103680, 79200, 0.94],
    zhC_okay: [182880, 13920, 0.94],
    zhC_call: [196800, 43920, 0.94],
    zhC_miss: [240720, 27360, 0.94],
    zhC_line: [268080, 50160, 0.94],
    zhC_welcome: [318240, 80160, 0.94],
    zhC_take: [398400, 85200, 0.94],
    zhC_found: [483600, 69840, 0.94]
  },
  zh2: {
    zhC_lost: [0, 66960, 0.94],
    zhC_kazama: [66960, 76080, 0.94],
    zhC_oops: [143040, 28800, 0.94],
    zhC_rest: [171840, 96240, 0.94],
    zhC_couple: [268080, 78e3, 0.94],
    zhC_rush: [346080, 64800, 0.94],
    zhC_cheer: [410880, 59520, 0.94]
  },
  zh3: {
    zhC_home: [0, 54720, 0.94],
    zhC_reply: [54720, 66480, 0.94],
    zhC_breath: [121200, 14520, 0.94],
    zhC_proud: [135720, 81360, 0.94],
    zhC_gasp: [217080, 9960, 0.94],
    zhC_grab: [227040, 170880, 0.94]
  },
  street: {
    fxC_horn: [0, 54672, 0.66],
    fxC_wheel: [54672, 20640, 0.26],
    fxC_bell: [75312, 10440, 0.44],
    fxC_coin: [85752, 9360, 0.48],
    fxC_queueZH: [95112, 72720, 0.3],
    fxC_queue: [167832, 75360, 0.3],
    fxC_bird: [243192, 17280, 0.27],
    fxC_skid: [260472, 7320, 0.38],
    fxC_crash: [267792, 9120, 0.62],
    fxC_drip: [276912, 5256, 0.41],
    fxC_spill: [282168, 32160, 0.62],
    fxC_truck: [314328, 96e3, 0.36],
    fxC_runners: [410328, 16920, 0.36],
    fxC_door: [427248, 13272, 0.49],
    fxC_place: [440520, 11016, 0.63],
    fxC_whistle: [451536, 30048, 0.52],
    fxC_thud: [481584, 10104, 0.47],
    fxC_wrong: [491688, 59712, 0.54]
  },
  // 1997-09-12, 246-C. Excerpts from the bilingual programme mix.
  // Music in-points (s): 31.480, 154.060, 183.780, 213.820, 360.760, 407.780,
  // 0.198 (title music), 244.985 (reprimand).
  // FX in-points (s): 33.445, 34.070, 292.971, 359.310, 180.045, 388.308.
  accents: {
    bgC_outing: [0, 31680, 0.2],
    bgC_trade: [31680, 28560, 0.269],
    bgC_fancy: [60240, 44160, 0.219],
    bgC_stray: [104400, 24960, 0.387],
    bgC_homeRun: [129360, 68400, 0.37],
    bgC_resolution: [197760, 61560, 0.429],
    bgC_ribbon: [259320, 55680, 0.429],
    bgC_defeat: [315e3, 73200, 0.297],
    fxC_clink: [388200, 6696, 0.297],
    fxC_rolling: [394896, 15600, 0.297],
    fxC_croak: [410496, 13080, 0.213],
    fxC_pour: [423576, 30960, 0.297],
    fxC_glint: [454536, 7968, 0.119],
    fxC_droplets: [462504, 6840, 0.297]
  },
  score: {
    bgC_chase: [0, 214656, 0.33],
    bgC_cafe: [214656, 307200, 0.31],
    bgC_sprint: [521856, 167040, 0.32]
  }
};
var spoken = {
  // C1: exchanging the basin and the coin.
  errand: ["mom", "畀錢豆腐佬，叫佢將豆腐放喺個盆度。", "你把錢交給賣豆腐的，讓他把豆腐放進碗裏。"],
  careful: ["mom", "慢慢捧返嚟，唔好整爛，知唔知？", "小心捧着，千萬別把豆腐弄破了，知不知道？"],
  okay: ["shin", "係……", "哦……"],
  // C2: call after the last note of the vendor horn.
  call: ["shin", "豆腐佬呀！", "賣豆腐的！"],
  miss: ["vendor", "聽錯咗？", "是我聽錯了吧？"],
  // C3: in line and collecting the bowl.
  line: ["shin", "喺呢度排隊呀？", "要在這裏排隊啊？"],
  welcome: ["vendor", "歡迎呀！咁細個都識得幫手。", "歡迎光臨！這麼小就幫媽媽買豆腐啊。"],
  take: ["vendor", "嚟，小心啲，唔好整爛呀。", "來，小心一點，別把豆腐弄破了。"],
  found: ["shin", "終於見到你喇，小豆腐。", "我終於找到你了，小豆腐。"],
  lost: ["shin", "不過，呢度係邊度嚟㗎？", "對了，這裏到底是哪裏呀？"],
  // C4: the echoed call is from Kazama's daydream.
  kazama: ["shin", "咦，呢個咪我老友風間？", "這不是我的好朋友風間嗎？"],
  oops: ["shin", "", ""],
  // C5: the couple exchange is one continuous on-location duet.
  rest: ["shin", "好攰呀……坐低唞吓先。", "累死了，休息一下好了。"],
  couple: ["couple", "燒雞串加蛋黃醬？　幾好喎。", "烤雞串塗沙拉醬？　味道不會壞。"],
  // C6–7: percussive breaths and the runners' call-and-response.
  rush: ["shin", "", ""],
  cheer: ["runners", "加油！加油！", "加油！加油！"],
  // C8: the splash, falling whistle and impact follow the warning in the
  // original audio. Keep all three on the same sample clock as the voice.
  home: ["shin", "媽媽，買返嚟喇！", "媽媽，我買回來了！"],
  reply: ["mom", "返嚟喇？去咗好耐喎。", "你回來啦，你可去了真久啊。"],
  breath: ["shin", "", ""],
  proud: ["shin", "媽媽，我保護到嚿豆腐喇！", "媽媽你看，我把豆腐保護得很好！"],
  gasp: ["shin", "", ""],
  grab: ["shin", "小葵，唔得呀！", "小葵，住手！", 1.7]
};
var groups = /* @__PURE__ */ Object.create(null);
for (const [group, clips] of Object.entries(sheets)) {
  for (const [key2, [, samples, volume]] of Object.entries(clips)) {
    const [prefix, id] = key2.split("_");
    const speaker = (prefix === "jaC" || prefix === "zhC") && spoken[id]?.[0];
    const kind = speaker ? "voice" : prefix === "bgC" ? "music" : "effect";
    const text2 = speaker ? spoken[id][prefix === "zhC" ? 2 : 1] : "";
    const duration2 = samples / sampleRate;
    groups[key2] = {
      id,
      group,
      key: key2,
      kind,
      speaker: speaker || "",
      text: text2,
      volume,
      duration: duration2,
      subDuration: text2 ? spoken[id][3] ?? duration2 : 0
    };
  }
}
var cues = groups;
function warm(audio2) {
  return audio2?.warmC?.();
}
function info(id, lang = "ja") {
  const voice = lang === "zh" ? "zhC_" : "jaC_";
  const fx2 = id === "queue" && lang === "zh" ? "queueZH" : id;
  if (id === "market") return { id, kind: "music", key: "reprise", duration: 7.497, subDuration: 0, text: "", speaker: "" };
  return cues[voice + id] || cues["fxC_" + fx2] || cues["bgC_" + id];
}
function play(audio2, id, offset = 0, pan = 0) {
  const cue = info(id, audio2?.language);
  if (!cue) return { id, duration: 0, subDuration: 0, speaker: "", text: "" };
  if (id === "market") audio2?.fx?.("reprise", offset);
  else audio2?.cue?.(cue.key, offset, pan);
  return cue;
}

// soundtrack.js
var accent = (key2) => [key2, 0, cues[key2].duration, cues[key2].volume];
var parts = {
  retort: ["reprise", 3.3, 4.37, 0.48],
  errand: accent("bgC_outing"),
  paid: accent("bgC_trade"),
  first: ["bgC_chase", 0, 7.74, 0.44],
  second: ["music", 0, 8.2, 0.49],
  third: ["music", 8.32, 19.99, 0.46],
  pumpkin: accent("bgC_stray"),
  cafe: ["bgC_cafe", 0, 12.78, 0.34],
  runners: ["bgC_sprint", 0, 6.94, 0.35],
  lastDash: accent("bgC_homeRun"),
  train: accent("bgC_fancy"),
  winLap: accent("bgC_ribbon"),
  loseLap: accent("bgC_defeat"),
  curtain: accent("bgC_resolution")
};
var rooms2 = {
  film: {},
  room: { fan: 0.16, summer: 0.066 },
  door: { fan: 0.068, summer: 0.04 },
  dining: { fan: 0.085, summer: 0.044, road: 0.037 },
  entry: { fan: 0.05, road: 0.124, summer: 0.078 },
  gate: { summer: 0.188, road: 0.142 },
  lane: { road: 0.185, summer: 0.145 },
  alley: { road: 0.108, summer: 0.2 },
  estate: { road: 0.135, summer: 0.152 },
  vendor: { shop: 0.148, road: 0.122 },
  map: { road: 0.087, summer: 0.105 },
  market: { shop: 0.205, road: 0.155 },
  cafe: { shop: 0.16, leaves: 0.1 },
  works: { road: 0.22, summer: 0.132 },
  park: { leaves: 0.182, summer: 0.16 }
};
var legs2 = ["first", "second", "third"];
var ActionMusic = class {
  constructor(audio2) {
    this.audio = audio2;
    this.clear();
  }
  clear() {
    this.id = "";
    this.cursor = 0;
    this.live = false;
    this.moving = 0;
    this.still = 0;
  }
  update(dt, id, active) {
    if (id !== this.id) {
      if (this.live) this.audio.stopMusic(0.1);
      this.clear();
      this.id = id;
    }
    if (!id) return;
    const [, a, b] = parts[id];
    if (this.cursor >= b - a) return;
    if (active) {
      this.still = 0;
      this.moving += dt;
      if (!this.live && this.moving >= (this.cursor ? 0.13 : 0.32)) {
        this.audio.phrase?.(id, this.cursor);
        this.live = true;
      }
    } else {
      this.moving = 0;
      this.still += dt;
      if (this.live && this.still >= 0.1) {
        this.audio.stopMusic(0.16);
        this.live = false;
      }
    }
    if (this.live) {
      this.cursor += dt;
      if (this.cursor >= b - a) this.live = false;
    }
  }
  activity(dt, id, a) {
    switch (id) {
      case "run":
        return this.update(dt, legs2[a.leg] || "", a.running);
      case "park":
        return this.update(dt, a.stage === 7 ? "lastDash" : "runners", a.team && a.velocity > 157 && !a.blocked && a.stumble <= 0);
      case "market":
        return this.update(dt, "pumpkin", a.chasing && a.player.speed > 118);
      case "cafe":
        if (a.music && this.id !== "cafe") {
          this.id = "cafe";
          this.audio.phrase?.("cafe", 0);
        }
        return;
      default:
        this.update(dt, "", false);
    }
  }
};

// recordings.js
var dialogue = ["ja1", "ja2", "ja3", "ja4", "zh1", "zh2", "zh3", "zh4"];
var levels = {
  entry: 0.29,
  wooden: 0.32,
  tea: 0.25,
  birds: 0.29,
  splash: 0.225,
  sockR: 0.29,
  sockL: 0.28,
  music: 0.45,
  reprise: 0.31,
  jaLaugh: 0.88,
  zhLaugh: 0.82,
  chuckle: 1.05,
  runL: 0.17,
  runR: 0.185,
  stepL: 0.27,
  stepR: 0.25,
  trot: 0.22,
  paper: 0.3,
  swish: 0.29,
  bubbles: 0.21,
  double: 0.24,
  click: 0.32,
  bounce: 0.23,
  bop: 0.22,
  thud: 0.24,
  smack: 0.34
};
var mix3 = { master: 0.93, dialogue: 0.94, duck: 0.41, attack: 0.029, release: 0.21 };
var paths7 = Object.fromEntries(Object.keys(levels).map((k) => [k, "./foley/" + k + ".wav"]));
var aliases = {
  walk: "step",
  book: "paper",
  rustle: "paper",
  towel: "cloth",
  cloth: "swish",
  door: "double",
  open: "double",
  button: "click",
  select: "click",
  snap: "click",
  ok: "click",
  tv: "click",
  pop: "bounce",
  tap: "stepL",
  cookie: "bite",
  crunch: "bite",
  bite: "paper"
};
var override = { tv: 0.43, door: 0.29, cloth: 0.24, twirl: 0.29, rustle: 0.21, bite: 0.27 };
function event(name, language, step = 0) {
  let key2 = aliases[name] || name;
  if (key2 === "step" || key2 === "running" || key2 === "sock")
    key2 = (key2 === "running" ? "run" : key2) + (step % 2 ? "R" : "L");
  if (key2 === "laugh") key2 = language === "zh" ? "zhLaugh" : "jaLaugh";
  if (!Object.hasOwn(levels, key2)) return null;
  const kind = key2 === "music" || key2 === "reprise" ? "music" : key2.endsWith("Laugh") || key2 === "chuckle" ? "laugh" : "effect";
  return { key: key2, kind, volume: override[name] ?? levels[key2] };
}
function lipLevel(clip, seconds) {
  if (!clip || seconds < 0) return 0;
  const pcm = clip.getChannelData(0), sr = clip.sampleRate;
  const at5 = Math.round((seconds + 0.017) * sr), w = Math.round(sr * 0.028);
  let sum = 0, n = 0;
  for (let i = Math.max(0, at5 - w); i < Math.min(at5 + w, pcm.length); i += 3) {
    sum += pcm[i] * pcm[i];
    n++;
  }
  return Math.max(0, Math.min(1, (Math.sqrt(sum / Math.max(1, n)) - 0.015) * 8));
}

// audio.js
function pcm16(ctx, bytes) {
  if (!bytes || bytes.byteLength < 44) return null;
  const v = new DataView(bytes);
  if (v.getUint32(0) !== 1380533830 || v.getUint32(8) !== 1463899717 || v.getUint32(12) !== 1718449184 || v.getUint16(20, true) !== 1 || v.getUint16(22, true) !== 1 || v.getUint16(34, true) !== 16) return null;
  let off = 12;
  while (off + 8 <= bytes.byteLength) {
    const size = v.getUint32(off + 4, true);
    if (v.getUint32(off) === 1684108385) {
      if (size % 2 || size > bytes.byteLength - off - 8) return null;
      const n = size >> 1, rate = v.getUint32(24, true);
      if (!n || rate < 8e3 || rate > 96e3 || n > rate * 30) return null;
      const audio2 = ctx.createBuffer(1, n, rate);
      const src = new Int16Array(bytes, off + 8, n), dst = audio2.getChannelData(0);
      for (let i = 0; i < n; i++) dst[i] = src[i] / 32768;
      return audio2;
    }
    off += size + 8 + (size & 1);
  }
  return null;
}
function createAudio({ takes = dialogue, language = "ja" } = {}) {
  const sources = Array.isArray(takes) ? Object.fromEntries(takes.map((k) => [k, "./voices/" + k + ".wav"])) : takes;
  const bank = /* @__PURE__ */ new Map(), missing = /* @__PURE__ */ new Set(), loads = /* @__PURE__ */ new Map(), failures = /* @__PURE__ */ new Map();
  let touring = false, suspendedCue = null, place = "", musicOn = true;
  const jobs = /* @__PURE__ */ new Set(), listeners = [], fades = /* @__PURE__ */ new Set();
  let spoken2 = false, lastTick = -1, lastAdvance = 0, audition = null;
  let testPeaks = [0, 0], testDelta = 0;
  let lang = language === "zh" ? "zh" : "ja", step = 0, loaded = false, enabled = false, disposed = false;
  let paused = false, preview = false, muted = false, pageOut = false, failed = false;
  let ctx, master, world, score2, air, analyser, session = 0, frames = 0, requestTime = -Infinity;
  const samples = new Float32Array(256);
  const now = () => performance.now() / 1e3;
  const hidden = () => document.hidden || pageOut;
  const held2 = () => paused || preview || hidden();
  let origin2 = now(), heldAt = held2() ? origin2 : null;
  const clock2 = () => (heldAt ?? now()) - origin2;
  const quiet = () => muted || paused || hidden() || disposed;
  const audible = () => enabled && !quiet() && ctx?.state === "running";
  const state = () => muted ? "muted" : paused || hidden() ? "paused" : audible() ? "running" : "blocked";
  const alloc = { createBuffer(_, length2, sampleRate2) {
    try {
      if (typeof AudioBuffer === "function") return new AudioBuffer({ numberOfChannels: 1, length: length2, sampleRate: sampleRate2 });
    } catch {
    }
    const a = new Float32Array(length2);
    return { length: length2, sampleRate: sampleRate2, duration: length2 / sampleRate2, getChannelData: () => a };
  } };
  function request(file, force = false, attempt = 0) {
    const { path: path6, keys, cuts } = file;
    if (disposed) return Promise.resolve(false);
    if (loads.has(path6)) return loads.get(path6);
    if (keys.every((k) => bank.has(k))) return Promise.resolve(true);
    const prev2 = failures.get(path6);
    if (prev2 && !force) return Promise.resolve(false);
    if (prev2) clearTimeout(prev2.timer);
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), cuts ? 18e3 : 12e3);
    const job = Promise.resolve().then(async () => {
      const url = new URL(path6, import.meta.url);
      if (url.origin !== location.origin) throw Error("Origin");
      const res = await fetch(url, { signal: ctrl.signal, cache: prev2 ? "reload" : "default" });
      if (!res.ok) throw Error("HTTP " + res.status);
      const b = pcm16(alloc, await res.arrayBuffer());
      if (disposed) return false;
      if (!b) throw Error("PCM16");
      if (cuts) {
        if (b.sampleRate !== sampleRate || cuts.some(([, [start2, n]]) => start2 + n > b.length))
          throw Error("Cue sheet");
        const pcm = b.getChannelData(0);
        for (const [key2, [start2, n]] of cuts) {
          const clip = alloc.createBuffer(1, n, sampleRate);
          clip.getChannelData(0).set(pcm.subarray(start2, start2 + n));
          bank.set(key2, clip);
        }
      } else bank.set(keys[0], b);
      for (const key2 of keys) missing.delete(key2);
      failures.delete(path6);
      return true;
    }).catch((e2) => {
      if (disposed) return false;
      for (const key2 of keys) missing.add(key2);
      const reason = ctrl.signal.aborted ? "Timeout" : e2 instanceof TypeError ? "Network" : e2.message;
      const failed2 = { file, reason };
      failures.set(path6, failed2);
      const transient = /^(Network|Timeout|HTTP (408|429|5\d\d))$/.test(reason);
      if (transient && attempt < 2) failed2.timer = setTimeout(() => {
        if (failures.get(path6) === failed2 && !disposed) request(file, true, attempt + 1);
      }, [1e3, 3e3][attempt]);
      return false;
    }).finally(() => {
      clearTimeout(timeout);
      loads.delete(path6);
      sync();
    });
    job.cancel = () => ctrl.abort();
    loads.set(path6, job);
    return job;
  }
  const clips = { ...sources, ...paths7, daily171: "./foley/daily171.wav" };
  function loadClip(key2, path6 = Object.hasOwn(clips, key2) ? clips[key2] : null) {
    if (!path6) return Promise.resolve(false);
    return request({ path: path6, keys: [key2] });
  }
  function retryFiles() {
    for (const { file } of failures.values()) request(file, true);
  }
  function recover() {
    if (disposed || muted) return false;
    const running = unlock();
    retryFiles();
    return running;
  }
  const loadBed = (key2) => loadClip(key2, "./foley/" + key2 + ".wav");
  const previews = ["ja3", "zh3", lang + "1"];
  const ready = Promise.all(previews.map((k) => loadClip(k))).then(() => {
    loaded = true;
    return previews.filter((k) => bank.has(k)).length;
  });
  for (const key2 of ["click", "paper", "swish", "sockL", "sockR"]) loadClip(key2);
  function warmRoom() {
    return Promise.all([lang + "1", lang + "2", lang + "4", lang + "Laugh", "reprise", "chuckle"].map((k) => loadClip(k)));
  }
  function loadSheet(group) {
    if (disposed || !Object.hasOwn(sheets, group)) return Promise.resolve(false);
    const cuts = Object.entries(sheets[group]);
    return request({ path: "./soundC/" + group + ".wav", cuts, keys: Object.keys(sheets[group]) });
  }
  function warmC() {
    if (disposed) return;
    touring = true;
    retryFiles();
    loadClip("daily171");
    const episode = ["street", lang + "1", "accents", "score", lang + "2", lang + "3"].map(loadSheet);
    const beds = ["fan", "summer", "road", "shop", "leaves"].map(loadBed);
    const effects2 = Object.keys(paths7).filter((k) => !k.endsWith("Laugh")).map((k) => loadClip(k));
    return Promise.all([...episode, ...beds, warmRoom(), ...effects2]).then((all) => all.slice(0, episode.length));
  }
  function change2(node, value, tau3) {
    if (!node || ctx.state === "closed") return;
    const p2 = node.gain, t = ctx.currentTime;
    p2.cancelScheduledValues(t);
    if (ctx.state === "running") p2.setTargetAtTime(value, t, tau3);
    else p2.setValueAtTime(value, t);
  }
  const age = (j) => Math.max(0, j.src ? ctx.currentTime - j.audioOrigin : (j.preview ? now() : clock2()) - j.start);
  function find(kind) {
    for (const j of jobs) if (j.kind === kind) return j;
  }
  function duck() {
    const active = find("voice")?.src || find("laugh")?.src;
    const signal2 = [...jobs].some((j) => j.src && j.priority);
    const fast = active || signal2;
    change2(
      score2,
      musicOn ? signal2 ? 0.22 : active ? mix3.duck : spoken2 ? 0.5 : 1 : 0,
      fast || spoken2 ? mix3.attack : musicOn ? mix3.release : 0.018
    );
    change2(world, active ? 0.72 : 1, active ? mix3.attack : mix3.release);
    change2(air, fast ? 0.64 : 1, fast ? mix3.attack : mix3.release);
  }
  function duckMusic(value) {
    if (spoken2 === !!value) return;
    spoken2 = !!value;
    duck();
  }
  function stopFades() {
    for (const src of fades) {
      src.onended = null;
      try {
        src.stop();
        src.disconnect();
      } catch {
      }
    }
    fades.clear();
  }
  function stop2(j, retain = false, fade5 = false) {
    if (!retain) jobs.delete(j);
    if (!j.src) return;
    if (retain) j.start = (j.preview ? now() : clock2()) - age(j);
    const { src, gain } = j;
    j.src = j.gain = null;
    src.onended = null;
    try {
      if (fade5 && ctx.state === "running") {
        const t = ctx.currentTime;
        const current2 = gain.gain.value;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(current2, t);
        const length2 = typeof fade5 === "number" ? fade5 : 9e-3;
        gain.gain.linearRampToValueAtTime(0, t + length2);
        fades.add(src);
        src.onended = () => fades.delete(src);
        src.stop(t + length2 + 1e-3);
      } else src.stop();
    } catch {
    }
  }
  function output(j) {
    if (j.src || !audible() || preview && !j.preview || j.kind === "music" && !musicOn) return;
    if (j.kind === "effect" && age(j) > 0.2 && !j.explicitOffset) {
      jobs.delete(j);
      return;
    }
    if (missing.has(j.key)) {
      if (j.kind === "voice") failed = true;
      if (j.kind !== "ambient" && j.kind !== "music") jobs.delete(j);
      return;
    }
    const clip = playable(j.key);
    if (!clip) {
      if (j.kind === "effect" && !clips[j.key] && !cues[j.key]) jobs.delete(j);
      return;
    }
    const bed = j.kind === "ambient";
    const loop = bed || j.loop;
    const elapsed = j.loop && j.audioOrigin === void 0 ? 0 : age(j);
    const offset = loop ? elapsed % clip.duration : elapsed;
    const length2 = (j.until ?? clip.duration) - (j.from || 0) - offset;
    if (length2 <= 0) {
      jobs.delete(j);
      return;
    }
    const src = ctx.createBufferSource(), gain = ctx.createGain();
    src.buffer = clip;
    src.loop = !!loop;
    if (loop) {
      src.loopStart = 0;
      src.loopEnd = clip.duration;
    }
    src.connect(gain);
    const bus = bed ? air : j.kind === "music" ? score2 : j.kind === "effect" ? world : master;
    if (j.pan && ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = j.pan;
      gain.connect(pan);
      pan.connect(bus);
    } else gain.connect(bus);
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0, t);
    const intro = bed ? 0.36 : j.loop ? 0.085 : Math.min(j.kind === "music" ? offset > 0.04 ? 0.09 : 0.025 : 6e-3, length2 / 3);
    gain.gain.linearRampToValueAtTime(j.volume, t + intro);
    if (j.kind === "music" && !loop) {
      const release3 = Math.min(length2 * 0.42, length2 > 3 ? 0.33 : 0.105);
      gain.gain.setValueAtTime(j.volume, t + length2 - release3);
      gain.gain.linearRampToValueAtTime(0, t + length2);
    }
    j.src = src;
    j.gain = gain;
    j.began = t - offset;
    j.audioOrigin = t - elapsed;
    src.onended = () => {
      if (j.src !== src) return;
      jobs.delete(j);
      j.src = j.gain = null;
      if (j.kind === "voice" || j.kind === "laugh" || j.priority) duck();
    };
    if (loop) src.start(t, offset);
    else src.start(t, (j.from || 0) + offset, length2);
    if (j.kind === "voice" || j.kind === "laugh" || j.priority) duck();
  }
  function playable(key2) {
    const clip = bank.get(key2);
    if (!clip || typeof clip.copyFromChannel === "function") return clip;
    const b = ctx.createBuffer(1, clip.length, clip.sampleRate);
    b.getChannelData(0).set(clip.getChannelData(0));
    bank.set(key2, b);
    return b;
  }
  function sync() {
    if (!ctx || disposed || ctx.state === "closed") return;
    change2(master, audible() ? mix3.master : 0, 6e-3);
    if (audible()) for (const j of jobs) output(j);
  }
  function prepare() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      ctx = new Ctx({ latencyHint: "interactive" });
    } catch {
      ctx = new Ctx();
    }
    const ac = ctx;
    master = ac.createGain();
    world = ac.createGain();
    master.gain.value = 0;
    score2 = ac.createGain();
    air = ac.createGain();
    score2.gain.value = musicOn ? 1 : 0;
    score2.connect(master);
    air.connect(master);
    analyser = ac.createAnalyser();
    analyser.fftSize = samples.length;
    world.connect(master);
    master.connect(analyser);
    analyser.connect(ac.destination);
    ++session;
    requestTime = -Infinity;
    lastTick = -1;
    lastAdvance = now();
    duck();
    ac.onstatechange = () => {
      if (disposed || ctx !== ac) return;
      lastTick = -1;
      lastAdvance = now();
      if (ac.state !== "running") {
        for (const j of jobs) stop2(j, j.kind === "ambient" || j.kind === "music");
        stopFades();
        duck();
      } else if (quiet()) {
        silence();
        return;
      }
      sync();
    };
    const tick = ac.createBufferSource();
    tick.buffer = ac.createBuffer(1, 1, ac.sampleRate);
    tick.connect(master);
    tick.start();
  }
  function unlock() {
    if (disposed) return false;
    enabled = true;
    if (quiet()) return false;
    try {
      if (!ctx || ctx.state === "closed") {
        for (const j of jobs) stop2(j, true);
        prepare();
      }
      if (!ctx) return false;
      if (ctx.state !== "running" && now() - requestTime > 0.015) {
        const ac = ctx;
        requestTime = now();
        ac.resume().then(() => {
          if (ac === ctx) sync();
        }, () => {
          if (ac === ctx) requestTime = -Infinity;
        });
      }
      sync();
    } catch {
      requestTime = -Infinity;
    }
    return audible();
  }
  function queue(spec, offset = 0, test2 = false) {
    if (!bank.has(spec.key)) loadClip(spec.key);
    const job = { ...spec, preview: test2, explicitOffset: !!offset, start: (test2 ? now() : clock2()) - Math.max(0, Number(offset) || 0) };
    jobs.add(job);
    output(job);
  }
  function stopMusic(fade5 = 0.055) {
    const j = find("music");
    if (j) stop2(j, false, fade5);
  }
  function daily() {
    if (disposed || place === "film") return;
    if (find("music")?.key === "daily171") return;
    stopMusic(0.12);
    queue({ kind: "music", key: "daily171", volume: 0.425, loop: true });
  }
  function musicEnabled(on) {
    if (musicOn === !!on) return;
    musicOn = !!on;
    const cue2 = find("music");
    if (cue2 && !musicOn) stop2(cue2, true, 0.035);
    duck();
    if (cue2 && musicOn) output(cue2);
  }
  function phrase(id, offset = 0) {
    if (!enabled || held2() || !parts[id] || place === "film") return;
    const [key2, from2, until, volume] = parts[id];
    if (offset >= until - from2) return;
    if (!bank.has(key2) && cues[key2]) loadSheet(cues[key2].group);
    stopMusic(0.045);
    queue({ kind: "music", key: key2, from: from2, until, volume }, offset);
  }
  function environment(next) {
    if (disposed || next === place || !Object.hasOwn(rooms2, next)) return;
    place = next;
    if (next === "room") warmRoom();
    const target = rooms2[next], existing = /* @__PURE__ */ new Set();
    if (next === "film") {
      for (const j of jobs) stop2(j, false, 0.025);
      suspendedCue = null;
      duck();
      return;
    }
    for (const j of jobs) {
      if (j.kind === "ambient") {
        if (!target[j.key]) stop2(j, false, 0.32);
        else {
          existing.add(j.key);
          j.volume = target[j.key];
          change2(j.gain, j.volume, 0.12);
        }
      } else if (j.key === "reprise" && j.kind === "music" && j.from === void 0) {
        j.volume = next === "room" ? 0.31 : 0.095;
        change2(j.gain, j.volume, 0.13);
      }
    }
    for (const [key2, volume] of Object.entries(target)) {
      if (existing.has(key2)) continue;
      loadBed(key2);
      const pan = { fan: -0.19, summer: 0.24, leaves: 0.18, shop: -0.15, road: -0.1 }[key2];
      const job = { key: key2, kind: "ambient", start: 0, volume, pan };
      jobs.add(job);
      output(job);
    }
  }
  function voicing(key2) {
    const line8 = find("voice");
    return !!line8 && line8.key === key2 && !line8.preview;
  }
  function stopReaction() {
    const laugh = find("laugh");
    if (laugh) {
      stop2(laugh, false, 0.04);
      duck();
    }
  }
  function stopVoice() {
    for (const j of jobs) if (j.kind === "voice") stop2(j, false, true);
    duck();
  }
  function cue(key2, offset = 0, pan = 0) {
    const item = cues[key2];
    if (!item || disposed || offset >= item.duration) return;
    if (!bank.has(key2)) {
      loadSheet(item.group);
    }
    if (item.kind === "voice") {
      stopVoice();
      suspendedCue = null;
      failed = false;
    }
    if (item.kind === "music") stopMusic();
    if (!enabled || quiet() || held2()) return;
    if (["grab", "rush", "couple"].includes(item.id)) stopMusic();
    if (item.kind === "effect") {
      for (const j of jobs) if (j.key === key2) stop2(j, false, true);
    }
    const priority = ["horn", "bell", "wrong"].includes(item.id);
    const volume = item.id === "horn" && place === "gate" ? 0.46 : item.id === "place" ? 0.4 : item.volume;
    queue({ ...item, volume, pan, priority }, offset);
  }
  function resumeCue() {
    if (!suspendedCue || quiet() || held2()) return;
    const { id, start: start2 } = suspendedCue;
    suspendedCue = null;
    const next = info(id, lang);
    if (next) cue(next.key, Math.max(0, clock2() - start2));
  }
  function say2(id, offset = 0) {
    if (disposed) return;
    stopVoice();
    const key2 = /^[1-4]$/.test(String(id)) ? lang + id : id;
    failed = !Object.hasOwn(sources, key2) || missing.has(key2);
    if (!failed && enabled && !quiet()) queue({ key: key2, kind: "voice", volume: mix3.dialogue }, offset, preview);
  }
  function fx2(id, offset = 0) {
    if (disposed || !enabled || held2()) return;
    const spec = event(id, lang, step);
    if (!spec) return;
    if (id === "step" || id === "walk" || id === "sock" || id === "running") step++;
    if (spec.kind === "music" || spec.kind === "laugh") {
      const prior = find(spec.kind);
      if (prior) {
        if (prior.key === spec.key && age(prior) < (bank.get(prior.key)?.duration ?? Infinity)) return;
        stop2(prior);
      }
    } else if (quiet()) return;
    queue(spec, offset);
  }
  function silence() {
    requestTime = -Infinity;
    change2(master, 0, 3e-3);
    if (ctx?.state !== "running") return;
    const ac = ctx;
    ac.suspend().then(() => {
      if (ac === ctx && enabled && !quiet() && ac.state === "suspended") unlock();
    }, () => {
    });
  }
  function settle() {
    if (held2() && heldAt === null) heldAt = now();
    if (!held2() && heldAt !== null) {
      origin2 += now() - heldAt;
      heldAt = null;
    }
    if (quiet() || preview) {
      cancelTest();
      stopFades();
      const active = find("voice");
      if (active?.id && !active.preview) suspendedCue = { id: active.id, start: active.start };
      for (const j of jobs) stop2(j, j.kind === "music" || j.kind === "laugh" || j.kind === "ambient");
      duck();
    }
    if (quiet()) silence();
    else if (enabled) unlock();
  }
  function pause2(value, test2 = false) {
    const a = !!value, b = !a && !!test2;
    if (a === paused && b === preview) return;
    if (preview) {
      cancelTest();
      stopVoice();
    }
    paused = a;
    preview = b;
    settle();
  }
  function mute(value) {
    if (muted === !!value) return;
    muted = !!value;
    settle();
    if (!muted) retryFiles();
  }
  function reset() {
    cancelTest();
    stopFades();
    spoken2 = false;
    for (const j of jobs) stop2(j);
    suspendedCue = null;
    place = "";
    failed = false;
    step = 0;
    origin2 = now();
    heldAt = held2() ? origin2 : null;
    duck();
  }
  function peak(since2) {
    if (!analyser || !audible()) return 0;
    let value = 0;
    const buffer = since2 === void 0 ? samples : new Float32Array(32768);
    const start2 = since2 === void 0 ? 0 : Math.max(0, buffer.length - Math.floor((ctx.currentTime - since2) * ctx.sampleRate));
    if (buffer !== samples) analyser.fftSize = buffer.length;
    try {
      if (typeof analyser.getFloatTimeDomainData === "function") {
        analyser.getFloatTimeDomainData(buffer);
        for (let i = start2; i < buffer.length; i++) value = Math.max(value, Math.abs(buffer[i]));
      } else {
        const raw = new Uint8Array(buffer.length);
        analyser.getByteTimeDomainData(raw);
        for (let i = start2; i < raw.length; i++) value = Math.max(value, Math.abs(raw[i] - 128) / 128);
      }
    } finally {
      if (buffer !== samples) analyser.fftSize = samples.length;
    }
    frames++;
    return value;
  }
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  function cancelTest() {
    const a = audition;
    if (!a) return;
    audition = null;
    if (a.node) try {
      a.node.stop();
      a.node.disconnect();
    } catch {
    }
    a.cancel?.();
  }
  async function testSound(report = () => {
  }) {
    if (muted) return "muted";
    if (quiet() || !preview) return "cancelled";
    if (audition) return "cancelled";
    const a = audition = {};
    testPeaks = [0, 0];
    testDelta = 0;
    recover();
    const ac = ctx;
    const current2 = () => a === audition && ac === ctx && preview && !quiet();
    try {
      report("waiting");
      if (!ac) return "blocked";
      const at5 = now(), start2 = ac.currentTime;
      while (current2() && (ac.state !== "running" || ac.currentTime <= start2)) {
        if (now() - at5 > 1.05) return "blocked";
        await wait(20);
      }
      if (!current2()) return "cancelled";
      const tone2 = ac.createBuffer(1, Math.round(ac.sampleRate * 0.21), ac.sampleRate);
      const data = tone2.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const t = i / ac.sampleRate, w = 2 * Math.PI * 630 * t;
        data[i] = Math.min(1, t / 9e-3, (tone2.duration - t) / 0.025) * Math.exp(-t * 9) * (0.109 * Math.sin(w) + 0.026 * Math.sin(2 * w));
      }
      for (let i = 0; i < 2; i++) {
        if (i && !bank.has("click")) {
          report("loading");
          const deadline2 = now() + 4;
          while (current2() && !bank.has("click") && now() < deadline2) {
            const file = failures.get(clips.click);
            if (!loads.has(clips.click) && !file?.timer) break;
            await wait(40);
          }
        }
        if (!current2()) return "cancelled";
        if (!audible()) return "blocked";
        const buffer = i ? playable("click") : tone2;
        if (!buffer) return "missing";
        const src = a.node = ac.createBufferSource(), gain = ac.createGain();
        src.buffer = buffer;
        gain.gain.value = i ? 0.55 : 1;
        src.connect(gain);
        gain.connect(master);
        const t = ac.currentTime, deadline = now() + 1.5;
        src.start();
        report(i ? "click" : "tone");
        while (current2() && ac.currentTime - t < (i ? buffer.duration + 0.025 : 0.46)) {
          if (!audible() || now() > deadline) return "blocked";
          testDelta = ac.currentTime - start2;
          await wait(18);
        }
        if (!current2()) return "cancelled";
        testPeaks[i] = peak(t);
        testDelta = ac.currentTime - start2;
        src.disconnect();
        a.node = null;
      }
      return "ok";
    } catch {
      return "blocked";
    } finally {
      if (a === audition) cancelTest();
    }
  }
  async function testMedia() {
    if (muted) return "muted";
    if (quiet() || !preview || audition) return "cancelled";
    const a = audition = {};
    try {
      const media = new Audio();
      media.preload = "auto";
      media.volume = 0.55;
      media.src = new URL(clips.click, import.meta.url).href;
      return await new Promise((resolve) => {
        const timeout = setTimeout(() => resolve("missing"), 5500);
        a.cancel = () => {
          clearTimeout(timeout);
          media.onended = media.onerror = null;
          media.pause();
          media.removeAttribute("src");
          media.load();
          resolve("cancelled");
        };
        media.onended = () => resolve("ok");
        media.onerror = () => resolve("missing");
        media.play()?.catch((e2) => resolve(e2.name === "NotAllowedError" ? "blocked" : "missing"));
      });
    } catch {
      return "blocked";
    } finally {
      if (a === audition) cancelTest();
    }
  }
  function setLanguage(value) {
    const next = value === "zh" ? "zh" : "ja";
    if (lang === next) return;
    lang = next;
    if (touring) warmC();
    else if (place) warmRoom();
    else loadClip(lang + "1");
    const active = find("voice");
    if (active?.id && !active.preview) {
      const replacement = info(active.id, lang), offset = age(active);
      stopVoice();
      if (replacement) cue(replacement.key, offset);
    }
    const j = find("laugh");
    if (j && j.key.endsWith("Laugh")) {
      const offset = age(j);
      stop2(j);
      queue(event("laugh", lang), offset);
      duck();
    }
  }
  function listen3(el2, name, fn) {
    el2.addEventListener(name, fn, { capture: true, passive: true });
    listeners.push(() => el2.removeEventListener(name, fn, true));
  }
  const retry = (e2) => {
    if (enabled && !quiet() && !audible() && e2.isTrusted !== false && !e2.repeat) unlock();
  };
  for (const e2 of ["pointerdown", "touchend", "pointerup", "keydown", "click"]) listen3(document, e2, retry);
  listen3(window, "pagehide", () => {
    pageOut = true;
    settle();
  });
  listen3(window, "pageshow", () => {
    pageOut = false;
    settle();
  });
  listen3(document, "visibilitychange", settle);
  listen3(window, "online", () => {
    if (!muted) retryFiles();
  });
  function destroy() {
    if (disposed) return;
    disposed = true;
    reset();
    for (const f of failures.values()) clearTimeout(f.timer);
    failures.clear();
    for (const job of loads.values()) job.cancel();
    loads.clear();
    for (const off of listeners) off();
    if (ctx && ctx.state !== "closed") ctx.close().catch(() => {
    });
    bank.clear();
  }
  function current() {
    if (!audible()) return null;
    const j = find("voice") || find("laugh");
    return j?.src ? j : null;
  }
  function diagnostics() {
    if (!audible() || lastTick !== ctx.currentTime) {
      lastTick = ctx?.currentTime;
      lastAdvance = now();
    }
    const loadState = (k) => bank.has(k) ? "ready" : loads.has(clips[k]) ? "loading" : missing.has(k) ? "missing" : "idle";
    const playing = [...jobs].filter((j) => j.src).map((j) => j.key);
    const bed = find("music");
    const takes2 = Object.keys(sources).filter((k) => bank.has(k));
    return {
      state: state(),
      context: ctx?.state,
      t: ctx?.currentTime,
      session,
      peak: peak(),
      frames,
      language: lang,
      clip: loadState("click"),
      daily: loadState("daily171"),
      pending: loads.size,
      errors: Object.fromEntries([...failures].map(([path6, error]) => [path6, error.reason])),
      stalled: audible() && now() - lastAdvance > 1,
      testPeaks: [...testPeaks],
      testDelta,
      place,
      musicOn,
      active: playing.length,
      playing,
      takes: takes2,
      missing: [...missing],
      musicTime: bed ? age(bed) : null
    };
  }
  return {
    ready,
    setLanguage,
    unlock,
    mute,
    pause: pause2,
    reset,
    stopMusic,
    stopVoice,
    fx: fx2,
    say: say2,
    diagnostics,
    destroy,
    daily,
    duckMusic,
    recover,
    testSound,
    testMedia,
    cue,
    warmC,
    resumeCue,
    environment,
    musicEnabled,
    phrase,
    voicing,
    stopReaction,
    lip: (id, t) => lipLevel(bank.get(lang + id), t),
    get language() {
      return lang;
    },
    get status() {
      return state();
    },
    get mouth() {
      const j = current();
      return j ? lipLevel(bank.get(j.key), ctx.currentTime - j.began - (ctx.outputLatency || 0)) : 0;
    },
    get speaker() {
      const j = current();
      if (j?.speaker) return j.speaker;
      return j ? /[13]$/.test(j.key) ? "mom" : "shin" : null;
    },
    get voiceStatus() {
      if (find("voice")) return current() ? "speaking" : "loading";
      if (failed) return "error";
      if (!loaded) return "loading";
      return Object.keys(sources).some((k) => k.startsWith(lang) && bank.has(k)) ? "ready" : "unavailable";
    }
  };
}

// move.js
var Z2 = 0.55;
var ACC = 6200;
var BRAKE = 4400;
var TAP = 365;
var EPS = 1e-8;
var clamp6 = (a, x, b) => Math.max(a, Math.min(x, b));
var len = (x, y) => Math.hypot(x, y / Z2);
var gap = (a, b) => len(a.x - b.x, a.y - b.y);
var curve = [[0.12, 0], [0.25, 120], [0.5, 285], [0.75, 385], [0.9, 455]];
function stickCap(m) {
  if (!(m > 0.12)) return 0;
  for (let i = 1; i < curve.length; i++) {
    const [x, v] = curve[i], [x0, v0] = curve[i - 1];
    if (m <= x) return v0 + (v - v0) * (m - x0) / (x - x0);
  }
  return 455;
}
function contact(x, y, dx, dy, blocks3) {
  let hit2 = null;
  for (const [l, t, r, b] of blocks3) {
    if (!dx && (x <= l || x >= r) || !dy && (y <= t || y >= b)) continue;
    const nx = dx > 0 ? l : r, ny = dy > 0 ? t : b;
    const tx = dx ? (nx - x) / dx : -Infinity, ty = dy ? (ny - y) / dy : -Infinity;
    const enter = Math.max(tx, ty, 0);
    const exit2 = Math.min(dx ? ((dx > 0 ? r : l) - x) / dx : Infinity, dy ? ((dy > 0 ? b : t) - y) / dy : Infinity, 1);
    if (exit2 - enter <= 1e-12 || hit2 && hit2.f <= enter) continue;
    const blockX = tx === ty ? Math.abs(dx) <= Math.abs(dy / Z2) : tx > ty;
    hit2 = { f: enter, blockX, edge: blockX ? nx : ny };
  }
  return hit2;
}
function profile2(initial, cap2, dt, remaining = Infinity) {
  const v = Math.min(initial, cap2, Math.sqrt(2 * BRAKE * remaining));
  const peak = Math.min(cap2, Math.sqrt((2 * ACC * remaining + v * v) * BRAKE / (ACC + BRAKE)));
  const ramp2 = Math.max(0, (peak - v) / ACC);
  const t = Math.min(ramp2, dt);
  const s0 = t * (v + t * ACC / 2);
  if (dt <= ramp2) return [s0, v + t * ACC];
  const cruise = Math.max(0, (remaining - s0 - peak * peak / (2 * BRAKE)) / peak);
  if (dt <= ramp2 + cruise) return [s0 + (dt - ramp2) * peak, peak];
  const w = Math.max(0, peak - BRAKE * (dt - ramp2 - cruise));
  return [remaining - w * w / (2 * BRAKE), w];
}
var Walker = class {
  constructor(x, y, bounds2 = [60, 300, 900, 510], blocks3 = []) {
    this.bounds = [...bounds2];
    const [L, T, R, B] = bounds2;
    this.blocks = blocks3.filter(([l, t, r, b]) => l < r && t < b && l < R && t < B && r > L && b > T).map(([l, t, r, b]) => [l <= L ? L - 1 : l, t <= T ? T - 1 : t, r >= R ? R + 1 : r, b >= B ? B + 1 : b]);
    const seals = [];
    for (const [l, t, r, b] of this.blocks) for (const [q, u, s, v] of this.blocks) {
      if (r === q && Math.min(b, v) > Math.max(t, u)) seals.push([l, Math.max(t, u), s, Math.min(b, v)]);
      if (b === u && Math.min(r, s) > Math.max(l, q)) seals.push([Math.max(l, q), t, Math.min(r, s), v]);
    }
    this.blocks.push(...seals);
    this.corners = this.blocks.flatMap(([l, t, r, b]) => [{ x: l, y: t }, { x: l, y: b }, { x: r, y: t }, { x: r, y: b }]).filter(({ x: x2, y: y2 }) => this.free(x2, y2));
    const spawn = this.positions(x, y)[0];
    if (!spawn) throw new Error("No walkable floor");
    this.x = spawn.x;
    this.y = spawn.y;
    this.dist = 0;
    this.stop();
  }
  stop() {
    this.vx = this.vy = this.speed = this.drive = 0;
    this.path = [];
    this.goal = null;
    this.moving = false;
  }
  free(x, y) {
    const [l, t, r, b] = this.bounds;
    return x >= l && x <= r && y >= t && y <= b && !this.blocks.some(([a, c, d, e2]) => a < x && x < d && c < y && y < e2);
  }
  positions(x, y) {
    const [l, t, r, b] = this.bounds;
    const at5 = { x: clamp6(l, x, r), y: clamp6(t, y, b) };
    const xs = /* @__PURE__ */ new Set([at5.x, l, r]), ys = /* @__PURE__ */ new Set([at5.y, t, b]);
    for (const [a, c, d, e2] of this.blocks) {
      xs.add(a).add(d);
      ys.add(c).add(e2);
    }
    const goals2 = [];
    for (const px of xs) for (const py of ys) {
      if (this.free(px, py)) goals2.push({ x: px, y: py });
    }
    return goals2.sort((a, b2) => gap(a, at5) - gap(b2, at5));
  }
  visible(a, b) {
    return !contact(a.x, a.y, b.x - a.x, b.y - a.y, this.blocks);
  }
  target(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
    const [l, t, r, b] = this.bounds, at5 = { x: clamp6(l, x, r), y: clamp6(t, y, b) };
    const start2 = { x: this.x, y: this.y };
    if (this.free(at5.x, at5.y) && this.visible(start2, at5)) return this.follow([at5]);
    const nodes = [start2, ...this.corners], cost = nodes.map(() => Infinity), seen = [], prev2 = [];
    cost[0] = 0;
    while (true) {
      let k = -1, low2 = Infinity;
      for (let j = 0; j < nodes.length; j++) if (!seen[j] && cost[j] < low2) {
        low2 = cost[j];
        k = j;
      }
      if (k < 0) break;
      seen[k] = true;
      for (let j = 1; j < nodes.length; j++) {
        if (seen[j]) continue;
        const d = low2 + gap(nodes[k], nodes[j]);
        if (d < cost[j] && this.visible(nodes[k], nodes[j])) {
          cost[j] = d;
          prev2[j] = k;
        }
      }
    }
    let best = Infinity, len2 = Infinity, end = -1, chosen;
    for (const g2 of this.positions(x, y)) {
      const miss = gap(g2, at5);
      if (miss > best + EPS) break;
      for (let i = 0; i < nodes.length; i++) {
        const d = cost[i] + gap(g2, nodes[i]);
        if (d < len2 && this.visible(nodes[i], g2)) {
          best = miss;
          len2 = d;
          end = i;
          chosen = g2;
        }
      }
    }
    if (!chosen) {
      this.stop();
      return false;
    }
    const path6 = [chosen];
    for (let j = end; j > 0; j = prev2[j]) path6.unshift(nodes[j]);
    return this.follow(path6);
  }
  follow(path6) {
    if (gap(this, path6.at(-1)) < EPS) {
      this.stop();
      return true;
    }
    this.path = path6;
    this.goal = path6.at(-1);
    this.moving = true;
    return true;
  }
  advance(s) {
    let travelled = 0;
    while (this.path.length) {
      const to = this.path[0], d = gap(this, to);
      if (s + EPS < d) {
        this.x += s * (to.x - this.x) / d;
        this.y += s * (to.y - this.y) / d;
        return travelled + s;
      }
      this.x = to.x;
      this.y = to.y;
      this.path.shift();
      travelled += d;
      s = Math.max(0, s - d);
    }
    this.goal = null;
    return travelled;
  }
  // Integrate contact and clearance events inside the same tick. Once the
  // moving foot gets past a corner it can walk diagonally again immediately.
  steer(s, ax, ay) {
    const [l, t, r, b] = this.bounds;
    let travelled = 0;
    for (let k = 0; s > EPS && k < 8 + this.blocks.length * 5; k++) {
      const x = this.x, y = this.y;
      let u = ax, v = ay, h = s, edgeX = null, edgeY = null;
      if (x <= l && u < 0 || x >= r && u > 0) u = 0;
      if (y <= t && v < 0 || y >= b && v > 0) v = 0;
      for (const [a, c, d, e2] of this.blocks) {
        const intoX = x === a && u > 0 || x === d && u < 0;
        const intoY = y === c && v > 0 || y === e2 && v < 0;
        const corner = intoX && intoY;
        if (intoX && (y > c && y < e2 || corner && Math.abs(u) <= Math.abs(v / Z2))) {
          u = 0;
          if (v) {
            const q = v > 0 ? e2 : c, dt = (q - y) / v;
            if (dt < h) {
              h = dt;
              edgeY = q;
            }
          }
        } else if (intoY && (x > a && x < d || corner)) {
          v = 0;
          if (u) {
            const q = u > 0 ? d : a, dt = (q - x) / u;
            if (dt < h) {
              h = dt;
              edgeX = q;
            }
          }
        }
      }
      if (!u && !v) break;
      if (u) {
        const q = u > 0 ? r : l, dt = (q - x) / u;
        if (dt < h) {
          h = dt;
          edgeX = q;
          edgeY = null;
        }
      }
      if (v) {
        const q = v > 0 ? b : t, dt = (q - y) / v;
        if (dt < h) {
          h = dt;
          edgeY = q;
          edgeX = null;
        }
      }
      const hit2 = contact(x, y, u * h, v * h, this.blocks);
      if (hit2) {
        h *= hit2.f;
        edgeX = hit2.blockX ? hit2.edge : null;
        edgeY = hit2.blockX ? null : hit2.edge;
      }
      this.x = edgeX ?? x + u * h;
      this.y = edgeY ?? y + v * h;
      travelled += len(this.x - x, this.y - y);
      s -= h;
      if (!h) break;
    }
    return travelled;
  }
  tick(dt, ax = 0, ay = 0, pathCap = TAP) {
    if (!(dt > 0) || !Number.isFinite(dt)) return 0;
    const magnitude = Math.hypot(ax, ay);
    const cap2 = Number.isFinite(magnitude) ? stickCap(magnitude) : 0;
    const x = this.x, y = this.y;
    let travel2 = 0;
    if (cap2) {
      this.goal = null;
      this.path.length = 0;
      const [s, v] = profile2(this.drive, cap2, dt);
      travel2 = this.steer(s, ax / magnitude, Z2 * ay / magnitude);
      this.drive = travel2 > EPS ? v : 0;
    } else if (this.goal) {
      let remaining = gap(this, this.path[0]);
      for (let i = 1; i < this.path.length; i++) remaining += gap(this.path[i - 1], this.path[i]);
      const [s, v] = profile2(this.drive, Math.min(TAP, pathCap), dt, remaining);
      travel2 = this.advance(s);
      this.drive = v;
    } else {
      if (this.moving) this.stop();
      return 0;
    }
    this.dist += travel2;
    if (!cap2 && !this.goal || travel2 < EPS) {
      if (!this.goal && (this.drive || this.moving || this.vx || this.vy)) this.stop();
      return travel2;
    }
    this.vx = (this.x - x) / dt;
    this.vy = (this.y - y) / dt;
    this.speed = travel2 / dt;
    this.moving = true;
    return travel2;
  }
};

// water.js
var clamp7 = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
var spring = 121;
var damp = 3.65;
var omega = Math.sqrt(spring - damp * damp);
var lag = 0.084;
var Water = class {
  constructor() {
    this.mistakes = 0;
    this.reset();
  }
  reset() {
    this.prevX = this.prevY = this.x = this.y = this.u = this.v = this.risk = this.splash = this.grace = this.cool = 0;
    this.curd = 0;
    this.jerkAge = 0.23;
  }
  get level() {
    return Math.tanh(1.48 * (this.x + 0.49 * this.y));
  }
  get danger() {
    return clamp7(Math.max(Math.hypot(this.x, this.y) * 0.8, this.risk), 0, 1);
  }
  impulse(x, y = 0) {
    this.u += x;
    this.v += y;
  }
  tick(dt, p2, assistance = false, shock = 0) {
    if (!(dt > 0) || !Number.isFinite(dt)) return "";
    const vx = p2.vx / 455, vy = p2.vy / (455 * 0.55), aid = assistance ? 0.6 : 1;
    const dx = this.prevX - vx, dy = this.prevY - vy, d = Math.hypot(dx, dy);
    const abrupt = vx * this.prevX + vy * this.prevY < -0.22;
    const gain = (p2.goal ? 5.5 : 8.25) * aid;
    this.prevX = vx;
    this.prevY = vy;
    const speed = p2.speed ?? 455 * Math.hypot(vx, vy);
    const stride2 = clamp7((speed - 145) / 120, 0, 1);
    const shake = shock * (0.19 + 0.81 * stride2) * aid * aid;
    const baseX = (dx * gain / dt + shake) / spring, baseY = dy * gain / dt / spring;
    const scale2 = Math.exp(-damp * dt);
    const c = scale2 * Math.cos(omega * dt), s = scale2 * Math.sin(omega * dt) / omega;
    const a = c + damp * s, b = c - damp * s;
    const old = this.level, x = this.x - baseX, y = this.y - baseY;
    this.x = baseX + a * x + s * this.u;
    this.y = baseY + a * y + s * this.v;
    this.u = b * this.u - spring * s * x;
    this.v = b * this.v - spring * s * y;
    const follow = -Math.expm1(-dt / lag);
    this.curd += (old - this.curd) * follow + (this.level - old) * (1 - follow * lag / dt);
    const amp = Math.hypot(this.x, this.y);
    this.splash = Math.max(0, this.splash - dt);
    this.cool = Math.max(0, this.cool - dt);
    if (this.grace > 0) {
      this.grace = Math.max(0, this.grace - dt);
      return "";
    }
    this.jerkAge += dt;
    const weight = abrupt ? 0.23 : d > 0.62 && speed > 200 ? 0.125 : 0;
    const knock = weight * d * Math.min(1, this.jerkAge / 0.23);
    if (knock) this.jerkAge = 0;
    const vibration = Math.abs(shake) > 84 && speed > 220 ? 1.9 : 0;
    const balance = speed < 38 ? -1.72 : amp > 0.83 ? 0.94 : -0.67;
    this.risk = clamp7(this.risk + (balance + vibration) * dt + knock * aid, 0, 1.65);
    if (this.risk > 1.14) {
      this.mistakes++;
      this.reset();
      this.grace = 1.25;
      return "spill";
    }
    if (!this.cool && (amp > 0.8 || this.risk > 0.42 && speed > 38)) {
      this.splash = 0.47;
      this.cool = 0.57;
      return "drip";
    }
    return "";
  }
};

// story163.js
var { sin: sin6, cos: cos6, abs: abs5, hypot: hypot5, PI: PI5, min: min5, max: max5 } = Math;
var clamp8 = (v, l = 0, h = 1) => max5(l, min5(h, v));
var ink12 = "#48332d";
var cream4 = "#fff5d7";
var green = "#5c987d";
var point = (x, y, label) => ({ x, y, label });
var close = (p2, q, d = 40) => hypot5(p2.x - q.x, (p2.y - q.y) * 1.3) < d;
var tracks = {
  bell: [point(720, 425, "聽右方車鈴"), point(370, 365, "聽近路口"), point(815, 378, "追近車鈴"), point(145, 430, "最後一聲"), point(645, 443, "辨認去向")],
  memory: [point(710, 372, "看露台"), point(270, 432, "看街角"), point(780, 443, "看出口"), point(400, 367, "記住轉角"), point(145, 430, "沿來路折返")],
  story: [point(235, 420, "聽聽客人"), point(460, 365, "看看另一桌"), point(705, 427, "把藍盆挪穩"), point(380, 440, "離座道別")],
  plan: [point(185, 425, "看工程路牌"), point(430, 368, "沿上方空位"), point(690, 437, "等街坊先過"), point(820, 368, "查看出口")],
  market: [point(560, 382, "叫朋友"), point(245, 405, "截住南瓜"), point(720, 448, "截住南瓜"), point(350, 366, "截住南瓜"), point(790, 430, "告別")],
  ball: [point(220, 402, "等小狗"), point(610, 370, "回傳"), point(330, 445, "回傳"), point(790, 395, "最後一球")]
};
var captions = {
  bell: ["車鈴在右邊！", "聲音轉近路口了。", "別走得太快，聽清楚。", "那邊又傳來車鈴。", "認得去向了，準備追上去！"],
  memory: ["先看清晾衣服的露台。", "記住剛才經過的轉角。", "看看後巷的出口。", "從另一邊看，方向會不同。", "記住了，返回住宅街。"],
  story: ["兩位客人正在談話。", "靠近另一桌，留意他們的反應。", "雙手托着藍盆，放慢腳步。", "休息夠了，該回家喇！"],
  plan: ["先看看路邊的施工情況。", "沿空位走，別撞上木箱。", "等路過的人讓出空位。", "路口安全了，繼續走。"],
  market: ["先向朋友打聲招呼。", "南瓜向這邊滾過來！", "另一個南瓜走了另一邊！", "最後一個，捧穩豆腐！", "朋友收拾好東西了，出發。"],
  ball: ["小狗在等你。", "雙手拿着豆腐，用腳回傳。", "別讓盆中的水灑出來。", "小狗跑到另一邊了。", "等它走近一點。", "最後一球，然後回家。"]
};
function text(g2, s, x, y, sz = 22, color2 = ink12) {
  g2.font = "700 " + sz + 'px "PingFang HK","Noto Sans CJK HK","Microsoft JhengHei",sans-serif';
  g2.fillStyle = color2;
  g2.textAlign = "center";
  g2.textBaseline = "middle";
  g2.fillText(s, x, y);
}
function rounded(g2, x, y, w, h, c) {
  g2.beginPath();
  g2.roundRect(x, y, w, h, 11);
  g2.fillStyle = c;
  g2.fill();
  g2.strokeStyle = ink12;
  g2.lineWidth = 1.6;
  g2.stroke();
}
function oval9(g2, x, y, rx, ry, fill) {
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, 0, 0, PI5 * 2);
  g2.fillStyle = fill;
  g2.fill();
}
var hasStory = (id) => Object.hasOwn(tracks, id);
function storyInterlude(id, r, p2, state = {}) {
  const route2 = tracks[id], total2 = route2.length;
  let k = clamp8(Math.floor(Number(state?.round) || 0), 0, total2 - 1), t = 0, age = 0, stage = "seek", reaction = 0, hitAt = 0, aim = false, spoken2 = false, outcome = "", lastSound = -10;
  let q = route2[k], ballX = 0, ballY2 = 0, rollFrom = 0;
  const object = () => id === "market" && k > 0 && k < total2 - 1 ? "pumpkin" : id === "ball" && k > 0 ? "ball" : "";
  function reset() {
    q = route2[k];
    age = 0;
    stage = "seek";
    reaction = 0;
    aim = false;
    spoken2 = false;
    lastSound = -10;
    rollFrom = q.x < 480 ? 895 : 70;
    ballX = rollFrom;
    ballY2 = q.y;
    if (id === "bell") r.cue("bell", 0, (q.x - 480) / 480 * 0.62);
    r.line?.(captions[id][k], 2.8);
  }
  reset();
  function arrive(mode = "touch") {
    if (stage !== "seek") return;
    stage = "reaction";
    reaction = 0;
    hitAt = t;
    aim = false;
    outcome = mode;
    p2.stop();
    if (id === "market" && object()) {
      r.sound("bounce");
      r.cue("rolling");
    } else if (id === "ball" && object()) r.sound("bounce");
    else if (id === "bell") r.cue("wheel");
    else if (id === "story" && k === 0) r.cue("couple");
    else r.sound(id === "plan" ? "wooden" : "click");
    r.line?.(id === "market" && object() ? mode === "foot" ? "用腳截住了！" : "小心避過，豆腐還在。" : id === "ball" && object() ? "接住了！" : id === "story" && k === 1 ? "客人望過來了，扮冇事！" : captions[id][k], 2.4);
  }
  const game = {
    get state() {
      return { round: k };
    },
    get stage() {
      return stage;
    },
    get target() {
      return q;
    },
    get progress() {
      return (k + (stage === "reaction" ? 0.8 : 0)) / total2;
    },
    get label() {
      return stage === "reaction" ? "繼續" : object() ? "截停" : id === "bell" ? "聽聲" : id === "story" ? "互動" : "前往";
    },
    get task() {
      return stage === "reaction" ? "完成這個動作，準備下一步" : captions[id][k];
    },
    get sub() {
      return stage === "reaction" ? id === "ball" && object() ? "小狗追住個波！" : id === "market" && object() ? "小心豆腐！" : captions[id][k] : captions[id][k];
    },
    answer() {
      if (stage === "reaction") return;
      if (object() && close(p2, { x: ballX, y: ballY2 }, 95)) {
        arrive("foot");
        return;
      }
      p2.target(q.x, q.y);
      aim = true;
    },
    tap(x, y) {
      if (stage !== "seek") return;
      if (object() && hypot5(x - ballX, y - ballY2) < 90) {
        p2.target(q.x, q.y);
        aim = true;
        return;
      }
      p2.target(x, y);
      aim = close({ x, y }, q, 95);
    },
    tick(dt) {
      t += dt;
      age += dt;
      if (stage === "reaction") {
        reaction += dt;
        if (reaction >= 1.8) {
          if (++k >= total2) return true;
          reset();
        }
        return false;
      }
      if (id === "bell" && age - lastSound > 4.5) {
        lastSound = age;
        r.cue("bell", 0, (q.x - 480) / 480 * 0.62);
      }
      if (object()) {
        const duration2 = id === "market" ? 3.1 : 3.8;
        const f = age % duration2 / duration2;
        ballX = rollFrom + (q.x - rollFrom) * clamp8(f / 0.7);
        ballY2 = q.y + sin6(f * PI5) * 12;
        if (close(p2, { x: ballX, y: ballY2 }, 40) && f > 0.28) {
          arrive("foot");
          return false;
        }
        if (close(p2, q, 48) && p2.speed < 42 && f > 0.55) {
          arrive("foot");
          return false;
        }
      } else if (close(p2, q, 46) && p2.speed < 65) {
        arrive();
        return false;
      }
      return false;
    },
    render(g2) {
      const selected = stage === "reaction";
      if (object()) {
        let x = ballX, y = ballY2;
        if (selected) {
          const f = clamp8(reaction / 1.03);
          x = q.x + (760 - q.x) * f;
          y = q.y - 8 * sin6(f * PI5);
        }
        oval9(g2, x, y, 22, 6, "#392f4740");
        prop(g2, object(), x, y, object() === "ball" ? 46 : 50, t * 3.8);
        if (id === "ball") {
          const xx = selected ? q.x + (760 - q.x) * clamp8(reaction / 1.03) : rollFrom;
          neighbour(g2, "dog", xx, clamp8(q.y - 48, 335, 420), 67, t, { face: q.x < xx ? -1 : 1, walk: selected });
        }
      }
      if (id === "plan" && stage === "seek") {
        for (const v of [[305, 442], [565, 400]]) {
          oval9(g2, v[0], v[1] + 4, 38, 7, "#34283333");
          prop(g2, "cone", v[0], v[1], 47);
        }
      }
      if (id === "memory" && stage === "seek") text(g2, q.label, q.x, clamp8(q.y - 82, 160, 360), 20);
      oval9(g2, q.x, q.y, 39, 12, selected ? "#80af92aa" : "#f6d36ca8");
      g2.strokeStyle = selected ? green : ink12;
      g2.lineWidth = 2;
      g2.beginPath();
      g2.ellipse(q.x, q.y, 39, 12, 0, 0, PI5 * 2);
      g2.stroke();
      if (id === "bell" && !selected) {
        for (let j = 0; j < 3; j++) {
          const z = 34 + j * 14 + 5 * sin6(t * 5);
          g2.strokeStyle = "#efb655";
          g2.lineWidth = 2;
          g2.beginPath();
          g2.arc(q.x, q.y - 118, z, (j % 2 ? -0.9 : 0.1) - PI5 * 0.5, 0.9 - PI5 * 0.5);
          g2.stroke();
        }
        text(g2, "叮！", q.x, q.y - 115, 27);
      }
      text(g2, selected ? "✓" : q.label, q.x, q.y - 29, 19, selected ? green : ink12);
      rounded(g2, 224, 73, 512, 64, cream4);
      text(g2, { bell: "辨認車鈴", memory: "後巷地標", market: "菜檔小插曲", story: "茶座小插曲", plan: "觀察路面", ball: "腳下傳球" }[id] + "　" + (k + 1) + " / " + total2, 480, 94, 22);
      text(g2, this.task, 480, 120, 16, "#675b4e");
    }
  };
  return game;
}

// neighbourhood162.js
var clamp9 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
var dist = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 1.35);
var ink13 = "#493c37";
var paper3 = "#fff8e5";
var dark = "#293c44";
var green2 = "#527f68";
var amber = "#d89446";
var names5 = { room: "客廳", entry: "玄關", gate: "家門前", lane: "住宅街", alley: "後巷", estate: "豆腐檔", market: "菜檔", cafe: "露天茶座", works: "工程路段", park: "公園" };
var links = { room: ["entry"], entry: ["room", "gate"], gate: ["entry", "lane", "park"], lane: ["gate", "alley", "estate"], alley: ["lane", "estate"], estate: ["alley", "lane", "market"], market: ["estate", "cafe"], cafe: ["market", "works"], works: ["cafe", "park"], park: ["works", "gate"] };
var spots = {
  room: { x: 425, y: 390, npc: null, caption: "矮桌" },
  entry: { x: 420, y: 456, npc: null, caption: "鞋櫃" },
  gate: { x: 210, y: 386, npc: "dog", caption: "小狗" },
  lane: { x: 590, y: 385, npc: "lady", caption: "街坊" },
  alley: { x: 320, y: 405, npc: "aunt", caption: "街坊" },
  estate: { x: 530, y: 402, npc: "vendor", caption: "小販" },
  market: { x: 560, y: 393, npc: "kazama", caption: "朋友" },
  cafe: { x: 380, y: 394, npc: "man", caption: "客人" },
  works: { x: 460, y: 430, npc: "lady", caption: "街坊" },
  park: { x: 610, y: 407, npc: "dog", caption: "小狗" }
};
var notes = { room: "今天的差事已經完成。", entry: "鞋子要擺好才不會絆倒人。", gate: "門口的狗狗也想出去散步。", lane: "紅色信箱旁有一條較寬的街。", alley: "晾衣服的方向可以幫你認路。", estate: "小販正在整理空盆。", market: "別擋着別人買菜。", cafe: "坐一會兒，看看其他人在做甚麼。", works: "聽清楚提示，才走到前面。", park: "原來公園可以兜回家門前。" };
var rules = {
  outbound: { title: "追蹤小販", start: "gate", required: ["bell", "memory"], zones: ["gate", "lane", "alley", "estate"], finish: "lane", carry: "empty" },
  return162: { title: "豆腐的回程", start: "estate", required: ["balance"], zones: ["estate", "alley", "lane", "gate"], finish: "lane", carry: "full" },
  market162: { title: "菜檔小插曲", start: "market", required: ["market"], zones: ["market", "estate", "cafe"], finish: "market", carry: "full" },
  cafe162: { title: "茶座的笑話", start: "cafe", required: ["story"], zones: ["cafe", "market"], finish: "cafe", carry: "full" },
  works162: { title: "路面有變", start: "works", required: ["plan"], zones: ["works", "cafe", "park"], finish: "works", carry: "full" },
  park162: { title: "公園小挑戰", start: "park", required: ["ball"], zones: ["park", "gate"], finish: "park", carry: "full" },
  wander: { title: "自由探索", start: "room", required: [], zones: Object.keys(names5), finish: "room", carry: "" }
};
var goals = { bell: "在住宅街辨認車鈴", memory: "在後巷記住地標", balance: "在豆腐檔試捧穩藍盆", directions: "在後巷找回正確路向", market: "幫朋友截住滾動的南瓜", story: "在茶座觀察客人", plan: "沿工程路段找安全空位", ball: "與小狗玩腳下傳球" };
var taskZone = { bell: "lane", memory: "alley", balance: "estate", directions: "alley", market: "market", story: "cafe", plan: "works", ball: "park" };
var freeActivities = { lane: "bell", alley: "memory", estate: "balance", market: "market", cafe: "story", works: "plan", park: "ball" };
function box(g2, x, y, w, h, c = paper3, stroke2 = ink13, r = 14) {
  g2.beginPath();
  g2.roundRect(x, y, w, h, r);
  g2.fillStyle = c;
  g2.fill();
  if (stroke2) {
    g2.lineWidth = 2;
    g2.strokeStyle = stroke2;
    g2.stroke();
  }
}
function txt2(g2, s, x, y, size = 20, align = "left", color2 = ink13, weight = 600) {
  g2.font = weight + " " + size + 'px "PingFang HK","Noto Sans CJK HK","Microsoft JhengHei",sans-serif';
  g2.fillStyle = color2;
  g2.textAlign = align;
  g2.textBaseline = "middle";
  g2.fillText(s, x, y);
}
function oval10(g2, x, y, w, h, col2, stroke2 = null) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  g2.fillStyle = col2;
  g2.fill();
  if (stroke2) {
    g2.strokeStyle = stroke2;
    g2.lineWidth = 2;
    g2.stroke();
  }
}
function btn(g2, b, selected = false, muted = false) {
  box(g2, b.x, b.y, b.w, b.h, selected ? "#f6d998" : muted ? "#ded9c8" : paper3, selected ? "#93643b" : ink13, 12);
  txt2(g2, b.label, b.x + b.w / 2, b.y + b.h / 2, b.size || 22, "center", ink13, 700);
}
function hit(b, x, y) {
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
}
var button = (id, label, x, y, w, h = 52, size = 22) => ({ id, label, x, y, w, h, size });
var landmarks = ["紅信箱", "黃衣服", "花盆", "木箱", "路牌", "單車"];
var icons = ["#c65d4c", "#e4b94b", "#78a57f", "#b48a66", "#6d91ae", "#c088a2"];
var sequences = [[0, 2, 1], [4, 1, 3, 0], [5, 2, 0, 4], [1, 3, 5, 4, 2], [2, 0, 3, 1, 5, 4]];
var bell = [0, 2, 1, 0, 1, 2, 2, 0, 1, 2];
var produce = ["南瓜", "番茄", "青椒", "蘿蔔", "洋蔥", "粟米"];
var orders = [[0, 2], [4, 1, 3], [5, 0, 4], [2, 3, 1, 5], [1, 4, 2, 0], [3, 5, 0, 2]];
var conversations = [
  ["客人說：「我的茶不夠甜。」", "他指着桌上的甚麼？", ["糖罐", "杯墊", "餐牌"], 0],
  ["另一位客人說：「今天很熱。」", "他最可能想要甚麼？", ["熱毛巾", "冰水", "大衣"], 1],
  ["客人把兩杯茶調轉，忘了哪杯是自己的。", "哪個辦法最合適？", ["兩杯都喝", "叫人重買", "先問清楚"], 2],
  ["客人找不到小匙，望向桌下。", "你如何幫忙？", ["看看椅旁", "敲桌子", "把茶倒掉"], 0],
  ["有人準備離開，還在找東西。", "他應該先檢查甚麼？", ["天空", "自己的座位", "隔壁桌的包"], 1],
  ["小朋友準備帶着豆腐走。", "哪個動作最穩妥？", ["轉身飛跑", "單手舉起", "雙手托住"], 2]
];
var boards = [
  { cells: [0, 1, 5, 6, 10, 11, 15, 16, 17, 18, 19], blocked: [2, 3, 7, 8, 12, 13], start: 0, end: 19 },
  { cells: [0, 5, 10, 15, 16, 17, 12, 7, 8, 9, 14, 19], blocked: [1, 2, 6, 11, 13, 18], start: 0, end: 19 },
  { cells: [0, 1, 2, 7, 8, 13, 12, 11, 16, 17, 18, 19], blocked: [3, 4, 5, 6, 9, 10, 14, 15], start: 0, end: 19 },
  { cells: [0, 1, 6, 7, 12, 17, 18, 19], blocked: [2, 3, 5, 8, 10, 11, 13, 14, 16], start: 0, end: 19 }
];
var directionQs = [
  ["小販在你面向紅信箱的左邊，回家要轉向紅信箱。", "跟着信箱", "離開信箱", "走回豆腐檔", 0],
  ["你走到黃衣服露台，而小販在身後。哪條路可通往住宅街？", "回到小販", "沿露台旁小巷", "一直走向死巷", 1],
  ["兩條路都能過，左面有斜坡，右面平坦。你手上有豆腐。", "跑下斜坡", "閉眼過去", "走平坦路", 2],
  ["前面有街坊，旁邊有很窄的空位。", "慢下來借過", "撞開他們", "跳過去", 0],
  ["辨認回程地標：紅信箱、黃衣服、花盆。你已見過前兩個。", "再找信箱", "找花盆", "回到小販", 1],
  ["靠近家門時，盆中的水向前晃。", "急轉彎", "跑快一點", "先減速", 2]
];
function caption(g2, title, sub2) {
  box(g2, 125, 88, 710, 345, paper3, ink13, 19);
  txt2(g2, title, 480, 121, 29, "center", ink13, 800);
  txt2(g2, sub2, 480, 156, 18, "center", "#725f50", 500);
}
function progressBar(g2, n, total2, x = 252, y = 418, w = 456) {
  box(g2, x, y, w, 8, "#dfd5bd", null, 4);
  box(g2, x, y, Math.max(3, w * clamp9(n / total2)), 8, green2, null, 4);
}
function tiny(g2, s, x, y) {
  txt2(g2, s, x, y, 17, "center", "#73584b", 500);
}
function makeGame(kind, state = null, r = null) {
  let round = Math.max(0, Number(state?.round) || 0), phase = "ready", timer = 0, cursor = 0, msg = "", highlight2 = 0, mistakes = 0, played = 0, score2 = 0;
  let path6 = [], selected = [], ballX = 0, power = 0.5, charge = 0, aim = 480, result = 0;
  const max16 = { bell: bell.length, memory: sequences.length, market: orders.length, directions: directionQs.length, story: conversations.length, plan: boards.length, ball: 9 }[kind] || 1;
  round = clamp9(round, 0, max16);
  const gme = {
    kind,
    done: false,
    get progress() {
      return round / max16;
    },
    get label() {
      return phase === "ready" ? "開始" : phase === "show" ? "觀察" : kind === "ball" ? "踢球" : kind === "plan" ? "下一格" : kind === "memory" || kind === "market" ? "選取" : "確認";
    },
    get task() {
      return goals[kind] || "自由小活動";
    },
    get feedback() {
      return msg;
    },
    get state() {
      return { round };
    },
    get buttons() {
      return buttons2();
    },
    tick(dt, x, y) {
      timer += dt;
      played += dt;
      if (phase === "show") {
        const list = kind === "memory" ? sequences[round] : kind === "market" ? orders[round] : null;
        if (kind === "bell" && timer >= 2.8 || list && timer >= list.length * 1 + 1.25) {
          phase = "input";
          timer = 0;
          cursor = 0;
          msg = "";
        }
      } else if (phase === "feedback" && timer >= 1.25) {
        if (round >= max16) {
          gme.done = true;
          return;
        }
        phase = "ready";
        timer = 0;
        cursor = 0;
        path6 = [];
        selected = [];
        msg = "";
      }
      if (phase === "input") {
        if (kind === "ball") {
          if (Math.abs(x) > 0.12) aim = clamp9(aim + x * dt * 380, 245, 715);
          power = 0.5 + 0.48 * Math.sin(timer * 2.7);
        } else if (Math.abs(x) > 0.35 && highlight2 <= 0) {
          cursor = (cursor + (x > 0 ? 1 : -1) + buttons2().length) % buttons2().length;
          highlight2 = 0.24;
        } else if (Math.abs(y) > 0.35 && highlight2 <= 0 && kind === "plan") {
          cursor = clamp9(cursor + (y > 0 ? 5 : -5), 0, 19);
          highlight2 = 0.24;
        }
      }
      highlight2 = Math.max(0, highlight2 - dt);
    },
    answer() {
      if (phase === "ready") return begin2();
      if (phase === "input") {
        if (kind === "ball") return kick();
        const b = buttons2()[cursor];
        if (b) choose2(b.id);
      }
    },
    tap(x, y) {
      if (phase === "ready") {
        begin2();
        return;
      }
      if (phase !== "input") return;
      if (kind === "ball") {
        aim = clamp9(x, 245, 715);
        kick();
        return;
      }
      const b = buttons2().find((b2) => hit(b2, x, y));
      if (b) choose2(b.id);
    },
    render
  };
  if (round >= max16) {
    gme.done = true;
    return gme;
  }
  function begin2() {
    phase = ["bell", "memory"].includes(kind) ? "show" : "input";
    timer = 0;
    msg = "";
    selected = [];
    path6 = [boards[round]?.start ?? 0];
    score2 = 0;
    cursor = 0;
    aim = 480;
    ballX = 0;
    if (kind === "bell") r?.cue("bell", 0, (bell[round] - 1) * 0.7);
  }
  function pass(text2) {
    round++;
    phase = "feedback";
    timer = 0;
    msg = text2;
  }
  function retry(text2) {
    mistakes++;
    msg = text2;
    timer = 0;
  }
  function choose2(id) {
    const n = Number(id);
    if (kind === "bell") {
      if (n === bell[round]) pass("方向正確！");
      else retry("再看看車鈴出現的位置。");
    }
    if (kind === "memory" || kind === "market") {
      const list = kind === "memory" ? sequences[round] : orders[round];
      if (kind === "memory" ? n === list[selected.length] : list.includes(n) && !selected.includes(n)) {
        selected.push(n);
        msg = "";
        if (selected.length === list.length) pass("記得一清二楚！");
      } else if (kind === "market") {
        msg = selected.includes(n) ? "這件貨品已經選了。" : "這件貨品不在貨單上。";
      } else {
        selected = [];
        phase = "show";
        timer = 0;
        msg = "再觀察一次，不用趕。";
      }
    }
    if (kind === "directions" || kind === "story") {
      const q = kind === "directions" ? directionQs[round] : conversations[round];
      const ok = kind === "directions" ? q[4] : q[3];
      if (kind === "story") {
        pass(n === ok ? "客人笑着點頭。" : "客人愣了一下，忍不住笑了。");
        r?.sound("chuckle");
      } else if (n === ok) pass("選對了！");
      else retry("想想剛才聽到的線索，再試。");
    }
    if (kind === "plan") {
      const q = boards[round], last = path6.at(-1);
      if (n === path6.at(-2)) {
        path6.pop();
        msg = "可以改道";
        return;
      }
      if (n === last) return;
      if (Math.abs(n % 5 - last % 5) + Math.abs(Math.floor(n / 5) - Math.floor(last / 5)) !== 1) {
        retry("只能沿相鄰格行走。");
        return;
      }
      if (q.blocked.includes(n)) {
        retry("這格有工程，繞開吧。");
        return;
      }
      path6.push(n);
      msg = "";
      if (n === q.end) pass("路線通了！");
    }
  }
  function kick() {
    const target = 480 + 205 * Math.sin(timer * 1.15 + round * 0.85);
    const delta = Math.abs(aim - target), force = Math.abs(power - 0.55);
    if (delta < 72 && force < 0.31) {
      result = 1;
      pass("好球！");
    } else {
      result = -1;
      retry("等力度合適，再把球踢向空位。");
    }
  }
  function buttons2() {
    if (phase !== "input") return [];
    if (kind === "bell") return ["左面", "中間", "右面"].map((s, i) => button(i, s, 220 + i * 175, 278, 165, 62));
    if (kind === "memory" || kind === "market") return (kind === "memory" ? landmarks : produce).map((s, i) => button(i, s, 191 + i % 3 * 194, 205 + Math.floor(i / 3) * 79, 184, 68));
    if (kind === "story" || kind === "directions") {
      const q = kind === "story" ? conversations[round] : directionQs[round], opts = kind === "story" ? q[2] : q.slice(1, 4);
      return opts.map((s, i) => button(i, s, 208, 246 + i * 50, 544, 45, 20));
    }
    if (kind === "plan") return Array.from({ length: 20 }, (_, i) => button(i, "", 280 + i % 5 * 80, 175 + Math.floor(i / 5) * 51, 75, 46));
    return [];
  }
  function render(g2) {
    if (gme.done) return;
    caption(g2, goals[kind], round < max16 ? "第 " + (round + 1) + " / " + max16 + " 關" : "完成");
    if (phase === "ready") {
      const tips = { bell: "先看車鈴從哪邊響起，然後選出方向。", memory: "記住依次出現的地標，再按相同次序。", market: "按照貨單指認貨品，不用放下藍盆。", directions: "看清街景線索，選擇最合適的走法。", story: "聽一段對話，再做出自然反應。", plan: "從入口逐格鋪出一條安全路線。", ball: "移動準星，力度適中時把球踢進空位。" };
      txt2(g2, tips[kind], 480, 239, 22, "center");
      btn(g2, button("start", "開始", 355, 290, 250, 67), true);
      tiny(g2, "按互動鍵或點擊開始", 480, 379);
    } else if (phase === "show") {
      if (kind === "bell") {
        const x = 270 + bell[round] * 210;
        for (let i = 0; i < 3; i++) box(g2, 210 + i * 180, 198, 165, 124, "#e0e8de", null, 15);
        const a = 0.7 + 0.3 * Math.sin(timer * 8);
        oval10(g2, x, 258, 29 * a, 29 * a, amber, ink13);
        for (let i = 1; i <= 3; i++) {
          g2.strokeStyle = "#b88a4b";
          g2.lineWidth = 3;
          g2.beginPath();
          g2.arc(x, 258, 28 + i * 10, -1.1, 1.1);
          g2.stroke();
          g2.beginPath();
          g2.arc(x, 258, 28 + i * 10, 2.04, 4.24);
          g2.stroke();
        }
        txt2(g2, "叮！", x, 200, 28, "center", dark);
      } else {
        const list = kind === "memory" ? sequences[round] : orders[round];
        const i = Math.min(list.length - 1, Math.floor(timer)), n = list[i];
        box(g2, 364, 194, 232, 130, icons[n], ink13, 16);
        txt2(g2, (kind === "memory" ? landmarks : produce)[n], 480, 259, 37, "center", "#fff", 800);
        txt2(g2, i + 1 + " / " + list.length, 480, 350, 22, "center");
      }
    } else if (phase === "feedback") {
      txt2(g2, msg, 480, 242, 34, "center", green2, 800);
      tiny(g2, round === max16 ? "全部完成" : "繼續下一關", 480, 310);
    } else if (kind === "ball") {
      const target = 480 + 205 * Math.sin(timer * 1.15 + round * 0.85);
      box(g2, 215, 200, 530, 92, "#c1d1af", null, 14);
      box(g2, target - 57, 207, 114, 77, "#7ca18b", green2, 10);
      oval10(g2, aim, 285, 13, 13, "#f8f6e4", ink13);
      g2.strokeStyle = ink13;
      g2.lineWidth = 3;
      g2.beginPath();
      g2.moveTo(aim, 285);
      g2.lineTo(aim, 229);
      g2.stroke();
      box(g2, 263, 329, 434, 22, "#e4d4af", ink13, 7);
      box(g2, 366, 331, 230, 18, "#86ad87", null, 5);
      oval10(g2, 263 + 434 * power, 340, 8, 18, "#b65c46", ink13);
      tiny(g2, "點目標或用控制桿瞄準；按互動踢球", 480, 383);
    } else if (kind === "plan") {
      const q = boards[round];
      for (const b of buttons2()) {
        const i = Number(b.id);
        box(g2, b.x, b.y, b.w, b.h, q.blocked.includes(i) ? "#bc8d78" : path6.includes(i) ? "#80ac8c" : "#e9dfc5", i === cursor ? dark : "#c6b59e", 7);
        if (i === q.start || i === q.end) txt2(g2, i === q.start ? "入口" : "出口", b.x + b.w / 2, b.y + 23, 17, "center");
        else if (q.blocked.includes(i)) txt2(g2, "×", b.x + b.w / 2, b.y + 23, 25, "center", "#fff4dc");
      }
      tiny(g2, "選擇相鄰格，亦可按上一格退回", 480, 392);
    } else {
      if (kind === "directions" || kind === "story") {
        const q = kind === "story" ? conversations[round] : directionQs[round];
        txt2(g2, q[0], 480, 187, 20, "center", ink13);
        if (kind === "story") txt2(g2, q[1], 480, 217, 18, "center");
        else tiny(g2, "哪個選擇比較好？", 480, 218);
      }
      if (kind === "market") tiny(g2, "貨單：" + orders[round].map((i) => produce[i]).join("、") + "　已選 " + selected.length + "/" + orders[round].length, 480, 185);
      if (kind === "memory") tiny(g2, "已選 " + selected.length + " / " + sequences[round].length, 480, 185);
      for (const b of buttons2()) btn(g2, b, Number(b.id) === cursor || selected.includes(Number(b.id)));
    }
    if (msg && phase === "input") tiny(g2, msg, 480, 404);
    progressBar(g2, round, max16);
  }
  return gme;
}
function neighbourhood(r, kind, save2) {
  const rule = kind === "wander" ? { ...rules.wander, carry: r.step === "free" ? "" : r.carry === "full" ? "full" : r.carry === "empty" ? "empty" : "" } : rules[kind], permitted = new Set(Object.keys(names5));
  const done = new Set((save2?.done || []).filter((x) => Object.hasOwn(goals, x)));
  const visited = new Set((save2?.visited || []).filter((x) => permitted.has(x)));
  const attempts = save2?.attempts && typeof save2.attempts === "object" ? { ...save2.attempts } : {};
  let zone = permitted.has(save2?.zone) ? save2.zone : rule.start;
  let p2, a, water = new Water(), xTarget = null, t = 0, stepAt = 0, sub2 = "", subAt = 0, map = false, menuCursor = 0, menuGate = 0;
  let game = null, world = null, gameId = "", pending = "", balance = null, finish3 = false, scoreAt = 0, scorePart = 0;
  const daily = [["second", 8.2], ["third", 11.67], ["retort", 1.07], ["cafe", 12.78]];
  function classic() {
    const [id, len2] = daily[scorePart++ % daily.length];
    r.audio.phrase?.(id);
    scoreAt = t + len2 + 1.4;
  }
  const sceneButtons = () => links[zone].filter((x) => permitted.has(x)).map((z, i) => button(z, names5[z], 165 + i * 202, 449, 190, 48, 19));
  const ready = () => rule.required.every((x) => done.has(x));
  const active = () => kind === "wander" ? zone === "park" ? "ball" : void 0 : rule.required.find((x) => taskZone[x] === zone && !done.has(x)) || (!rule.required.includes(freeActivities[zone]) && !done.has(freeActivities[zone]) && (rule.carry === "full" || freeActivities[zone] !== "balance") ? freeActivities[zone] : void 0);
  const assets2 = r.assets;
  function say2(s) {
    sub2 = s;
    subAt = t + 3.5;
  }
  function open2(z, initial = false) {
    zone = z;
    visited.add(z);
    water.reset();
    map = false;
    menuCursor = 0;
    pending = "";
    balance = null;
    const s = spots[z], entry = z === "entry", room5 = z === "room";
    p2 = new Walker(zone === "gate" ? 700 : zone === "room" ? 285 : zone === "lane" ? 200 : 150, entry ? 456 : 430, entry ? [210, 395, 850, 497] : room5 ? [85, 335, 862, 506] : [65, 350, 900, 458]);
    a = new Acting(1);
    r.audio.environment?.(z);
    if (initial) classic();
    if (!initial) {
      r.sound("door");
      say2(names5[z] + " · " + notes[z]);
    }
  }
  open2(zone, true);
  if (save2?.game && save2.game === active()) start2(save2.game, save2.gameState);
  function start2(id, state) {
    state = state || attempts[id];
    gameId = id;
    map = false;
    pending = "";
    p2.stop();
    if (id === "balance") {
      balance = { at: clamp9(Number(state?.at) || 0, 0, 7), holds: 0, settled: 0, age: 0, route: [{ x: 740, y: 420 }, { x: 435, y: 365 }, { x: 135, y: 442 }, { x: 760, y: 442 }, { x: 400, y: 367 }, { x: 145, y: 410 }, { x: 700, y: 380 }, { x: 520, y: 445 }], drips: 0 };
      water.reset();
      say2("沿地上的圓圈走，停步讓水面回穩。");
      return;
    }
    if (kind === "wander" && id === "ball" && hasStory(id)) {
      world = storyInterlude(id, r, p2, state);
      return;
    }
    game = makeGame(id, state, r);
  }
  function finishTask(id) {
    done.add(id);
    delete attempts[id];
    game = null;
    world = null;
    gameId = "";
    balance = null;
    r.audio.phrase?.("winLap");
    scoreAt = t + 3;
    r.sound("chuckle");
    say2("完成：" + goals[id]);
    r.save();
  }
  function interact2() {
    const id = active();
    if (id && (!done.has(id) || kind === "wander")) start2(id);
    else {
      r.sound("click");
      say2(notes[zone]);
    }
  }
  function headAction() {
    if (map) {
      map = false;
      return;
    }
    if (world) {
      world.answer();
      return;
    }
    if (game) {
      game.answer();
      return;
    }
    if (balance) {
      const q = balance.route[balance.at];
      if (q) p2.target(q.x, q.y);
      return;
    }
    if (pending) {
      pending = "";
      p2.stop();
      return;
    }
    const s = spots[zone];
    if (dist(p2, s) < 55) interact2();
    else {
      p2.target(s.x, s.y);
      pending = "npc";
    }
  }
  const mapNodes = { room: [190, 200], entry: [319, 200], gate: [448, 200], lane: [577, 200], alley: [706, 200], estate: [706, 278], market: [577, 350], cafe: [448, 350], works: [319, 350], park: [190, 350] };
  const mapBtns = () => Object.entries(mapNodes).filter(([z]) => permitted.has(z)).map(([z, [x, y]]) => button(z, names5[z], x - 58, y - 22, 116, 44, 17));
  const endBtn = () => button("finish", kind === "wander" ? r.step === "free" ? "回到客廳" : "返回故事" : "繼續故事", 742, 81, 190, 46, 19);
  const infoBtn = () => button("map", "街區地圖", 28, 81, 154, 46, 19);
  const closeBtn = () => button("close", "返回散步", 718, 378, 105, 40, 16);
  const skipBtn = () => button("skip", "稍後再玩", 698, 431, 138, 43, 17);
  const mini = {
    get p() {
      return p2;
    },
    get h() {
      return 135 + (p2.y - 350) * 0.37;
    },
    get progress() {
      return rule.required.length ? rule.required.filter((x) => done.has(x)).length / rule.required.length : visited.size / permitted.size;
    },
    get label() {
      return map ? "返回" : world ? world.label : game ? game.label : balance ? "下一點" : active() ? "互動" : "看看";
    },
    get isOuting() {
      return true;
    },
    get inGame() {
      return !!game || !!world || !!balance;
    },
    get storyEvent() {
      return world;
    },
    get task() {
      if (map) return "地圖：相鄰地點可通行";
      if (world) return world.task;
      if (game) return game.task;
      if (balance) return "穩穩走到標記，停步等水面回穩";
      if (ready()) return kind === "wander" ? "自由散步，隨時返回原處" : "到" + names5[rule.finish] + "繼續故事，或先探索其他地方";
      return rule.required.filter((x) => !done.has(x)).map((x) => goals[x]).join("　／　");
    },
    get sub() {
      return t < subAt ? sub2 : world?.sub || "";
    },
    get scoreKind() {
      return gameId || zone;
    },
    get zone() {
      return zone;
    },
    get canFinish() {
      return ready();
    },
    save: () => ({ zone, done: [...done], visited: [...visited], attempts, game: gameId, gameState: world?.state || game?.state || (balance ? { at: balance.at } : null) }),
    answer: headAction,
    navigate(key2) {
      if (key2 === "KeyF" && !game && !world && !balance) {
        map = !map;
        p2.stop();
        return true;
      }
      if (key2 === "KeyQ" && !game && !world && !balance && !map) {
        this.tap(820, 100);
        return true;
      }
      if (key2 === "KeyX" && (game || world || balance)) {
        this.tap(760, 450);
        return true;
      }
      const num = /^Digit([1-3])$/.exec(key2);
      if (num && !game && !world && !balance && !map) {
        const b = sceneButtons()[Number(num[1]) - 1];
        if (b) this.tap(b.x + 10, b.y + 10);
        return true;
      }
      return false;
    },
    tap(x, y) {
      if (world) {
        if (hit(skipBtn(), x, y)) {
          attempts[gameId] = world.state;
          world = null;
          gameId = "";
          say2("已保留進度，稍後可以再來。");
          r.save();
          return;
        }
        world.tap(x, y);
        return;
      }
      if (game) {
        if (hit(skipBtn(), x, y)) {
          attempts[gameId] = game.state;
          game = null;
          gameId = "";
          say2("已保留小活動進度，稍後可以再來。");
          r.save();
          return;
        }
        game.tap(x, y);
        return;
      }
      if (balance) {
        if (hit(skipBtn(), x, y)) {
          attempts[gameId] = { at: balance.at };
          balance = null;
          gameId = "";
          say2("已保留小活動進度，稍後可以再來。");
          r.save();
          return;
        }
        p2.target(x, y);
        return;
      }
      if (map) {
        if (hit(closeBtn(), x, y)) {
          map = false;
          return;
        }
        const b2 = mapBtns().find((v) => hit(v, x, y));
        if (b2) {
          if (b2.id === zone) {
            map = false;
            return;
          }
          if (links[zone].includes(b2.id)) open2(b2.id);
          else say2("沿相鄰街道前往這裏。");
        }
        return;
      }
      if (hit(infoBtn(), x, y)) {
        map = true;
        p2.stop();
        return;
      }
      if (hit(endBtn(), x, y)) {
        if (ready() && (zone === rule.finish || kind === "wander")) finish3 = true;
        else if (ready()) say2("請先走到" + names5[rule.finish]);
        else say2("先完成本段街區任務，再繼續。");
        return;
      }
      const b = sceneButtons().find((b2) => hit(b2, x, y));
      if (b) {
        open2(b.id);
        r.save();
        return;
      }
      const s = spots[zone];
      if (Math.abs(x - s.x) < 105 && Math.abs(y - (s.y - 85)) < 130) {
        p2.target(s.x, s.y);
        pending = "npc";
        return;
      }
      if (kind === "wander" && y < 320) {
        say2(notes[zone]);
        r.sound("click");
        return;
      }
      p2.target(x, y);
      pending = "";
    },
    tick(dt, x = 0, y = 0) {
      t += dt;
      menuGate = Math.max(0, menuGate - dt);
      if (finish3) return true;
      if (t >= scoreAt) classic();
      if (map) {
        if (Math.abs(x) > 0.35 && menuGate <= 0) {
          const adj = links[zone].filter((z) => permitted.has(z));
          if (adj.length) open2(adj[x < 0 ? 0 : adj.length - 1]);
          menuGate = 0.3;
        }
        return false;
      }
      if (game) {
        game.tick(dt, x, y);
        if (game.done) finishTask(gameId);
        return false;
      }
      const travel2 = p2.tick(dt, x, y, rule.carry === "full" ? 205 : 330);
      if (a.update(dt, p2, travel2, this.h, 1) && t - stepAt > 0.13) {
        stepAt = t;
        r.sound(zone === "room" ? "sock" : "step");
      }
      if (manual(x, y)) pending = "";
      if (rule.carry === "full" || balance) {
        const state = water.tick(dt, p2, true);
        if (state === "spill") {
          say2("水晃得太厲害，先停步。");
          p2.stop();
          pending = "";
        } else if (state === "drip") say2("慢一點，保持盆內平衡。");
      }
      if (world) {
        if (world.tick(dt)) finishTask(gameId);
        return false;
      }
      if (balance) {
        const q = balance.route[balance.at];
        balance.age += dt;
        if (q && dist(p2, q) < 42 && p2.speed < 30 && water.danger < 0.35) {
          balance.settled += dt;
          if (balance.settled >= 0.8) {
            balance.at++;
            balance.settled = 0;
            r.sound("click");
            if (balance.at >= balance.route.length) {
              finishTask("balance");
              return false;
            }
            say2("水面穩了，去下一個位置。");
          }
        } else balance.settled = 0;
        return false;
      }
      if (pending === "npc" && !p2.goal) {
        pending = "";
        if (dist(p2, spots[zone]) < 70) interact2();
      }
      return false;
    },
    render(g2) {
      const plate = assets2[zone === "room" ? "bg" : zone];
      if (plate) g2.drawImage(plate, 0, 0, 960, 540);
      else {
        g2.fillStyle = "#e5d6b4";
        g2.fillRect(0, 0, 960, 540);
      }
      const s = spots[zone], h = this.h;
      const people = [];
      if (s.npc) people.push([s.y, () => {
        oval10(g2, s.x, s.y, 35, 9, "#44393633");
        neighbour(g2, s.npc, s.x, s.y, s.npc === "dog" ? 88 : s.npc === "vendor" ? 240 : s.npc === "kazama" ? 155 : 211, t, { face: p2.x < s.x ? -1 : 1, react: dist(p2, s) < 100, talk: false });
      }]);
      people.push([p2.y, () => {
        oval10(g2, p2.x, p2.y, h * 0.3, 9, "#44393633");
        drawKid(g2, p2, a, h, t, { shoes: zone !== "room" && zone !== "entry", carry: balance ? "full" : rule.carry, mood: world?.stage === "reaction" ? "smile" : p2.moving ? "idle" : "impish", look: p2.x < s.x ? 1 : -1, slosh: water.level, curd: water.curd, danger: water.danger });
      }]);
      for (const [, paint4] of people.sort((a2, b) => a2[0] - b[0])) paint4();
      if (world) {
        world.render(g2);
        btn(g2, skipBtn());
        return;
      }
      if (balance) {
        const q = balance.route[balance.at];
        if (q) {
          oval10(g2, q.x, q.y, 35, 13, "#f5d277aa", ink13);
          txt2(g2, String(balance.at + 1), q.x, q.y - 25, 25, "center", dark, 800);
        }
        box(g2, 260, 73, 440, 65, paper3, ink13, 12);
        txt2(g2, "捧穩豆腐　" + (balance.at + 1) + " / " + balance.route.length, 480, 94, 22, "center");
        progressBar(g2, balance.at + Math.min(1, balance.settled / 0.8), balance.route.length, 280, 120, 400);
        btn(g2, skipBtn());
        return;
      }
      if (game) {
        g2.fillStyle = "#29282b53";
        g2.fillRect(0, 0, 960, 540);
        game.render(g2);
        btn(g2, skipBtn());
        return;
      }
      btn(g2, infoBtn());
      btn(g2, endBtn(), ready() && (zone === rule.finish || kind === "wander"), !ready());
      box(g2, 315, 73, 330, 41, paper3, ink13, 13);
      txt2(g2, names5[zone], 480, 94, 23, "center", dark, 800);
      const action = active();
      const desc = action && !done.has(action) ? goals[action] : ready() ? "可繼續故事，亦可自由探索" : this.task;
      if (kind !== "wander") txt2(g2, desc.length > 36 ? desc.slice(0, 34) + "…" : desc, 460, 120, 17, "center", "#685c4f", 500);
      if (action && !done.has(action) && kind !== "wander") {
        const y = s.y - (s.npc === "dog" ? 112 : s.npc ? 230 : 85);
        oval10(g2, s.x, y + Math.sin(t * 6) * 3, 18, 18, "#f5d372", ink13);
        txt2(g2, "!", s.x, y + Math.sin(t * 6) * 3, 24, "center", dark, 800);
      }
      for (const b of sceneButtons()) btn(g2, b, false);
      if (map) {
        g2.fillStyle = "#252a30a7";
        g2.fillRect(0, 0, 960, 540);
        caption(g2, "街區地圖", "亮起的地點可由目前位置直接前往");
        for (const [z, [xx, yy]] of Object.entries(mapNodes)) if (permitted.has(z)) {
          for (const v of links[z]) if (permitted.has(v)) {
            const [ex, ey] = mapNodes[v];
            g2.lineWidth = 5;
            g2.strokeStyle = "#c4b49a";
            g2.beginPath();
            g2.moveTo(xx, yy);
            g2.lineTo(ex, ey);
            g2.stroke();
          }
        }
        for (const b of mapBtns()) {
          const target = rule.required.some((id) => taskZone[id] === b.id && !done.has(id));
          btn(g2, b, b.id === zone, !(b.id === zone || links[zone].includes(b.id)));
          if (target) {
            oval10(g2, b.x + b.w - 8, b.y + 4, 9, 9, "#c8793f", ink13);
            txt2(g2, "!", b.x + b.w - 8, b.y + 4, 13, "center", "#fff", 800);
          }
        }
        btn(g2, closeBtn());
      }
    }
  };
  function manual(x, y) {
    return Math.hypot(x, y) > 0.15;
  }
  return mini;
}

// doorstep16.js
var clamp10 = (x) => Math.min(1, Math.max(0, x));
var ease4 = (x) => clamp10(x) ** 2 * (3 - 2 * clamp10(x));
var mix4 = (a, b, u) => a + (b - a) * u;
var gap2 = (p2, x, y) => Math.hypot(p2.x - x, (p2.y - y) * 1.45);
var gate = [379, 354];
function shade2(g2, x, y, w) {
  g2.fillStyle = "#3c34463b";
  g2.beginPath();
  g2.ellipse(x, y, w, w * 0.18, 0, 0, Math.PI * 2);
  g2.fill();
}
function arrow(g2, x, y, t) {
  g2.save();
  g2.translate(x, y + 4 * Math.sin(t * 4.8));
  const p2 = new Path2D("M-15 -12 Q-18 -21 -11 -18 L0 -14 L13 -19 Q19 -20 16 -12 L3 3 Q0 6 -3 3Z");
  g2.lineWidth = 6;
  g2.strokeStyle = "#fff9de";
  g2.stroke(p2);
  g2.fillStyle = "#ffd459";
  g2.fill(p2);
  g2.strokeStyle = "#522827";
  g2.lineWidth = 2;
  g2.stroke(p2);
  g2.restore();
}
function doorstep(r, s) {
  const delivered = ["kick", "pause", "detour", "bump"].includes(s?.result);
  const p2 = new Walker(delivered ? 538 : 797, delivered ? 412 : 439, [72, 331, 875, 500]);
  const a = new Acting(-1), water = new Water();
  let t = 0, phase = delivered ? "clear" : "wait", age = 0, order = "", result = delivered ? s.result : "";
  let lastStep = -1, stop2 = 0, shock = 0, kick = 0;
  let dogX = delivered ? 236 : 312, dogY = delivered ? 372 : 401, ballX = delivered ? 282 : 384, ballY2 = delivered ? 388 : 410;
  let lift2 = 0, spin2 = 0, fromX = ballX, fromY = ballY2, dx = dogX, dy = dogY, face2 = 1;
  const go = (id, x, y) => {
    if (id === "gate" && !result && p2.x > 650) p2.follow([{ x: 634, y: 358 }, { x, y }]);
    else p2.target(x, y);
    order = id;
  };
  function decide(outcome) {
    if (result) return;
    result = outcome;
    phase = "return";
    age = 0;
    fromX = ballX;
    fromY = ballY2;
    dx = dogX;
    dy = dogY;
    if (outcome === "kick") {
      kick = 0.43;
      water.impulse(-4, 1);
      r.sound("bounce");
    }
    if (outcome === "bump") {
      shock = 0.78;
      water.impulse(12, -3);
      r.cue("drip");
    }
    if (outcome === "pause") r.sound("chuckle");
    if (order === "pass" || order === "stop") {
      order = "";
      p2.stop();
    }
    r.flags.doorstep = outcome;
    r.save();
  }
  function answer() {
    if (result) go("gate", ...gate);
    else if (phase === "roll" && p2.x < 728) {
      p2.stop();
      order = "stop";
    } else go("pass", 623, 427);
  }
  return {
    p: p2,
    save: () => ({ result }),
    get snapshot() {
      return phase === "return" && age > 0.12 && age < 0.46 ? result : "";
    },
    get h() {
      return 162 + (p2.y - 360) * 0.37;
    },
    get progress() {
      return result ? 0.66 + 0.34 * clamp10((620 - p2.x) / 242) : 0.3 * clamp10((797 - p2.x) / 165);
    },
    get label() {
      return result ? "入屋" : phase === "roll" && p2.x < 728 ? "收步" : "回傳";
    },
    get task() {
      if (result) return "點紅屋頂下的大門回家";
      return phase === "roll" ? "收步等小白，或點皮球踢回去" : "雙手捧着豆腐，試用腳傳球";
    },
    get sub() {
      if (!result) return t < 2.1 ? "小白！我兩隻手都唔得閒呀！" : "";
      if (age > 2.3 || phase === "clear") return "";
      return { kick: "嘿！仲有隻腳嘛！", pause: "小白，自己執返喇！", detour: "行呢邊，你咪追住我喎。", bump: "冇事，豆腐仲喺度！" }[result];
    },
    answer,
    tap(x, y) {
      if (!result && (gap2({ x, y }, ballX, ballY2 - 22) < 107 || gap2({ x, y }, dogX, dogY - 50) < 117)) {
        go("pass", 623, 427);
      } else if (x > 235 && x < 489 && y <= 364) go("gate", ...gate);
      else if (!result && gap2(p2, x, y + this.h * 0.5) < 95) {
        order = "stop";
        p2.stop();
      } else go("floor", x, y);
    },
    tick(dt, x, y) {
      t += dt;
      age += dt;
      kick = Math.max(0, kick - dt);
      shock = Math.max(0, shock - dt);
      const manual = Math.hypot(x, y) > 0.12;
      if (manual) order = "";
      const travel2 = p2.tick(dt, x * 0.63, y * 0.63, order === "pass" ? 164 : 216);
      if (a.update(dt, p2, travel2, this.h, p2.x > gate[0] ? -1 : 1) && t - lastStep > 0.13) {
        lastStep = t;
        r.sound("step");
      }
      water.grace = 1;
      water.tick(dt, p2, false);
      if (phase === "wait" && (p2.x < 762 || order === "pass" || p2.y < 403)) {
        phase = "roll";
        age = 0;
        r.sound("bounce");
      }
      if (phase === "roll") {
        const u = clamp10(age / 1.18), v = u * (1.65 - 0.65 * u);
        ballX = 384 + 193 * v;
        ballY2 = 410 + 17 * v;
        spin2 = v * 7.1;
        lift2 = 28 * Math.sin(Math.PI * (u * 2 % 1)) * (1 - u) ** 1.3;
        dogX = 312 + 95 * ease4(u);
        dogY = 401 + 4 * v;
        stop2 = !p2.moving && p2.x < 775 ? stop2 + dt : 0;
        if (order === "pass" && u > 0.55 && gap2(p2, ballX, ballY2) < 68) decide("kick");
        else if (gap2(p2, ballX, ballY2) < 49) decide(p2.speed > 220 ? "bump" : "kick");
        else if (p2.x < 518) decide("detour");
        else if (stop2 > 0.31 && age > 0.72) decide("pause");
      } else if (phase === "return") {
        const u = clamp10(age / 1.24), chase2 = clamp10((age - 0.14) / 1.1);
        face2 = -1;
        const v = result === "pause" || result === "detour" ? ease4((age - 0.42) / 0.78) : u * (1.66 - 0.66 * u);
        ballX = mix4(fromX, 282, v);
        ballY2 = mix4(fromY, 388, v);
        spin2 = (ballX - 384) / 26;
        lift2 = (result === "kick" ? 84 : 18) * Math.abs(Math.sin(Math.PI * v * 1.9)) * (1 - v) ** 0.68;
        if (result === "pause" || result === "detour") {
          face2 = age < 0.41 ? 1 : -1;
          dogX = age < 0.41 ? mix4(dx, fromX - 53, ease4(age / 0.41)) : mix4(fromX - 53, 236, ease4((age - 0.41) / 0.83));
        } else dogX = mix4(dx, 236, ease4(chase2));
        dogY = mix4(dy, 372, ease4(chase2));
        if (u === 1) {
          phase = "clear";
          face2 = 1;
        }
      }
      if (!result && gap2(p2, ...gate) < 65) decide("detour");
      return !!result && gap2(p2, ...gate) < 49 && (order === "gate" || y < -0.12 || p2.y < 350);
    },
    render(g2) {
      g2.drawImage(r.assets.gate, 0, 0, 960, 540);
      const h = this.h, foot2 = Math.sin(Math.PI * kick / 0.43);
      const pose3 = foot2 ? { ...a, feet: a.feet.map((f) => f.s === -1 ? { ...f, x: f.x - 48 * foot2, lift: f.lift + 34 * foot2 } : f), lean: -8 * foot2 } : a;
      const bodies = [
        [dogY, () => {
          shade2(g2, dogX, dogY, 51);
          neighbour(g2, "dog", dogX, dogY, 92, t, { face: face2, walk: phase === "return" || phase === "roll" && age < 1.1, react: !!kick || phase === "wait" });
        }],
        [p2.y, () => {
          shade2(g2, p2.x, p2.y, h * 0.32);
          drawKid(g2, p2, pose3, h, t, {
            shoes: true,
            carry: "full",
            slosh: water.level,
            curd: water.curd,
            danger: Math.max(water.danger, shock),
            mood: shock ? "wow" : result && age < 1.6 ? "grin" : "idle",
            chin: result && age < 1.4 ? 0.6 : 0,
            look: Math.sign((result ? gate[0] : ballX) - p2.x),
            tilt: kick ? -0.1 * foot2 : 0
          });
        }],
        [ballY2 + 6, () => {
          shade2(g2, ballX, ballY2, 24 - lift2 * 0.14);
          prop(g2, "ball", ballX, ballY2 - lift2, 51, spin2);
        }]
      ];
      for (const [, draw3] of bodies.sort((a2, b) => a2[0] - b[0])) draw3();
      if (result) arrow(g2, 377, 202, t);
      else if (t > 0.56 && order !== "pass") arrow(g2, ballX, ballY2 - lift2 - 61, t);
    }
  };
}

// foldingScreen.js
function foldingScreen(g2, shot, open2 = 0) {
  const shift = Math.max(0, Math.min(open2, 1)) * 15;
  const [x, y, x1, y1, b, b1] = shot === "master" ? [153 + shift, 11 + shift * 0.29, 208, 27, 376 - shift * 0.27, 361] : shot === "over" ? [316, -12, 461, -12, 231, 231] : [328, -14, 531, -14, 385, 385];
  const cap2 = shot === "master" ? 4 : 5;
  const left = shot === "master" ? x + cap2 : x, right = shot === "master" ? x1 : x1 - cap2;
  const h = (i, a, c) => a + (c - a) * (i - x) / (x1 - x);
  const d = shot === "master" ? 1.6 : shot === "over" ? 4 : 5;
  function panel2(u, v, liftL, liftR, color2, outline2, width) {
    g2.beginPath();
    g2.moveTo(u, h(u, y, y1));
    g2.lineTo(v, h(v, y, y1));
    g2.lineTo(v, h(v, b, b1) - liftR);
    g2.lineTo(u, h(u, b, b1) - liftL);
    g2.closePath();
    g2.fillStyle = color2;
    g2.fill();
    g2.lineWidth = width;
    g2.strokeStyle = outline2;
    g2.stroke();
  }
  g2.save();
  g2.lineJoin = "round";
  panel2(x, x1, 0, 0, "#a95966", "#553337", 1.36);
  const step = (right - left) / 7;
  for (let i = 0; i < 7; i++) {
    const u = left + i * step, mid3 = u + step * 0.56, v = u + step;
    panel2(u, mid3, 0, d, "#d9969a", "#93535a", 0.68);
    panel2(mid3, v, d, 0, i === 6 ? "#c06d7a" : "#c4737e", "#95525f", 0.68);
  }
  const trim = shot === "master" ? x : x1 - cap2;
  panel2(trim, trim + cap2, 0, 0, "#f2d9cf", "#53403c", 1.06);
  g2.restore();
}

// hall.js
function crop(g2, bg, x, y, w, h, left = x, top2 = y, width = w, height = h) {
  const sx = bg.width / 960, sy = bg.height / 540;
  g2.drawImage(bg, x * sx, y * sy, w * sx, h * sy, left, top2, width, height);
}
function passage(g2, bg, shift) {
  if (!shift) return;
  g2.save();
  const right = 474 + shift;
  g2.beginPath();
  g2.rect(443, 68, right - 443, 263);
  g2.clip();
  crop(g2, bg, 424, 68, 19, 263, 442, 68, shift + 6, 263);
  crop(g2, bg, 444, 68, 31, 263, 444 + shift, 68);
  g2.restore();
}
function interiors(g2, bg, entry, dining, t) {
  passage(g2, bg, Math.round(entry * 22));
  if (dining < 1) foldingScreen(g2, "master", dining);
  g2.save();
  g2.strokeStyle = "#fffcee";
  g2.lineWidth = 1.35;
  g2.lineCap = "round";
  for (let i = 0; i < 2; i++) {
    const q = (t * 0.59 + i * 0.5) % 1, x = 127 + Math.sin(t * 1.7 + i * 4) * 3, y = 196 - q * 25;
    g2.beginPath();
    g2.globalAlpha = 0.5 * Math.sin(q * Math.PI);
    g2.moveTo(x, y);
    g2.bezierCurveTo(x - 7, y - 7, x + 6, y - 9, x - 1, y - 16);
    g2.stroke();
  }
  g2.restore();
}
function roomZone(p2) {
  if (p2.y < 333 && p2.x >= 350 && p2.x <= 415) return "door";
  if (p2.x < 126 && p2.y < 397) return "dining";
  return "";
}

// cookie15.js
var ease5 = (u) => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
var before = (step) => step === "comic" || step === "ask";
var later = (step) => step === "deliver" || step === "placed" || step === "decide" || step === "free";
var owners = /* @__PURE__ */ new Set(["mat", "hand", "hidden", "mom", "eaten"]);
var mat = (label) => ({ id: "snack", label, x: 153, y: 462, fx: 195, fy: 514, rx: 54, ry: 33 });
var biteTime = 0.46;
var caughtAt = 3.35;
var release = 0.245;
var catchTime = 1.04;
var Cookie = class {
  constructor(room5, save2) {
    this.room = room5;
    const flags2 = room5.chapter.flags, old = save2?.flags?.cookie || flags2.cookie;
    const state = old?.v === 1 && owners.has(old.at) ? { ...old } : { v: 1, at: flags2.snack ? "eaten" : "mat", noticed: "none" };
    if (state.at === "hand") state.at = "mat";
    flags2.cookie = this.state = state;
    this.reset();
  }
  reset() {
    this.beat = "";
    this.time = 0;
    this.fold = 0;
    this.hush = 0;
    this.flight = null;
    this.showReturn = false;
  }
  get game() {
    return this.room.chapter;
  }
  get target() {
    const s = this.state, step = this.game.step;
    if (before(step)) {
      if (s.at === "mat") return mat("拎餅乾");
      if (s.at === "hand") return { ...mat("收埋"), fx: this.room.p.x, fy: this.room.p.y };
    }
    if (step === "deliver" && s.at === "hidden" && !s.covered) return mat("遮一遮");
    if (step === "free") {
      if (s.at === "hidden" || s.at === "mat") return mat("食餅乾");
      if (s.at === "mom") return {
        id: "snack",
        label: "攞返餅乾",
        x: this.room.mx - 77,
        y: this.room.my - 155,
        fx: this.room.mx - 90,
        fy: this.room.my - 20,
        rx: 35,
        ry: 35
      };
    }
    return null;
  }
  get action() {
    return this.state.at === "hand" ? this.target : null;
  }
  get bite() {
    if (!this.action) return null;
    const { p: p2, h } = this.room;
    return { id: "biteCookie", label: "食一啖", x: p2.x - 20, y: p2.y - h * 0.7, fx: p2.x, fy: p2.y, rx: 56, ry: 40 };
  }
  get hint() {
    if (this.action) return "再點坐墊收埋，點小新食一啖，行開就放低";
    if (this.game.step === "deliver" && this.state.at === "hidden" && !this.state.covered)
      return "坐墊露咗一角！用腳遮住，定係先放低盆？";
    return "";
  }
  start(beat) {
    this.beat = beat;
    this.time = 0;
  }
  commit(at5, noticed) {
    const s = this.state;
    s.at = at5;
    if (noticed) s.noticed = noticed;
    this.game.save();
  }
  touch(bite = false) {
    const g2 = this.game, s = this.state, r = this.room;
    if (!this.target) return;
    r.until = 0;
    r.selected = null;
    r.marker = null;
    if (g2.step === "deliver") {
      this.start("cover");
      s.covered = true;
      g2.sound("cloth");
      g2.line("我……我幫手壓平個坐墊啫。", 2.25);
      g2.save();
      return;
    }
    if (g2.step === "free") {
      const offered = s.at === "mom";
      this.start(offered ? "treat" : "eat");
      this.commit("eaten");
      g2.sound("paper");
      g2.line(offered ? "今次騰到隻手喇！" : "終於可以慢慢食喇。", 2);
      return;
    }
    if (s.at === "mat") {
      if (bite) return;
      g2.flags.book = true;
      this.start("reach");
      this.commit("hand", "heard");
      g2.sound("paper");
      return;
    }
    if (s.at === "hand") {
      this.start(bite ? "eat" : "hide");
      this.commit(bite ? "eaten" : "hidden");
      if (!bite) g2.sound("cloth");
    }
  }
  end(id) {
    const s = this.state;
    this.flight = null;
    if (s.at === "hand") {
      this.start("");
      this.commit("mat");
    }
    if (id === "deliver" && s.at === "hidden" && !s.covered) this.start("glance");
  }
  tick(dt, walking) {
    const g2 = this.game, s = this.state;
    if (!before(g2.step) && !later(g2.step)) return;
    const t = this.time += dt;
    const crossed = (at5) => t >= at5 && t - dt < at5;
    this.hush = Math.max(0, this.hush - dt);
    if (s.at === "hand") {
      if (walking) {
        this.start("cancel");
        this.commit("mat");
        return;
      }
      if (crossed(1.54)) {
        g2.sound("paper");
        this.hush = 1.9;
      }
      if (t >= caughtAt) {
        const { x, y } = this.room.p;
        this.flight = { x, y };
        this.start("caught");
        this.commit("mom", "seen");
        g2.line("「食完飯先！」……我淨係睇吓咋。", 2.15);
      }
    }
    if (this.beat === "caught" && crossed(catchTime)) {
      this.flight = null;
      g2.sound("cloth");
    }
    if ((this.beat === "eat" || this.beat === "treat") && crossed(biteTime)) g2.sound("bite");
    if (!this.hush) this.fold += dt;
    if (g2.step === "deliver" && !this.showReturn && g2.age > 0.48) {
      this.showReturn = true;
      if (!s.returned && (s.at === "hidden" || s.at === "mom")) {
        s.returned = true;
        if (s.at === "hidden" && !s.covered) {
          g2.sound("paper");
          this.start("peek");
        } else if (s.at === "mom") {
          g2.line("餅乾畀返我？……我邊有手呀！", 2);
          this.start("offer");
        }
        g2.save();
      }
    }
  }
  get facing() {
    if (this.state.at === "hand") return -1;
    if (this.beat === "eat" && this.time < 1.2 || this.beat === "hide" && this.time < 0.35 || this.beat === "cover" && this.time < 1.3) return -1;
    if (this.beat === "glance") return this.time < 0.88 ? -1 : 1;
    if (this.beat === "caught" || this.beat === "hide" || this.beat === "treat") return this.time < 2.15 ? 1 : 0;
    return 0;
  }
  pose(base3) {
    const s = this.state, t = this.time, beat = this.beat, r = this.room;
    if (!before(this.game.step) && !later(this.game.step) || r.a.walk) return base3;
    if (s.at === "hand") {
      const pick3 = ease5((t - 0.18) / 0.4), warning = t >= 1.54;
      return {
        ...base3,
        gesture: "packet",
        carry: "",
        packetVisible: t >= 0.18,
        lift: pick3,
        rustle: Math.sin((t - 1.54) * 38) * ease5((t - 1.54) / 0.09) * (1 - ease5((t - 1.64) / 0.25)),
        look: warning ? 1.9 : -1.25,
        mood: warning ? "sneak" : t < 0.55 ? "idle" : "impish",
        lean: 19 * (1 - pick3) + 4,
        tilt: warning ? -0.18 : 0.34 * (1 - pick3),
        accent: 2.5 * (1 - pick3)
      };
    }
    if (beat === "hide" && t < 1.9) {
      if (t < 0.31) return { ...base3, gesture: "packet", lift: 1 - ease5(t / 0.31), tilt: 0.29, lean: 17, look: 1.8, mood: "sneak" };
      return { ...base3, gesture: "thinking", think: ease5((t - 0.39) / 0.28), mood: t < 1.27 ? "sneak" : "impish", look: t < 1.1 ? -1.7 : 1, tilt: t < 1.18 ? -0.05 : -0.19 };
    }
    if ((beat === "eat" || beat === "treat") && t < 1.42) {
      return {
        ...base3,
        gesture: t < 0.83 ? "bite" : "",
        raise: 1 - ease5((t - 0.62) / 0.21),
        bite: ease5(t / 0.38),
        tilt: t < 0.44 ? 0.04 : -0.16,
        accent: t < 0.46 ? 0 : Math.sin(t * 24),
        mood: t < 0.53 ? "impish" : "smile",
        look: 1
      };
    }
    if (beat === "caught" && t < 2.1) return {
      ...base3,
      gesture: t < 0.6 ? "spread" : "thinking",
      open: ease5(t / release) * (1 - ease5((t - 0.38) / 0.22)),
      think: ease5((t - 0.6) / 0.23),
      look: 1.75,
      tilt: t < 0.67 ? -0.26 : 0.05,
      mood: t < 0.77 ? "wow" : "sheepish"
    };
    if (beat === "glance" && t < 1.35) return { ...base3, mood: "sneak", look: t < 0.64 ? -1.65 : 1.72 };
    if (beat === "cancel" && t < 0.84) return { ...base3, mood: "sneak", look: -1.65 };
    if (beat === "cover" && t < 2.2) return { ...base3, tilt: -0.19, look: t < 0.72 ? -1 : 1.8, mood: "sneak", lean: 12 };
    if (beat === "offer" && t < 2.5 || beat === "peek" && t < 2.2) return {
      ...base3,
      look: beat === "peek" && t < 1 ? -1.8 : 1.8,
      mood: t < 0.72 ? "wow" : "sheepish",
      tilt: -0.14
    };
    return base3;
  }
  get mother() {
    const s = this.state, t = this.time, b = this.beat;
    if (s.at === "mom") return { packet: !this.flight, offering: this.flight ? ease5(t / 0.32) : 1, emotion: b === "caught" && t < 2 ? "dry" : later(this.game.step) ? "happy" : "wait" };
    if (s.at === "hand") return { foldClock: this.fold, emotion: t < 1.54 ? "idle" : t < 2.63 ? "wait" : "dry", glance: t > 0.82 ? 6 : 0 };
    if (b === "glance" && t < 1.36 || b === "hide" && t < 1.35 || b === "eat" && t < 1.05 || b === "cover" && t < 2 || b === "peek" && t < 1.5)
      return { emotion: "wait", glance: 5, foldClock: this.fold };
    if (b === "treat" && t < 1.7) return { emotion: "happy" };
    return { foldClock: this.fold };
  }
  get rug() {
    const s = this.state, t = this.time;
    const tucked = s.at === "hidden";
    const peek = tucked && later(this.game.step) && !s.covered;
    const lift2 = this.beat === "hide" ? Math.sin(Math.PI * Math.min(t / 0.5, 1)) : this.beat === "cover" ? 1 - ease5(t / 0.31) : peek ? ease5((this.game.age - 0.42) / 0.53) : 0;
    return {
      withoutSnack: s.at !== "mat" && !(s.at === "hand" && t < 0.18),
      tucked,
      lift: lift2,
      reveal: peek ? this.game.step === "deliver" ? ease5((this.game.age - 0.42) / 0.53) : 1 : this.beat === "cover" ? 1 - ease5(t / 0.31) : 0
    };
  }
  airborne(g2) {
    if (!this.flight) return;
    const q = Math.max(0, Math.min(1, (this.time - release) / (catchTime - release))), r = this.room;
    const wrist2 = ease5(this.time / release);
    const startX = this.flight.x - 20 + 84 * wrist2, startY = this.flight.y - 63 - 22 * wrist2;
    const x = startX + (r.mx - 85 - startX) * q;
    const y = startY + (r.my - 159 - startY) * q - 4 * q * (1 - q) * 120;
    g2.save();
    g2.translate(x, y);
    g2.rotate(q * 2 * Math.PI);
    placeProp(g2, "snack", 0, 0, 1.18 - 0.21 * q, 0, 1.33);
    g2.restore();
  }
};

// floor.js
var room4 = [
  [65, 366],
  [105, 359],
  [113, 399],
  [126, 404],
  [208, 382],
  [314, 345],
  [350, 345],
  [350, 310],
  [415, 310],
  [415, 345],
  [532, 345],
  [554, 358],
  [797, 358],
  [864, 407],
  [810, 425],
  [798, 522],
  [87, 522]
];
var table2 = [[187, 487], [395, 366], [630, 366], [578, 506], [187, 506]];
var Z3 = 0.55;
var eps = 1e-8;
var corners = [];
var edges = [];
for (const ring of [room4, table2]) {
  for (let i = 0; i < ring.length; i++) {
    const [x, y] = ring[i], [x1, y1] = ring[(i + 1) % ring.length];
    const dx = x1 - x, dy = y1 - y, len2 = Math.hypot(dx, dy / Z3);
    corners.push({ x, y });
    edges.push({ x, y, x1, y1, dx, dy, len: len2, u: dx / len2, v: dy / len2 });
  }
}
var along = (e2, x, y) => (x - e2.x) * e2.u + (y - e2.y) * e2.v / (Z3 * Z3);
var touches = (e2, x, y) => Math.abs((x - e2.x) * e2.v - (y - e2.y) * e2.u) < eps * Z3 && along(e2, x, y) >= -eps && along(e2, x, y) <= e2.len + eps;
function onFloor(x, y) {
  let inside2 = false;
  for (const e2 of edges) {
    if (touches(e2, x, y)) return true;
    if (e2.y > y !== e2.y1 > y && x < e2.x + (y - e2.y) * e2.dx / e2.dy) inside2 = !inside2;
  }
  return inside2;
}
function clearance(x, y, u, v, limit3) {
  const cut = [0, limit3];
  for (const e2 of edges) {
    const d = u * e2.dy - v * e2.dx;
    if (Math.abs(d) < 1e-12 * e2.len) continue;
    const ax = e2.x - x, ay = e2.y - y;
    const t = (ax * e2.dy - ay * e2.dx) / d;
    if (t <= eps || t >= limit3 - eps) continue;
    const h = (ax * v - ay * u) / d;
    if (h >= -1e-10 && h <= 1 + 1e-10) cut.push(t);
  }
  cut.sort((a, b) => a - b);
  for (let i = 1; i < cut.length; i++) {
    if (cut[i] - cut[i - 1] < eps) continue;
    const t = (cut[i - 1] + cut[i]) * 0.5;
    if (!onFloor(x + t * u, y + t * v)) return cut[i - 1];
  }
  return limit3;
}
var Floor = class extends Walker {
  constructor(x, y) {
    super(x, y, [52, 308, 903, 522], []);
    this.corners = corners;
  }
  free(x, y) {
    return onFloor(x, y);
  }
  visible(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, len2 = Math.hypot(dx, dy / Z3);
    return len2 < eps || clearance(a.x, a.y, dx / len2, dy / len2, len2) === len2;
  }
  positions(x, y) {
    const [l, t, r, b] = this.bounds;
    x = Math.max(l, Math.min(r, x));
    y = Math.max(t, Math.min(b, y));
    if (onFloor(x, y)) return [{ x, y }];
    const dist2 = (p2) => Math.hypot(p2.x - x, (p2.y - y) / Z3);
    return edges.map((e2) => {
      const a = Math.max(0, Math.min(e2.len, along(e2, x, y)));
      return { x: e2.x + e2.u * a, y: e2.y + e2.v * a };
    }).sort((a, b2) => dist2(a) - dist2(b2));
  }
  steer(s, ax, ay) {
    let travelled = 0;
    for (let i = 0; s > eps && i < edges.length * 2; i++) {
      const h = clearance(this.x, this.y, ax, ay, s);
      if (h > eps) {
        this.x += ax * h;
        this.y += ay * h;
        s -= h;
        travelled += h;
        if (s <= eps) break;
      }
      let wall = null, velocity = 0, limit3 = 0;
      for (const e2 of edges) {
        if (!touches(e2, this.x, this.y)) continue;
        const dot = e2.u * ax + e2.v * ay / (Z3 * Z3);
        if (Math.abs(dot) <= Math.abs(velocity) + eps) continue;
        const a = along(e2, this.x, this.y);
        const remain = dot > 0 ? e2.len - a : a;
        if (remain <= eps) continue;
        wall = e2;
        velocity = dot;
        limit3 = remain;
      }
      if (!wall) break;
      const speed = Math.abs(velocity);
      if (speed * s >= limit3) {
        this.x = velocity > 0 ? wall.x1 : wall.x;
        this.y = velocity > 0 ? wall.y1 : wall.y;
        travelled += limit3;
        s -= limit3 / speed;
      } else {
        const a = along(wall, this.x, this.y) + velocity * s;
        this.x = wall.x + wall.u * a;
        this.y = wall.y + wall.v * a;
        travelled += speed * s;
        break;
      }
    }
    return travelled;
  }
};

// play.js
var lines = {
  ja: ["小新，幫我買嚿豆腐呀！", "我都騰唔出手呀！", "你咁都叫騰唔出手？", "你咪又係鬆咗手！"],
  zh: ["小新，拜託你幫我去買豆腐！", "我現在也很忙。", "做這種事不叫很忙！", "那你自己還不是走開呢。"]
};
var stamp = [0.48, 5.32, 9.03, 13.42];
var lengths = { ja: [4.137, 2.062, 2.903, 2.382], zh: [4.255, 1.99, 1.94, 2.189] };
var smooth = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
var floorView = Object.freeze({ cx: 480, cy: 270, k: 1, nearX: 0 });
function hallView(openness) {
  const pan = 1 - smooth(openness);
  return { cx: 480 - pan * 20, cy: 270, k: 1 + pan * 0.045, nearX: pan * 111 };
}
var marks2 = [
  [3.55, 195, 440, 166],
  [7.63, 308, 376, 211],
  [11.98, 230, 424, 193],
  [17.37, 383, 314, 203]
];
var ramp = (t, start2, end, inTime = 0.19, outTime = 0.18) => smooth((t - start2) / inTime) * smooth((end - t) / outTime);
function between(keys, frame2) {
  const n = Math.max(0, Math.floor(frame2));
  const a = keys[n] ?? keys.at(-1), b = keys[n + 1] ?? a;
  return a + (b - a) * smooth(frame2 - n);
}
var props2 = [
  ["door", "去走廊", 441, 194, 127, 128, 383, 314, "entry"],
  ["dining", "去飯廳", 114, 210, 92, 167, 91, 367, "cloth"],
  ["garden", "望出面", 887, 165, 76, 144, 787, 379, "birds"],
  ["books", "睇漫畫", 583, 281, 42, 52, 591, 362, "paper"],
  ["vase", "睇盆栽", 611, 193, 29, 33, 610, 362, "splash"],
  ["letter", "睇信", 656, 206, 21, 18, 648, 383, "paper"],
  ["tea", "茶罐", 491, 363, 18, 18, 474, 357, "tea"],
  ["news", "睇報紙", 517, 392, 49, 18, 635, 407, "paper"],
  ["fish", "數魚仔", 698, 90, 57, 46, 694, 372, "click"],
  ["tv", "轉台", 891, 411, 73, 92, 723, 489, "tv"],
  ["clock", "睇時間", 583, 21, 35, 26, 575, 363, "click"]
];
var extras = [
  ["block", "積木", 708, 445, 50, 37, 684, 471, "wooden"],
  ["snack", "食餅", 154, 464, 51, 30, 155, 493, "bite"],
  ["orange", "拎橙", 413, 354, 33, 22, 353, 380, "pop"],
  ["remote", "遙控器", 332, 401, 32, 23, 273, 423, "tv"]
];
var objects2 = props2.concat(extras);
var storyProps = objects2.filter((o) => o[0] !== "snack");
var outOfHall = ["return", "返客廳", 328, 373, 0, 0, 310, 378, "cloth"];
var outOfDining = ["return", "返客廳", 185, 430, 0, 0, 189, 438, "cloth"];
var quips = { dining: ["好香呀！係咪開飯喇？", "得白飯？我去買豆腐先。"], clock: ["仲有幾多分鐘先開飯呀？", "個鐘係咪行得特別慢㗎？"], tea: ["咦，呢罐係茶葉嚟㗎！", "仲以為收埋咗朱古力餅添。"], tv: ["咦？今日播緊兔仔台。", "靜雞雞熄咗佢先。"], garden: ["小白！一陣陪我落街呀！", "外面好曬呀……"], books: ["頭先睇到邊一頁呢？", "睇多一頁就出門口！"], letter: ["咦？有封信畀爸爸喎。", "銀行又寄信嚟喇！"], vase: ["今日到邊個淋花呀？", "唔好話畀媽媽知我掂過呀。"], block: ["睇吓我間豪宅！", "客廳要再大少少。"], orange: ["呢個留畀小葵。", "唔好碌走呀！"], news: ["嘿嘿……原來呢度都有漫畫。", "爸爸話睇報紙唔可以催㗎。"], snack: ["最後一啖，食完就去。", "真係最後一啖喇！"], fish: ["一條、兩條……咦，兩條都唔理我！", "兩條魚都唔使去買豆腐。"], door: ["行過走廊就出到去喇！", "我出門……鞋呢？"], mom: ["買豆腐呀，記住喇。", "我知啦，豆腐呀嘛。"] };
function shadow3(g2, x, y, rx, ry, a) {
  g2.fillStyle = "rgba(77,49,15," + a + ")";
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  g2.fill();
}
function garden(g2, t) {
  const x = 875 + 28 * Math.cos(t * 0.68), y = 152 + 43 * Math.sin(t * 0.86) + 4 * Math.cos(t * 2.1);
  g2.save();
  g2.translate(x, y);
  g2.rotate(Math.cos(t * 0.74) * 0.9);
  g2.fillStyle = "#fff9d2";
  g2.strokeStyle = "#b99258";
  g2.lineWidth = 0.7;
  const m = 1.2 + Math.abs(Math.sin(t * 9)) * 3.4;
  for (let i of [-1, 1]) {
    g2.beginPath();
    g2.ellipse(i * m, -1, m, 4, i * 0.43, 0, 7);
    g2.fill();
    g2.stroke();
  }
  g2.restore();
}
var Room = class {
  constructor(bg, audio2) {
    this.audio = audio2;
    this.bg = bg;
    this.reset(true);
  }
  reset(title = false) {
    this.cookie?.reset();
    this.title = title;
    this.t = 0;
    this.cue = -1;
    this.p = new Floor(244, 409);
    this.a = new Acting(1);
    this.startedMoving = false;
    this.selected = null;
    this.until = 0;
    this.reaction = "";
    this.phrase = "";
    this.tv = 1;
    this.marker = null;
    this.clicks = {};
    this.gaze = 1;
    this.lastStep = 0;
    this.still = 0;
    this.openingPan = 0;
    this.reveal = 0;
    this.makeSpace = 0;
    this.fold = 0;
    this.pink = 0;
    this.zone = "";
    this.mx = 728;
    this.my = 406;
    this.dx = 0;
    this.maface = -1;
    this.viaRemote = false;
    this.free = false;
    this.used = false;
    this.bit = false;
    this.response = 0;
    this.nextMotion = 0;
    this.giggleAt = Infinity;
    this.lastTune = -10;
    this.laughAt = Infinity;
    this.pace = 365;
    loadMom();
  }
  get h() {
    return 103 + (this.p.y - 310) * 0.39;
  }
  get interactive() {
    return this.free || this.startedMoving;
  }
  get items() {
    return this.interactive ? this.chapter ? storyProps : objects2 : props2;
  }
  initCookie(save2) {
    this.cookie = new Cookie(this, save2);
  }
  get cookieTarget() {
    return this.cookie?.target;
  }
  get cookieAction() {
    return this.cookie?.action;
  }
  get cookieBite() {
    return this.cookie?.bite;
  }
  get cookieHint() {
    return this.cookie?.hint;
  }
  touchCookie(bite = false) {
    this.cookie?.touch(bite);
  }
  endCookie(id) {
    this.cookie?.end(id);
  }
  get who() {
    const d = this.t - stamp[this.cue];
    if (this.cue < 0 || d < 0 || d >= lengths[this.audio.language][this.cue]) return null;
    return [this.cue + 1, d];
  }
  get text() {
    const call = this.who;
    if (call) {
      if (this.cue === 0 && call[1] >= (this.audio.language === "ja" ? 2.58 : 2.85)) return this.audio.language === "zh" ? "我現在正在忙嘛！" : "媽媽騰唔出手呀！";
      return lines[this.audio.language][this.cue];
    }
    return this.t < this.until ? this.phrase : "";
  }
  get mom() {
    return ["mom", "媽媽", this.mx, this.my - 124, 75, 134, this.mx + (this.p.x > this.mx ? 69 : -85), this.my + 44, "cloth"];
  }
  get nearest() {
    if (this.zone) return this.zone === "dining" ? outOfDining : outOfHall;
    let best = null, r = 149;
    for (const o of [this.mom, ...this.items]) {
      const d = Math.hypot(this.p.x - o[6], (this.p.y - o[7]) * 1.2);
      if (d < r) {
        r = d;
        best = o;
      }
    }
    return best || this.mom;
  }
  respond(o) {
    this.viaRemote = o[0] === "remote";
    let k = o[0] === "remote" ? "tv" : o[0];
    if (k === "return") {
      this.until = 0;
      this.used = true;
      return;
    }
    if (k === "tv") this.tv = this.tv === 1 ? 2 : this.tv === 2 ? 0 : 1;
    this.reaction = k;
    this.until = this.t + 1.75;
    const n = this.clicks[k] || 0;
    this.phrase = k === "tv" && this.tv === 2 ? "咦？轉咗做小熊台。" : quips[k][k === "tv" ? Number(!this.tv) : n % 2];
    this.clicks[k] = n + 1;
    this.gaze = k === "mom" ? Math.sign(this.mx - this.p.x) || 1 : k === "tv" ? 1 : k === "door" || k === "dining" ? 1 : Math.sign(o[2] - this.p.x) || this.a.face;
    if (k !== "door" && k !== "dining") this.audio.fx(o[8]);
    this.used = true;
    this.giggleAt = (k === "news" || k === "books") && this.free ? this.t + 0.49 : Infinity;
    if (k === "tv" && this.free && !this.tv) {
      this.audio.stopMusic?.();
      this.lastTune = -10;
    }
    if (k === "tv" && this.free && this.tv && this.t - this.lastTune > 7.56) {
      this.audio.fx("reprise");
      this.lastTune = this.t;
    }
  }
  choose(o) {
    this.startedMoving = true;
    this.selected = o;
    this.until = 0;
    const ok = this.p.target(o[6], o[7]);
    const entry = o[0] === "door" || o[0] === "dining" || o[0] === "return";
    if (!ok || Math.hypot(this.p.x - o[6], this.p.y - o[7]) < (entry ? 3 : 31)) {
      this.p.stop();
      this.selected = null;
      this.respond(o);
    }
    this.indicate();
  }
  answer() {
    this.used = true;
    if (!this.title && this.t < 5.3) {
      this.audio.fx("cloth");
      this.startedMoving = true;
      this.p.stop();
      this.response = this.t + 1.38;
      this.gaze = Math.sign(this.mx - this.p.x) || 1;
      return;
    }
    this.choose(this.nearest);
  }
  indicate() {
    this.marker = this.p.goal ? { ...this.p.goal, at: this.t } : null;
  }
  tap(x, y) {
    if (this.title) return;
    const shot = this.shot;
    if (shot) {
      const hit2 = pick(shot, x, y, this.free);
      if (hit2 === "self") {
        this.answer();
        return;
      }
      if (hit2 === "return") {
        this.choose(outOfDining);
        return;
      }
      if (hit2 === "mom") {
        this.choose(this.mom);
        return;
      }
      const item2 = this.items.find((o) => o[0] === hit2);
      if (item2) {
        this.choose(item2);
        return;
      }
      this.startedMoving = true;
      this.until = 0;
      this.p.stop();
      this.selected = null;
      this.marker = null;
      if (hit2) {
        this.p.target(hit2.x, hit2.y);
        this.indicate();
      }
      return;
    }
    const { cx, cy, k, nearX = 0 } = this.camera;
    x = cx + (x - 480) / k;
    y = cy + (y - 270) / k;
    const insideMom = Math.abs(x - this.mx) < (y < this.my - 185 ? 45 : 32) && y > this.my - 280 && y < this.my + 3;
    const item = insideMom ? this.mom : this.items.find((o) => {
      const offset = o[0] === "tv" ? nearX : 0;
      return Math.abs(x - o[2] - offset) < o[4] && Math.abs(y - o[3]) < o[5];
    });
    if (!item && Math.hypot(x - this.p.x, (y - this.p.y + this.h * 0.5) * 0.7) < this.h * 0.36) {
      this.answer();
      return;
    }
    if (item) {
      this.choose(item[0] === this.zone ? this.nearest : item);
      return;
    }
    this.selected = null;
    this.until = 0;
    this.startedMoving = true;
    this.p.target(x, y);
    this.indicate();
  }
  tick(dt, x = 0, y = 0) {
    this.t += dt;
    const t = this.t;
    if (this.title) return;
    const crossed = (at5) => t >= at5 && t - dt < at5;
    const reply = stamp[1] + lengths[this.audio.language || "ja"][1] + 0.22;
    if (!this.catchingUp && !this.startedMoving && Math.hypot(x, y) <= 0.12 && crossed(reply))
      this.audio.phrase?.("retort", t - reply);
    if (!this.catchingUp && crossed(15.94) && !this.startedMoving && Math.hypot(x, y) <= 0.12) {
      this.audio.fx("laugh", t - 15.94);
      this.laughAt = 15.94;
    }
    if (!this.catchingUp) {
      if (!this.startedMoving && crossed(2.74)) this.audio.fx("cloth");
      if (crossed(this.giggleAt) && this.until > t && !this.a.walk && Math.hypot(x, y) <= 0.12) this.audio.fx("chuckle");
    }
    if (!this.catchingUp && this.audio.language === "zh" && crossed(9.15)) this.audio.fx("cloth");
    if (t >= 20 && !this.free) {
      this.free = true;
    }
    if (Math.hypot(x, y) > 0.12) {
      this.selected = null;
      this.marker = null;
      this.startedMoving = true;
      this.until = 0;
    }
    if (this.interactive) {
      this.reveal = Math.min(1, this.reveal + dt * 4.9);
      this.openingPan = Math.min(1, this.openingPan + dt / 0.6);
    }
    while (this.cue < 3 && t >= stamp[this.cue + 1]) {
      this.cue++;
      if (!this.catchingUp) this.audio.say(this.cue + 1);
    }
    if (!this.bit && t > 1.23) {
      this.bit = true;
      if (!this.startedMoving && !this.catchingUp) this.audio.fx("bite");
    }
    if (!this.startedMoving) {
      const next = marks2[this.nextMotion];
      if (next && t >= next[0]) {
        if (next[1] === 383) {
          this.p.follow([{ x: 312, y: 375 }, { x: 359, y: 350 }, { x: 376, y: 345 }, { x: 383, y: 314 }]);
        } else this.p.target(next[1], next[2]);
        this.pace = next[3];
        this.nextMotion++;
      }
    }
    const walk = this.p.tick(dt, x, y, this.startedMoving ? 365 : this.pace);
    this.cookie?.tick(dt, walk > 0 || !!this.p.goal);
    const zone = roomZone(this.p);
    const nearHall = this.p.x >= 313 && this.p.x <= 466 && this.p.y <= 376;
    const nearDining = this.p.x < 172 && this.p.y < 420;
    this.fold = Math.max(0, Math.min(1, this.fold + dt * (nearHall ? 3.2 : -2.1)));
    this.pink = Math.max(0, Math.min(1, this.pink + dt * (nearDining ? 3.1 : -1.8)));
    if (zone !== this.zone && zone && !this.catchingUp) this.audio.fx(zone === "door" ? "entry" : "cloth");
    this.zone = zone;
    if (!this.catchingUp) this.audio.environment?.(zone || "room");
    if (this.selected && !this.p.goal) {
      this.respond(this.selected);
      this.selected = null;
    }
    this.still = walk > 0 ? 0 : this.still + dt;
    const old = this.mx;
    const bySet = this.free && (this.selected?.[0] === "tv" || this.p.x > 677 && this.p.y > 432);
    this.makeSpace = Math.max(0, Math.min(1, this.makeSpace + dt * (bySet ? 1.24 : -1.05)));
    const mp = momPosition(t, this.makeSpace);
    this.mx = mp.x;
    this.my = mp.y;
    this.dx = (this.mx - old) / dt;
    if (Math.abs(this.mx - this.p.x) > 44) this.maface = this.mx > this.p.x ? -1 : 1;
    const watch = this.mx > this.p.x ? 1 : -1;
    let face2 = 0;
    if (this.until > t) face2 = this.gaze;
    else if (!this.startedMoving && (t >= 3.45 && t < 3.57 || t > 11.88 && t < 12)) face2 = -1;
    else if (this.still > 0.18 && t < 17.31 && t >= 2.05 || this.response > t) face2 = watch;
    else if (!this.startedMoving && t > 18.85) face2 = 1;
    else if (!this.startedMoving && t < 2.05) face2 = 1;
    else if (this.still > 2.4 && t > 20) face2 = watch;
    face2 = this.cookie?.facing || face2;
    if (this.a.update(dt, this.p, walk, this.h, face2) && t - this.lastStep > 0.088) {
      if (!this.catchingUp) this.audio.fx(zone ? "step" : "sock");
      this.lastStep = t;
    }
  }
  mouth(who) {
    const q = this.who;
    const j = this.audio.language === "ja";
    if (who === "mom" && q) {
      const [line8, d] = q;
      if (line8 === 1 && (j && (d > 1.25 && d < 1.43 || d > 3.98) || !j && (d > 0.72 && d < 0.97 || d > 2.63 && d < 2.88 || d > 4.08))) return 0;
      if (line8 === 3) {
        if (j && (d > 1.04 && d < 1.13 || d > 2 && d < 2.08 || d > 2.74)) return 0;
        if (!j && (d < 0.11 || d > 0.74 && d < 0.83 || d > 1.34 && d < 1.47 || d > 1.74)) return 0;
        if (j && d >= 2.6) return 0.18;
      }
    }
    if (this.audio.speaker === who) return this.audio.mouth;
    return q && (q[0] % 2 ? "mom" : "shin") === who ? this.audio.lip?.(...q) || 0 : 0;
  }
  pose() {
    const t = this.t;
    let mood2 = "idle", gesture = "", tilt = 0, look = 0;
    if (this.title) {
      gesture = t % 6 > 3.65 ? "snack" : "";
      mood2 = t % 6 > 2.1 && t % 6 < 3.55 ? "idle" : "impish";
      tilt = -0.038;
      look = t % 6 > 4.8 ? 0 : 1;
    } else if (t < 2.1) {
      gesture = t < 1.02 ? "snack" : "bite";
      mood2 = t > 1.16 && t < 1.82 ? "smile" : "idle";
      look = t > 1.65 ? -1 : 1;
    } else if (t < 3.7) {
      gesture = t < 2.74 ? "bite" : "hide";
      mood2 = t < 2.34 ? "wow" : t < 2.99 ? "idle" : "impish";
      tilt = t < 2.7 ? -0.08 : 0;
      look = t < 2.93 ? 1 : 0;
    } else if (t < 5.32) {
      gesture = t < 4.75 ? "hide" : "thinking";
      tilt = t < 4.6 ? -0.145 : 0;
    } else if (t < 7.62) {
      mood2 = t < 6.28 ? "idle" : "impish";
      gesture = "spread";
      tilt = -0.075;
      look = t < 5.92 ? 1 : t < 6.58 ? 0 : 1;
    } else if (t < 9.7) {
      mood2 = "idle";
      look = 1;
    } else if (t < 12.42) {
      mood2 = t < 10.58 ? "idle" : t < 10.89 ? "wow" : t < 11.25 ? "idle" : t < 11.66 ? "sheepish" : "impish";
      tilt = t < 11.24 ? -0.08 : -0.17;
      look = 1;
    } else if (t < 13.44) {
      mood2 = "idle";
      gesture = "thinking";
      look = t < 12.94 ? 0 : 1;
    } else if (t < 15.99) {
      mood2 = t < 14.04 ? "idle" : t < 14.44 ? "annoyed" : "impish";
      gesture = t > 14.04 ? "point" : "";
      look = 1;
      tilt = t < 14.12 ? 0.022 : -0.048;
    } else if (t < 18.4) mood2 = t < 17.32 ? "impish" : "idle";
    else if (t < 20.1) {
      mood2 = t < 19.25 ? "idle" : "impish";
      tilt = t < 19.25 ? -0.05 : 0;
    } else if (this.still > 2) {
      const glance = t % 7;
      gesture = glance > 5.22 && glance < 5.88 ? "thinking" : "";
      mood2 = glance > 1.7 && glance < 3.35 || glance > 5.87 ? "impish" : "idle";
      look = glance > 4.7 ? Math.sign(this.mx - this.p.x) : 0;
    }
    if (this.startedMoving && !this.free) {
      gesture = "";
      mood2 = this.a.walk ? "idle" : t < 1.5 ? "idle" : "impish";
      look = this.a.walk ? 0 : Math.sign(this.mx - this.p.x);
      tilt = 0;
    }
    if (this.response > t) {
      mood2 = "wow";
      gesture = "spread";
    }
    if (this.until > t) {
      gesture = { orange: "orange", snack: "bite", news: "paper", tv: "point", mom: "spread", door: "", dining: "", clock: "thinking", books: "point", garden: "spread", block: "spread", vase: "thinking", fish: "point", tea: "thinking", letter: "thinking" }[this.reaction] || "";
      mood2 = ["mom", "books", "news", "letter", "dining", "door"].includes(this.reaction) ? "impish" : ["fish", "tea"].includes(this.reaction) ? "wow" : this.reaction === "snack" ? "smile" : "idle";
    }
    if ((this.a.walk || Math.abs(this.a.shown) > 2) && !["orange", "bite", "snack", "paper", "hide"].includes(gesture)) gesture = "";
    if (this.a.walk && mood2 === "sheepish") mood2 = "idle";
    if (this.a.walk && mood2 === "annoyed") mood2 = "idle";
    let reach = 1, open2 = 1, think = 1, raise, bite;
    if (t < this.until || t < this.response) {
      const end = t < this.until ? this.until : this.response;
      const dur = t < this.until ? 1.75 : 1.38;
      const lift2 = ramp(t, end - dur, end, 0.23, 0.22);
      reach = open2 = think = raise = lift2;
      bite = ramp(t, end - dur + 0.2, end - 0.14, 0.2, 0.26);
    } else if (!this.title && !this.startedMoving && t < 20) {
      think = t < 8 ? ramp(t, 4.75, 5.32, 0.17, 0.15) : ramp(t, 12.42, 13.44);
      reach = ramp(t, 14.04, 15.96, 0.2, 0.16);
      open2 = ramp(t, 5.32, 7.62, 0.16, 0.18);
    } else if (gesture === "thinking") think = ramp(t % 7, 5.22, 5.88);
    const speaking = this.mouth("shin");
    const beats2 = t < 8 ? [5.36, 5.65, 6.69] : [13.48, 14.14, 15.18];
    let accent2 = 0;
    if (!this.title && !this.a.walk) for (const e2 of beats2) {
      const i = (t - e2) * 17;
      if (i >= 0 && i <= 5) accent2 = between([0, -0.9, -0.7, 0.86, 0.42, 0], i);
    }
    if (!this.a.walk && Math.abs(this.a.shown) === 2) {
      const age = t - this.laughAt, zh = this.audio.language === "zh";
      if (!this.startedMoving && age > -1e-3 && age < (zh ? 1.118 : 1.296)) {
        const i = age * 16 * (zh ? 1.16 : 1);
        const jaw = between([0.2, 0.3, 0.37, 0.45, 0.63, 1, 1, 0.8, 0.36, 0.34, 1, 0.88, 0.53, 0.25, 0.98, 0.91, 0.45, 0.34, 0.96, 0.95, 0.62, 0.32], i);
        return { mood: "laugh", gesture: "boast", boast: ramp(age, 0, zh ? 1.118 : 1.296, 0.15, 0.14), look: 0, speaking: jaw, tilt: 0.044 - 0.105 * jaw, accent: 1.6 - 3 * jaw, lean: -6 - 9 * jaw };
      }
      const a = t - this.giggleAt;
      if (a >= 0 && a < 0.66 && t < this.until) {
        const jaw = between([0.3, 0.88, 0.94, 0.49, 0.35, 0.94, 0.79, 0.52, 0.82, 0.73, 0.29], a * 16);
        return { mood: "chuckle", gesture: this.reaction === "news" ? "paper" : "", look: 0, speaking: jaw, tilt: 0.01 - 0.09 * jaw, accent: 1 - 2 * jaw };
      }
    }
    return { mood: mood2, gesture, tilt, look, speaking, accent: accent2, open: open2, reach, think, raise, bite };
  }
  get shot() {
    return view(this);
  }
  get camera() {
    const t = this.t;
    if (this.title) return hallView(0);
    if (this.free && this.tv && !this.viaRemote && this.reaction === "tv" && t >= this.until - 1.55 && t < this.until - 0.57 && !this.a.walk) {
      return { cx: 701, cy: 382, k: 1.86 };
    }
    if (this.free && this.reaction === "news" && t < this.until - 0.12 && t >= this.giggleAt - 0.22 && !this.a.walk) {
      return { cx: 613, cy: 352, k: 2.48 };
    }
    if (!this.title && !this.startedMoving) {
      if (t < 4.76 || t >= 17.31) return hallView(this.openingPan);
      if (t >= 4.76 && t < 7.61) return { cx: 239, cy: 367, k: 2.34 };
      if (t >= 10.62 && t < 11.96) return { cx: 336, cy: 309, k: 3.04 };
      if (t >= 8.91 && t < 10.62) return { cx: 589, cy: 189, k: 2.46 };
      if (t >= 12.86 && t < 17.31) return { cx: 282, cy: 352, k: 2.48 };
    }
    return floorView;
  }
  emotion() {
    const t = this.t;
    let emotion = this.title ? "idle" : t < 0.36 ? "idle" : t < 4.84 ? "call" : t < 8.96 ? "wait" : t < 12 ? "surprised" : t < 15.71 ? "wait" : t < 16.48 ? "call" : t < 18 ? "happy" : "idle";
    if (this.title && this.audio.speaker === "mom") emotion = "surprised";
    if (emotion === "surprised" && this.audio.language === "ja") emotion = "dry";
    if (!this.title && this.audio.language === "zh" && t >= 11.12 && t < 12) emotion = "wait";
    if (t > 20 && this.until > t) emotion = this.reaction === "mom" ? "happy" : "wait";
    return emotion;
  }
  render(g2) {
    const t = this.t, p2 = this.p;
    const shot = this.shot;
    if (shot) return renderView(g2, shot, this, this.emotion());
    const { cx, cy, k, nearX = 0 } = this.camera;
    g2.save();
    g2.translate(480, 270);
    g2.scale(k, k);
    g2.translate(-cx, -cy);
    g2.drawImage(this.bg, 0, 0, 960, 540);
    const pink2 = smooth(this.pink);
    interiors(g2, this.bg, smooth(this.fold), pink2, t);
    garden(g2, t);
    const options = this.pose(), pose3 = this.cookie?.pose(options) || options;
    const reveal = (fn) => {
      if (this.reveal) {
        g2.save();
        g2.globalAlpha *= smooth(this.reveal);
        fn();
        g2.restore();
      }
    };
    reveal(() => drawRug(g2, t, false, this.cookie?.rug || { withoutSnack: pose3.gesture === "bite" }));
    if (this.marker && t - this.marker.at < 0.66) {
      const age = (t - this.marker.at) / 0.66;
      g2.save();
      g2.globalAlpha = 1 - age;
      g2.strokeStyle = "white";
      g2.lineWidth = 2.4;
      g2.beginPath();
      g2.ellipse(this.marker.x, this.marker.y, 12 + age * 23, 4 + age * 9, 0, 0, 7);
      g2.stroke();
      g2.restore();
    }
    const emotion = this.emotion();
    const ht = 263 + (this.my - 390) * 0.84;
    const kid2 = () => {
      shadow3(g2, p2.x - 1, p2.y - 1, this.h * 0.31, this.h * 0.066, 0.21);
      drawKid(g2, p2, this.a, this.h, t, pose3);
    };
    const mother = () => {
      shadow3(g2, this.mx, this.my - 2, 49, 10, 0.19);
      drawMom(g2, this.mx, this.my, ht, t, { look: this.maface, emotion, dx: this.dx, speaking: this.mouth("mom"), ...this.cookie?.mother });
    };
    const drawDesk = () => drawTable(g2, t, { extras: this.chapter?.chapter === 8 ? 0 : smooth(this.reveal), withoutTea: this.chapter?.chapter === 8, tvOn: !!this.tv, withoutPaper: pose3.gesture === "paper", withoutOrange: pose3.gesture === "orange" });
    const crt = () => {
      if (nearX + 821 > cx + 480 / k) return;
      g2.save();
      g2.translate(nearX, 0);
      if (p2.x > 773 + nearX && p2.y < 451) g2.globalAlpha *= 1 - 0.73 * smooth((p2.x - 773 - nearX) / 58);
      tv(g2, t, this.tv);
      g2.restore();
    };
    const desktop = p2.x > 585 ? 368 : 502;
    const roles = [[p2.y, kid2], [this.my, mother], [504, crt], [desktop, drawDesk]];
    roles.push([452, () => reveal(() => drawRug(g2, t, true))]);
    this.layerHook?.(g2, roles, desktop);
    roles.sort((a, b) => a[0] - b[0]);
    for (const [, draw3] of roles) draw3();
    this.cookie?.airborne(g2);
    g2.restore();
  }
};

// route.js
var labels = ["媽媽的差事", "追上單車", "一百日圓", "風間的南瓜", "露天茶座", "搖晃的木板", "穿過公園", "送到家了"];
var beats = {
  opening: [1, "room", "推控制桿或點地面，接手小新"],
  comic: [1, "room", "點媽媽接差事，或悄悄拿起坐墊上的餅乾"],
  ask: [1, "room", "去媽媽身邊拿藍盆和一百日圓"],
  leave: [1, "room", "穿過後方趟門，到玄關穿鞋"],
  shoes: [1, "entry", "穿上黃色鞋子"],
  exit: [1, "entry", "從開着的大門出去"],
  chase: [2, "gate", "向右追單車，或點小白帶路去等小販"],
  sprint: [2, "lane", "追近單車，等喇叭停下才叫他"],
  join: [3, "estate", "在街坊後面排隊"],
  next: [3, "estate", "輪到你了，把空盆交給小販"],
  pay: [3, "estate", "交給小販一百日圓"],
  take: [3, "estate", "雙手接過豆腐"],
  lost: [3, "estate", "向街坊問路，或點右邊的紅郵筒走近路"],
  way: [3, "estate", "走到街口，找剛才經過的路"],
  turn: [3, "lane", "找出去程看過的地標"],
  backstreet: [3, "lane", "從左邊街口轉入菜檔"],
  market: [4, "market", "去找風間，或沿右邊離開菜檔"],
  dodge: [4, "market", "南瓜滾來了，沿上面或下面走過去"],
  through: [4, "market", "沿菜檔往右走，到露天茶座"],
  cafe: [5, "cafe", "在傘下歇一歇，或沿右邊繼續走"],
  sitting: [5, "cafe", "聽聽隔籬枱的對話，再拿回藍盆"],
  rested: [5, "cafe", "沿右邊走，前面有工程"],
  works: [6, "works", "前面修路，選一條路回家"],
  plank: [6, "works", "等木板停震，再沿上方木板過去"],
  around: [6, "works", "從下方繞路，等街坊讓開再行"],
  passed: [6, "works", "向右穿過公園，或點左邊街坊抄近路回家"],
  park: [7, "park", "跟着跑步隊，或沿小徑走"],
  team: [7, "park", "跟着隊伍穿過公園，留意腳下的球"],
  path: [7, "park", "繞過木樁，跟着小白跑"],
  gate: [7, "gate", "找到紅屋頂了，從大門回家"],
  indoor: [8, "entry", "除鞋，慢慢走回客廳"],
  deliver: [8, "room", "把藍盆放到矮桌上"],
  placed: [8, "room", "豆腐完整送達"],
  decide: [8, "room", "小葵伸手了！"],
  splash: [8, "room", "豆腐飛起來了"],
  hug: [8, "room", "兩隻手都忙着"],
  photo: [8, "room", "買豆腐呀！"],
  free: [8, "room", "點趟門出外探索，或在客廳重看相簿"]
};
var decisions = {
  fork: [["main", "沿大路追", "看清單車轉彎"], ["alley", "抄近路", "認住黃衫露台"]],
  greet: [["wall", "靠牆讓路", "留意南瓜"], ["hello", "叫風間", "看他轉身"]],
  seat: [["sit", "坐低歇一歇", "聽聽隔籬枱"], ["pass", "直接走", "小心捧好"]],
  crossing: [["plank", "走木板", "留意板尾"], ["around", "繞行人路", "跟街坊借過"]],
  race: [["team", "跟跑步隊", "跑入隊尾"], ["path", "跟小白", "停下等牠"]],
  finish: [["splash", "搶回藍盆", ""], ["hug", "先抱小葵", ""]]
};
var defaultSpawns = {
  opening: [245, 409],
  comic: [245, 409],
  ask: [339, 374],
  leave: [656, 397],
  shoes: [295, 459],
  exit: [457, 451],
  chase: [367, 361],
  sprint: [108, 419],
  join: [117, 425],
  next: [309, 413],
  pay: [525, 425],
  take: [525, 425],
  lost: [527, 424],
  way: [677, 443],
  turn: [849, 432],
  backstreet: [392, 400],
  market: [91, 424],
  dodge: [247, 429],
  through: [685, 429],
  cafe: [92, 418],
  sitting: [393, 363],
  rested: [423, 370],
  works: [95, 410],
  plank: [193, 358],
  around: [196, 469],
  passed: [742, 414],
  park: [103, 418],
  team: [178, 439],
  path: [178, 377],
  gate: [849, 448],
  indoor: [677, 398],
  deliver: [382, 324],
  placed: [355, 368],
  decide: [355, 368],
  splash: [355, 368],
  hug: [355, 368],
  photo: [355, 368],
  free: [300, 390]
};
var ends = /* @__PURE__ */ new Set(["splash", "hug", "photo"]);
function layout(step, flags2) {
  const place = ["sprint", "turn", "backstreet"].includes(step) && flags2.road === "alley" ? "alley" : beats[step][1];
  const box3 = place === "entry" ? [200, 394, 857, 502] : [57, 331, 903, 507];
  let obstacles = [];
  if (place === "gate") obstacles = [[79, 316, 207, 360]];
  if (place === "lane") obstacles = [[295, 315, 379, 388], [578, 439, 668, 530]];
  if (place === "alley") obstacles = [[273, 384, 353, 530], [505, 300, 600, 419]];
  if (place === "estate") obstacles = [[610, 310, 813, 387]];
  if (place === "market") obstacles = [[370, 282, 489, 364], [615, 456, 690, 525]];
  if (place === "cafe") obstacles = [[128, 310, 285, 369], [464, 314, 573, 362]];
  if (place === "works") {
    if (step === "plank") obstacles = [[238, 395, 723, 529]];
    else if (step === "around") obstacles = [[239, 303, 719, 429], [383, 435, 452, 465], [548, 480, 620, 534]];
    else obstacles = [[241, 391, 720, 439]];
  }
  if (step === "path") obstacles = [[287, 306, 353, 388], [438, 412, 511, 529], [622, 300, 688, 381]];
  if (step === "team") obstacles = [[310, 475, 372, 525], [611, 303, 691, 378]];
  return { place, box: box3, obstacles };
}
function targets(r) {
  const mark2 = (id, label, x, y, fx2 = x, fy = y, rx = 60, ry = 65) => ({ id, label, x, y, fx: fx2, fy, rx, ry });
  const right = (id, label, y = 421) => mark2(id, label, 878, y - 37, 884, y, 71, 112);
  const desk = (id, label) => mark2(id, label, 418, 389, 352, 375, 137, 51);
  switch (r.step) {
    case "opening":
      return [mark2("skip", "回應", 240, 331)];
    case "comic":
    case "ask": {
      const m = r.room;
      return [
        mark2("mother", "找媽媽", m.mx, m.my - 136, m.mx - 89, m.my - 17, 68, 145),
        m.cookieBite,
        m.cookieTarget,
        !r.flags.book && desk("book", "放漫畫"),
        mark2("toy", "玩小車", 707, 449, 676, 478, 48, 33)
      ].filter(Boolean);
    }
    case "leave":
      return [mark2("door", "去玄關", 382, 203, 383, 314, 83, 138)];
    case "shoes":
      return [mark2("shoes", "穿鞋", 444, 429, 437, 454, 90, 60)];
    case "exit":
      return [mark2("exit", "出門", 683, 209, 683, 394, 112, 186)];
    case "chase":
      return [right("fork", "追上去", 402), mark2("wait", "跟小白", 147, 302, 189, 378, 70, 56)];
    case "sprint":
      return [mark2("call", "叫住佢", r.bikeX, 257, r.bikeX, 398, 152, 174)];
    case "join":
      return [mark2("line", "排隊", 250, 423, 250, 423, 123, 114)];
    case "next":
      return [mark2("give", "遞個盆", 693, 252, 525, 417, 168, 178)];
    case "pay":
      return [mark2("pay", "畀錢", 692, 251, 525, 417, 190, 191)];
    case "take":
      return [mark2("take", "接豆腐", 605, 271, 525, 417, 166, 135)];
    case "lost":
      return [mark2("ask", "問路", 787, 294, 684, 447, 83, 143), mark2("short", "抄近路", 920, 244, 877, 410, 49, 83)];
    case "way":
      return [right("market", "搵路")];
    case "turn":
      return [r.flags.road === "alley" ? mark2("remember", "睇露台", 218, 95, 191, 368, 114, 101) : mark2("remember", "睇信箱", 598, 224, 560, 393, 72, 83)];
    case "backstreet":
      return [mark2("corner", "去菜檔", 66, 350, 80, 396, 79, 110)];
    case "market":
      return [mark2("greet", "風間？", 501, 285, 276, 403, 132, 125), right("cafe", "去茶座")];
    case "dodge":
      return [right("safe", "避南瓜", r.flags.market === "wall" ? 357 : 432)];
    case "through":
      return [right("cafe", "去茶座")];
    case "cafe":
      return [mark2("seat", "歇一歇", 539, 205, 395, 363, 154, 130), right("works", "繼續走")];
    case "sitting":
      return [mark2("listen", "偷聽", 208, 180, 387, 367, 148, 147), mark2("lift", "拎返盆", 535, 204, 399, 359, 103, 103), right("works", "離開")];
    case "rested":
      return [right("works", "繼續走"), mark2("seat", "回座位", 539, 205, 395, 363, 154, 130)];
    case "works":
      return [mark2("crossing", "揀條路", 229, 372, 195, 411, 116, 105)];
    case "plank":
      return [right("over", "過木板", 361)];
    case "around":
      return [right("over", "借過", 473)];
    case "passed":
      return [right("park", "去公園"), mark2("shortcut", "返屋企", 113, 301, 170, 384, 74, 147)];
    case "park":
      return [mark2("race", "跟邊個", 235, 328, 212, 416, 163, 136)];
    case "team":
    case "path":
      return [right("gate", "返屋企", 425)];
    case "gate":
      return [mark2("indoor", "入屋", 376, 205, 377, 350, 120, 170)];
    case "indoor":
      return [mark2("indoors", "除鞋", 286, 412, 288, 453, 163, 95)];
    case "deliver":
      return [desk("deliver", "放低盆"), r.room.cookieTarget].filter(Boolean);
    case "free":
      return [
        mark2("album", "相簿", 440, 383, 351, 375, 56, 33),
        r.room.cookieTarget,
        mark2("toy", "玩小車", 707, 449, 676, 478, 48, 33),
        !r.flags.trial && mark2("wander", "出門探索", 386, 197, 383, 314, 83, 118),
        mark2("baby", "逗小葵", 534, 438, 527, 512, 59, 65)
      ].filter(Boolean);
    default:
      return [];
  }
}
var safeSteps = Object.keys(beats).filter((k) => !ends.has(k) && k !== "decide");
var saveKey = "kasukabe.246C.162";
var albumKey = "kasukabe.246C.photos.1";
function readLocal(key2) {
  try {
    return JSON.parse(localStorage.getItem(key2));
  } catch {
    return null;
  }
}
function storeLocal(key2, v) {
  try {
    localStorage.setItem(key2, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

// delivery16.js
var standing = new Acting(1);
var clamp11 = (x) => Math.min(1, Math.max(0, x));
function fade3(start2, end, t) {
  const x = clamp11((t - start2) / (end - start2));
  return x * x * (3 - 2 * x);
}
function shadow4(g2, x, y, w, h, alpha = 0.23) {
  g2.fillStyle = "rgba(68,42,26," + alpha + ")";
  g2.beginPath();
  g2.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  g2.fill();
}
var tableOpts = { withoutPaper: true, withoutTea: true };
function view2(g2, r, zoom, x, y) {
  g2.translate(480, 270);
  g2.scale(zoom, zoom);
  g2.translate(-x, -y);
  g2.drawImage(r.assets.bg, 0, 0, 960, 540);
}
function renderLanding(g2, r, t) {
  view2(g2, r, 1.92, 410, 302);
  const progress3 = clamp11((t - 0.14) / 0.72);
  const release3 = clamp11((t - 0.96) / 0.43);
  const hit2 = Math.max(0, t - 0.86);
  const ripple = 0.36 * Math.sin(hit2 * 14) * Math.exp(-3.6 * hit2);
  const glance = fade3(1.18, 1.49, t);
  const table3 = (ctx) => {
    drawTable(ctx, r.t, tableOpts);
    shadow4(ctx, 440, 385, 41, 6.5, 0.23 * fade3(0.39, 0.86, t));
  };
  drawKid(g2, { x: 375, y: 408 }, standing, 210, r.t, {
    carry: "full",
    mood: t > 1.34 ? "grin" : "idle",
    chin: glance * 0.57,
    look: 0.43 + 0.57 * glance,
    slosh: r.water.level * (1 - progress3) + ripple,
    curd: ripple * 0.57,
    setDown: { x: 440, y: 359, w: 100, progress: progress3, release: release3, table: table3 }
  });
}
function renderDelivery(g2, r) {
  const choosing = r.step === "decide", t = choosing ? 4.88 + r.age : r.age;
  const glance = fade3(0.03, 0.22, t), chin = fade3(0.12, 0.57, t) * (1 - fade3(3.95, 4.26, t));
  const notice = fade3(3.91, 4.29, t), toward = fade3(4.18, 4.65, t);
  const crawl = fade3(1.08, 4.02, t), reach = fade3(3.88, 4.73, t);
  const hug2 = choosing && r.selection === 1;
  const lift2 = fade3(0.64, 0.96, t) * (1 - fade3(2.84, 3.24, t));
  const mood2 = hug2 ? "grin" : notice > 0.45 ? "wow" : t > 1.86 && t < 2.45 ? "smile" : "grin";
  g2.save();
  view2(g2, r, 1.32, 505, 265);
  shadow4(g2, 690, 411, 50, 10);
  drawMom(g2, 690, 411, 282, r.t + 22, { emotion: notice > 0.77 ? "wait" : "happy", look: -1, glance: notice * 5 });
  const posture = choosing ? hug2 ? "spread" : "point" : lift2 > 0.01 ? "boast" : "";
  drawKid(g2, { x: 354, y: 398 }, standing, 186, r.t, {
    mood: mood2,
    gesture: posture,
    boast: 0.42 + 0.58 * lift2,
    reach: 0.8,
    open: 0.8,
    look: 0.19 + 0.81 * glance,
    chin,
    tilt: -0.1 * chin + 0.26 * notice,
    lean: 8 * toward,
    speaking: r.speaking("shin")
  });
  drawTable(g2, r.t, tableOpts);
  shadow4(g2, 440, 385, 42, 7);
  drawBasin(g2, 440, 359, 100, { full: true, t: r.t, slosh: 0.045 * Math.exp(-4 * t) * Math.sin(t * 14) });
  const bx = 701 - 117 * crawl, by = 453 - 7 * crawl;
  shadow4(g2, bx, by, 45, 8);
  baby(g2, bx, by, 139, r.t, {
    face: -1,
    walk: crawl > 0 && crawl < 1,
    joy: hug2,
    tilt: -0.17 * reach,
    reach,
    up: reach * (0.93 + 0.07 * Math.sin(r.t * 5))
  });
  if (choosing) {
    const x = hug2 ? 604 : 478, y = hug2 ? 334 : 320;
    g2.translate(x, y);
    g2.rotate(0.11 * Math.sin(t * 5));
    const lines3 = new Path2D("M-1 -5L1 -16M7 -2L18 -13M12 4L23 3");
    for (const [color2, width] of [["#fff9df", 6], ["#9e4125", 2]]) {
      g2.strokeStyle = color2;
      g2.lineWidth = width;
      g2.stroke(lines3);
    }
  }
  g2.restore();
}

// paintC.js
var { sin: sin7, cos: cos7, min: min6, max: max6, PI: PI6 } = Math;
var clamp12 = (x) => max6(0, min6(1, x));
var smooth2 = (x) => clamp12(x) ** 2 * (3 - 2 * clamp12(x));
var ink14 = "#382727";
function oval11(g2, x, y, w, h, col2, pen2) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, 0, 0, 2 * PI6);
  g2.fillStyle = col2;
  g2.fill();
  if (pen2) {
    g2.strokeStyle = pen2;
    g2.lineWidth = 1.6;
    g2.stroke();
  }
}
function shadow5(g2, x, y, w, scale2 = 1) {
  oval11(g2, x, y, w, w * 0.18 * scale2, "#26213b32");
}
function line6(g2, d, col2 = ink14, w = 1.6) {
  g2.strokeStyle = col2;
  g2.lineWidth = w;
  g2.stroke(new Path2D(d));
}
function rays(g2, x, y, k = 1) {
  g2.save();
  g2.translate(x, y);
  g2.scale(k, k);
  const d = "M0 -10L3 -29 M12 -5L24 -23 M18 2L37 -4";
  line6(g2, d, "#fffbde", 7);
  line6(g2, d, "#9d3823", 3);
  g2.restore();
}
function coin(g2, x, y, w) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(-0.14);
  g2.scale(w / 50, w / 50);
  oval11(g2, 0, 0, 25, 25, "#b9c7c1", ink14);
  oval11(g2, 0, 0, 21, 21, "#dfe0d4", "#6e7e81");
  line6(g2, "M-18 -5L-14 -9V8M-17 8H-11M-8 0C-8 -12 2 -12 2 0C2 12 -8 12 -8 0M6 0C6 -12 16 -12 16 0C16 12 6 12 6 0 M-9 13Q1 16 10 12", "#464749", 2.1);
  g2.restore();
}
function vignette(g2, x, y, k) {
  g2.translate(480, 270);
  g2.scale(k, k);
  g2.translate(-max6(480 / k, min6(x, 960 - 480 / k)), -max6(270 / k, min6(y, 540 - 270 / k)));
}
function arrow2(g2, x, y, k, side = false, colour = "#ffd459") {
  g2.save();
  g2.translate(x, y);
  if (side) g2.rotate(x < 100 ? PI6 / 2 : -PI6 / 2);
  g2.scale(k, k);
  const p2 = new Path2D("M-13 -14Q-15 -18 -9 -17L0 -12L10 -17Q15 -19 13 -13L3 -1 Q0 3 -3 -1Z");
  g2.lineWidth = 6;
  g2.strokeStyle = "#fff9de";
  g2.stroke(p2);
  g2.fillStyle = colour;
  g2.fill(p2);
  g2.strokeStyle = "#522827";
  g2.lineWidth = 2;
  g2.stroke(p2);
  g2.restore();
}
function markTarget(g2, r) {
  const t = r.t, a = r.focus;
  if (!a || r.recover > 0 || a.id === "snack" && r.room.cookieAction) return;
  const q = r.circle;
  if (q && t - q.at < 0.6) {
    const k = (t - q.at) / 0.6;
    g2.save();
    g2.globalAlpha = 1 - k;
    g2.strokeStyle = "#fffbe6";
    g2.lineWidth = 2.7;
    g2.beginPath();
    g2.ellipse(q.x, q.y, 19 + 18 * k, 7 + 8 * k, 0, 0, PI6 * 2);
    g2.stroke();
    g2.restore();
  }
  const isHorn = r.step === "sprint";
  if (isHorn) {
    if (r.hornOn) rays(g2, r.bikeX + 87, 199, 1.18 + sin7(t * 12) * 0.18);
    if (r.window || r.callFails >= 2) rays(g2, r.p.x + 44, r.p.y - r.h + 19, 1.16);
    return;
  }
  if (r.selected || r.age < 0.38 || r.p.moving && r.still < 1) return;
  const alternate = { chase: [151, 244], lost: [916, 185], market: [894, 381], passed: [113, 156] }[r.step];
  if (alternate && !r.selected && (r.age < 5 || r.still > 3 || r.pulse > t)) {
    const [x2, y2] = alternate;
    if (Math.abs(a.x - x2) > 65) arrow2(g2, x2, y2 + 3 * sin7(t * 4.6), 0.96, r.step === "market", "#fffbca");
  }
  const side = a.x > 850 && a.id !== "short" || a.id === "corner";
  const y = {
    book: 357,
    deliver: 354,
    mother: 98,
    door: 150,
    snack: 430,
    exit: 158,
    shoes: 391,
    give: 104,
    pay: 136,
    take: 215,
    line: 375,
    ask: 118,
    greet: 170,
    seat: 145,
    listen: 115,
    lift: 166,
    crossing: 293,
    excuse: 119,
    race: 218,
    indoor: 125,
    indoors: 360,
    wait: 244,
    short: 185,
    shortcut: 156
  }[a.id] ?? a.y - 11;
  const x = a.id === "corner" ? 69 : side ? 891 : a.x;
  const bump = 4 * sin7(t * 4.6);
  if (r.age < 4.7 || r.still > 3 || r.pulse > t || r.step === "join" || r.step === "sitting") {
    arrow2(g2, x + (side ? bump : 0), y + (side ? 0 : bump), 1.18, side);
  }
  if (r.step === "join" || r.step === "lost") {
    g2.save();
    g2.setLineDash([8, 6]);
    g2.lineWidth = 2;
    g2.strokeStyle = "#fff9d5";
    g2.beginPath();
    g2.ellipse(a.fx, a.fy, 43, 13, 0, 0, PI6 * 2);
    g2.stroke();
    g2.restore();
  }
}
function roomLayers(g2, r, roles) {
  const t = r.t;
  if (r.step === "opening") return;
  const z = r.p.x > 585 ? 368.1 : 502.1;
  roles.push([z, () => {
    if (r.flags.book && r.chapter === 1) drawComic(g2, 371, 382, 62);
    if ((r.step === "comic" || r.step === "ask") && r.cut?.id !== "coin") {
      shadow5(g2, 549, 368, 35);
      drawBasin(g2, 549, 353, 67, { full: false, t });
      coin(g2, 521, 361, 16);
    }
    if (r.step === "placed" || r.step === "decide" || r.step === "free") {
      shadow5(g2, 440, 403, 55);
      drawBasin(g2, 440, 383, 115, { full: true, slosh: 0.21 * Math.exp(-2 * r.age) * sin7(12 * t), t });
    }
  }]);
  if (r.chapter === 8) {
    const free = r.step === "free", f = r.step === "deliver" ? 0 : r.step === "decide" || free ? 1 : smooth2((r.age - 0.4) / 2.5);
    const x = 707 - 171 * f, y = 499 - 6 * f;
    roles.push([513, () => {
      shadow5(g2, x, y, 48);
      const joyful = free && r.giggleUntil > r.t;
      baby(g2, x, y - (joyful ? 5 * Math.abs(sin7(t * 8)) : 0), 117, t, {
        walk: f > 0 && f < 1,
        face: -1,
        joy: joyful,
        tilt: joyful ? 0.15 * sin7(11 * t) : 0,
        reach: free ? 0.12 : f === 1 ? 0.72 + 0.24 * sin7(t * 5) : 0
      });
      if (r.step === "decide") {
        const hug2 = r.selection === 1, blink2 = 0.85 + 0.1 * sin7(t * 6);
        if (hug2) rays(g2, x + 32, y - 100, blink2);
        else rays(g2, 470, 354, blink2);
      } else if (f === 1 && !free) rays(g2, x + 32, y - 100, 0.75);
    }]);
  }
}
function base2(g2, r, key2 = r.place) {
  g2.drawImage(r.assets[key2], 0, 0, 960, 540);
}
function player2(g2, r) {
  const p2 = r.p, h = r.h;
  shadow5(g2, p2.x, p2.y, h * 0.32);
  drawKid(g2, p2, r.a, h, r.t, r.pose());
  if (r.recover > 0.22) {
    rays(g2, p2.x + 45, p2.y - h, 0.9);
    for (let i = 0; i < 4; i++) {
      const k = 1 - r.recover;
      oval11(g2, p2.x + (i < 2 ? -1 : 1) * (50 + i * 6 + 45 * k), p2.y - 47 + 51 * k - 48 * Math.sin((k + i * 0.09) * 3.8), 3, 5, "#8adce3", "#486e87");
    }
  }
}
function renderStreet(g2, r) {
  const t = r.t, step = r.step, age = r.age, where = r.place, k = r.cut;
  const roles = [];
  base2(g2, r);
  function add(y, fn) {
    roles.push([y, fn]);
  }
  function npc(kind, x, y, h, opts = {}, offset = 0) {
    add(y, () => {
      shadow5(g2, x, y, h * (kind === "vendor" ? 0.48 : kind === "dog" ? 0.61 : kind === "runner" ? 0.23 : 0.205));
      neighbour(g2, kind, x, y, h, t + offset, opts);
    });
  }
  function thing(kind, x, y, w, rotation = 0) {
    add(y, () => {
      shadow5(g2, x, y, w * 0.52);
      prop(g2, kind, x, y, w, rotation);
    });
  }
  if (where === "entry") {
    if (step === "shoes") thing("shoes", 462, 427, 76);
    for (let i = 0; i < 9; i++) {
      const q = (t * 0.14 + 0.37 * i) % 1;
      oval11(g2, 626 + 16 * i + 7 * sin7(q * 7 + i), 170 + q * 218, 1.2, 1.2, "#fffcea80");
    }
  }
  if (where === "gate") {
    npc("dog", 149 + 26 * sin7(t * 1.8), 337, 81, { face: cos7(t * 1.8) > 0 ? 1 : -1, walk: true });
    if (step === "chase" && r.choice !== "fork") npc("vendor", r.bikeX, 373, 269, { walk: true, horn: age < 2.5 });
    else if (!r.choice) npc("lady", 69 + t * 65 % 1205 - 163, 371, 235, { walk: true }, 1);
  }
  if (where === "lane" || where === "alley") {
    if (where === "alley") {
      thing("crate", 312, 451, 82);
      thing("crate", 310, 406, 76);
      thing("pot", 549, 399, 80);
      thing("pot", 593, 418, 51);
    } else {
      thing("pot", 343, 370, 85);
      thing("cone", 613, 465, 50);
      thing("cone", 661, 498, 44);
    }
    if (step === "sprint") {
      const go = r.bikeX < 811;
      npc("vendor", r.bikeX, 354, 254, { walk: go, horn: r.hornOn, face: go ? 1 : -1 });
      if (r.callFails || r.laps > 2) npc("aunt", 173, 333, 229, { face: 1, react: r.laps > 2 });
    } else {
      npc("lady", 739 + 24 * sin7(t * 1.3), 367, 212, { face: -1, walk: false, react: step === "backstreet" });
      npc("dog", 820 - t * 93 % 1120, 385, 73, { face: -1, walk: true });
    }
  }
  if (where === "estate") {
    const queue = step === "join", f = k?.id === "queue" ? k.t : 0;
    const going = step === "lost" || step === "way";
    if (queue) {
      npc("aunt", 510 + 665 * smooth2(f / 2.45), 397 + 49 * sin7(f), 258, { walk: f > 0.01, talk: f === 0 });
      npc("lady", 369 + 775 * smooth2((f - 1) / 2.55), 397, 252, { walk: f > 1, react: !f }, 1.5);
    } else if (going) npc("aunt", 784, 429, 267, { face: -1, talk: k?.id === "aunt", react: r.lostFlag });
    npc("vendor", 703, 379, 274, { face: -1, talk: !!r.speaking("vendor") });
    if (step === "pay" || step === "take") add(403, () => drawBasin(g2, 605, 266, 74, { full: step === "take", t }));
    if (step === "lost" && r.lostFlag) rays(g2, r.p.x + 37, r.p.y - r.h + 11, 1);
  }
  if (where === "market") {
    const f = step === "market" ? 0 : step === "through" ? 1 : smooth2(age / 2.16);
    const hello = r.flags.market === "hello";
    npc("girl", 613 + 85 * f, 351, 141, { face: -1, react: f > 0.2, walk: f > 0.02 && f < 1 }, 2);
    npc("kazama", 479 - 46 * f, 355 + 19 * f, 157, { face: f > 0.1 ? -1 : 1, pumpkin: !f, react: f > 0 || hello });
    if (step === "dodge" && age < 2.4) {
      const o = r.pumpkin;
      thing("pumpkin", o.x, o.y, 53, o.spin);
      const j = smooth2((age - 0.12) / 0.7);
      thing("pumpkin", 421 + 46 * j, 342 + 37 * j - 49 * sin7(PI6 * j), 35, 3 * j);
      thing("pumpkin", 393 - 50 * j, 355 + 25 * j - 25 * sin7(PI6 * j), 30, -4 * j);
    }
    if (f > 0.18 && f < 0.92) rays(g2, 473, 206);
    thing("crate", 654, 499, 91);
    thing("crate", 391, 351, 58, f * 0.39);
    if (step === "through") {
      thing("pumpkin", 467, 379, 35, 3);
      thing("pumpkin", 343, 380, 30, -4);
    }
  }
  if (where === "cafe") {
    const talk = r.speech?.speaker === "couple";
    const surprise = step === "sitting" && (age > 1.1 && age < 2.9 || r.flags.chat === 1 && !talk);
    npc("man", 117, 287, 144, { seated: true, chair: false, talk, react: surprise });
    npc("date", 252, 287, 144, { seated: true, face: -1, chair: false, talk, react: surprise }, 0.3);
    if (step === "sitting") {
      const kicking = sin7(t * 5);
      const posed = new Acting(-1);
      posed.feet[0].lift = 22 + 18 * kicking;
      posed.feet[1].lift = 22 - 18 * kicking;
      posed.feet[0].x -= 41;
      posed.feet[1].x -= 30;
      drawKid(g2, { x: 489, y: 266 }, posed, 107, t, {
        shoes: true,
        gesture: surprise ? "shy" : "thinking",
        look: -1,
        tilt: 0.04 * kicking,
        mood: surprise ? "impish" : "idle",
        speaking: r.speaking("shin")
      });
      shadow5(g2, 535, 217, 25);
      drawBasin(g2, 535, 207, 48, { full: true, t });
      if (surprise) rays(g2, 255, 145, 0.52);
    }
  }
  if (where === "works") {
    bridge(g2, t, step === "plank" ? r.shaking : step === "works" && r.shaking);
    const f = step === "passed" ? 1 : r.flags.aunt ? smooth2((age - r.passing) / 1.31) : 0;
    npc("lady", 451 - 56 * f, 477 - 37 * f, 267, { face: 1, walk: f > 0 && f < 1, talk: !f });
    npc("aunt", 557 + 37 * f, 490 - 37 * f, 272, { face: -1, walk: f > 0 && f < 1, talk: !f }, 2);
    if (step === "plank" || step === "passed") {
      roles.length = 0;
      npc("lady", 113, 414, 246, { face: 1 });
      npc("aunt", 825, 478, 243, { face: -1 });
    }
  }
  if (where === "park") {
    const f = step === "team" || step === "park";
    if (f) {
      for (let i = 0; i < 3; i++) {
        const x = (age * (step === "team" ? 162 : 123) + i * 115 + 290) % 1390 - 96;
        npc("runner", x, 327 + i % 2 * 38, 204 + i % 2 * 20, { variant: i, walk: true, talk: !!r.speaking("runners") }, i * 0.37);
      }
    }
    if (step === "path" || step === "park") {
      const d = step === "park" ? { x: 515, y: 373 } : r.dog;
      npc("dog", d.x, d.y, 78, { face: step === "path" && d.x < 824 ? 1 : -1, walk: step === "path" && d.x < 824 });
      if (step === "path") {
        thing("post", 320, 376, 64);
        thing("post", 475, 477, 81);
        thing("post", 654, 367, 56);
      }
    }
    if (step === "path" || step === "team") {
      npc("kazama", 179, 309, 115, { face: 1, react: r.p.x < 474, pumpkin: false });
      npc("girl", 91, 309, 105, { face: 1, react: r.p.x < 387 }, 1.1);
    }
    if (step === "team") {
      thing("post", 342, 504, 65);
      thing("post", 648, 363, 60);
      const b = r.ball;
      add(b.y, () => {
        shadow5(g2, b.x, b.y, 23 - b.dy * 0.13);
        prop(g2, "ball", b.x, b.y - b.dy, 49, -age * 4);
      });
    }
  }
  if (step !== "sitting") add(r.p.y, () => player2(g2, r));
  roles.sort((a, b) => a[0] - b[0]);
  for (const [z, paint4] of roles) paint4();
}
function closeKid(g2, r, x, y, h, face2, options) {
  const a = new Acting(face2);
  shadow5(g2, x, y, h * 0.29);
  drawKid(g2, { x, y }, a, h, r.t, options);
}
function renderMoment(g2, r) {
  const { id, t, duration: duration2 } = r.cut, f = t / duration2, e2 = smooth2(f), time2 = r.t;
  g2.save();
  switch (id) {
    case "coin": {
      vignette(g2, 635, 266, 1.32);
      base2(g2, r, "bg");
      drawMom(g2, 749, 458, 367, time2, { look: -1, emotion: "call", speaking: r.speaking("mom") });
      closeKid(g2, r, 535, 435, 231, 1, { mood: f > 0.72 ? "impish" : "idle", carry: "empty", look: 1, tilt: f > 0.66 ? -0.12 : 0 });
      if (f > 0.48 && f < 0.63) rays(g2, 597, 349, 0.5);
      break;
    }
    case "landing":
      renderLanding(g2, r, t);
      break;
    case "book": {
      const slide = smooth2((f - 0.11) / 0.66);
      vignette(g2, 405, 308, 1.92);
      base2(g2, r, "bg");
      closeKid(g2, r, 343 + 10 * sin7(slide * PI6), 376, 162, 1, { gesture: slide > 0.8 ? "boast" : "point", mood: slide > 0.86 ? "impish" : "idle", tilt: 0.09 * sin7(slide * PI6) });
      drawTable(g2, time2, { extras: true });
      const x = 373 - 2 * slide, y = 314 + 68 * slide - 11 * sin7(slide * PI6);
      drawComic(g2, x, y, 62);
      if (slide > 0.98 && f < 0.91) rays(g2, x + 39, y - 26, 0.6);
      break;
    }
    case "shoes": {
      vignette(g2, 440, 345, 1.48);
      base2(g2, r, "entry");
      if (e2 < 0.51) prop(g2, "shoes", 460, 435, 78);
      closeKid(g2, r, 424 + 26 * e2, 451 - 6 * sin7(e2 * PI6), 237, 1, { carry: "empty", shoes: e2 > 0.5, tilt: 0.13 * sin7(e2 * PI6), mood: e2 > 0.5 ? "smile" : "idle" });
      break;
    }
    case "stop": {
      if (f < 0.52) {
        vignette(g2, r.p.x, r.p.y - 72, 2.25);
        base2(g2, r);
        closeKid(g2, r, r.p.x, r.p.y, 164, 1, { mood: "wow", carry: "empty", shoes: true, speaking: r.speaking("shin"), tilt: -0.08 });
        rays(g2, r.p.x + 56, r.p.y - 118, 0.79);
      } else {
        vignette(g2, 726, 225, 1.73);
        base2(g2, r);
        neighbour(g2, "vendor", 711 + 29 * smooth2((f - 0.5) * 3), 394, 303, time2, { face: -1, react: true });
        if (f < 0.8) rays(g2, 683, 126, 0.78);
      }
      break;
    }
    case "friend": {
      vignette(g2, 481, 271, 1.77);
      base2(g2, r);
      const hello = r.flags.market === "hello";
      neighbour(g2, "girl", 619, 367, 158, time2, { face: -1, react: hello && e2 > 0.34 });
      neighbour(g2, "kazama", 465 + 10 * sin7(f * 7), 376, 179, time2, { face: !hello || e2 < 0.33 ? 1 : -1, react: e2 > 0.28, pumpkin: true });
      closeKid(g2, r, 272, 404, 158, 1, { carry: "full", shoes: true, mood: hello ? "impish" : "idle", speaking: r.speaking("shin") });
      if (e2 > 0.34 && e2 < 0.8) rays(g2, 476, 186);
      break;
    }
    case "first":
    case "handover": {
      vignette(g2, 594, 254, 1.38);
      base2(g2, r);
      const a = id === "first", q = smooth2((f - 0.2) / 0.45);
      neighbour(g2, "vendor", 709, 411, 323, time2, { face: -1, talk: a });
      closeKid(g2, r, 450, 439, 188, 1, { carry: a ? q >= 0.94 ? "full" : "" : q <= 0.08 ? "empty" : "coin", mood: a && q > 0.64 ? "wow" : "idle", shoes: true });
      if (a && q < 0.94 || !a && q > 0.08) {
        const u = a ? 1 - q : q;
        drawBasin(g2, 468 + 146 * u, 368 - 87 * u - 27 * sin7(PI6 * u), 102 - 24 * u, { full: a, slosh: 0.14 * sin7(PI6 * f * 4), t });
      }
      break;
    }
    default: {
      const centers = { queue: [476, 276, 1.05], aunt: [722, 271, 1.32], couple: [188, 218, 2.64], excuse: [464, 331, 1.34] };
      vignette(g2, ...centers[id] || [480, 270, 1]);
      renderStreet(g2, r);
    }
  }
  g2.restore();
}

// episode.js
var { min: min7, max: max7 } = Math;
var limit2 = (a, b, x) => max7(a, min7(x, b));
var length = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 1.45);
var nextTo = (w, x, y, r = 58) => Math.hypot(w.x - x, (w.y - y) * 1.24) < r;
var streetNames = { entry: "玄關", gate: "野原家門前", lane: "住宅街", alley: "後巷", estate: "屋邨", market: "菜檔", cafe: "露天茶座", works: "工程路段", park: "公園", room: "客廳" };
var prompts = { fork: "從哪裏追？", greet: "風間好像不想被認出來⋯⋯", seat: "坐一會才走？", crossing: "木板在震，怎樣走？", race: "哪一條路回家？", finish: "小葵，等一等！" };
var Interior = class extends Room {
  get shot() {
    return ["opening", "free"].includes(this.chapter?.step) ? super.shot : "";
  }
  pose() {
    const options = super.pose(), ch2 = this.chapter;
    if (!ch2) return options;
    if (ch2.step === "free") return options;
    if (ch2.step === "opening") return this.t < 4.73 ? { ...options, carry: "comic" } : options;
    return ch2.carry || ch2.chapter === 8 ? { ...options, ...ch2.pose() } : options;
  }
  get camera() {
    return this.chapter?.step === "opening" ? super.camera : { cx: 480, cy: 270, k: 1 };
  }
  mouth(who) {
    if (!this.chapter || this.chapter.step === "opening") return super.mouth(who);
    return this.chapter.speaking(who);
  }
  emotion() {
    if (this.chapter?.step === "placed") return "happy";
    if (this.chapter?.speaking("mom")) return "call";
    return super.emotion();
  }
};
var trialSave = saveKey + ".trial16";
var Episode = class {
  constructor(assets2, audio2, save2 = null) {
    this.assets = assets2;
    this.audio = audio2;
    this.title = false;
    this.t = 0;
    this.free = false;
    this.room = new Interior(assets2.bg, audio2);
    this.room.chapter = this;
    this.room.layerHook = (g2, roles) => roomLayers(g2, this, roles);
    this.camera = { k: 1 };
    this.water = new Water();
    this.flags = { support: true, paid: false, spills: 0, steps: 0, chat: 0, scenes: [], ...save2?.flags };
    if (!Array.isArray(this.flags.scenes)) this.flags.scenes = [];
    this.room.initCookie?.(save2);
    this.branch = this.flags.ending || "";
    this.storage = true;
    this.elapsed = save2?.time || 0;
    this.albumKey = this.flags.trial ? albumKey + ".trial16" : albumKey;
    this.album = readLocal(this.albumKey) || {};
    if (typeof this.album !== "object" || Array.isArray(this.album)) this.album = {};
    this.pulse = 0;
    this.lastStep = -1;
    this.voice = null;
    this.bubble = "";
    this.recover = 0;
    this.axisHeld = false;
    this.heldChoice = false;
    this.selection = 0;
    this.callFails = 0;
    this.bikeX = 492;
    this.dangerAt = -2;
    this.savedAt = -20;
    this.passing = 0;
    warm(audio2);
    this.enter(save2?.step || "opening", true, !!save2);
  }
  get chapter() {
    return beats[this.step][0];
  }
  get name() {
    return labels[this.chapter - 1];
  }
  get plate() {
    return streetNames[this.place];
  }
  get task() {
    if (this.room.cookieHint) return this.room.cookieHint;
    if (this.step === "comic" && this.flags.cookie?.at !== "mat") return "點媽媽接差事，或點積木玩小車";
    if (this.step === "turn") return this.flags.road === "alley" ? "找出晾着黃衫的露台" : "找出大門旁的紅色信箱";
    return prompts[this.choice] || beats[this.step][2];
  }
  get speech() {
    return this.voice && this.t < this.voice.end ? this.voice : null;
  }
  get text() {
    if (this.step === "opening") return this.room.text;
    if (this.step === "deliver" && this.t < this.bubbleEnd && ["cover", "offer"].includes(this.room.cookie?.beat)) return this.bubble;
    if (this.speech && this.t < this.voice.subEnd) return this.voice.text;
    if (this.t < this.bubbleEnd) return this.bubble;
    if (this.step === "free" && this.room.t < this.room.until) {
      const line8 = { mom: "今日辛苦你喇。食飯前記得洗手呀！", dining: "嘩，原來今晚食麻婆豆腐！", door: "今日行咗咁遠，留喺屋企歎吓先。", books: "嗱，依家可以睇埋嗰頁喇。", garden: "小白，頭先多謝你帶路呀！" };
      if (this.room.reaction === "garden" && !this.flags.waited && this.flags.park !== "path") return "小白，開飯喇！";
      return line8[this.room.reaction] || this.room.text;
    }
    return this.place === "room" ? this.room.text : "";
  }
  get shot() {
    return this.cut || this.step === "opening" && this.room.shot || ends.has(this.step) || this.choice;
  }
  get who() {
    return this.step === "opening" ? this.room.who : null;
  }
  get h() {
    return this.place === "room" ? this.room.h : (this.place === "entry" ? 170 : 123) + (this.p.y - 332) * 0.338;
  }
  get carry() {
    if (this.step === "comic") return this.flags.book ? "" : "comic";
    if (this.step === "pay") return "coin";
    if (["leave", "shoes", "exit", "chase", "sprint", "join", "next"].includes(this.step)) return "empty";
    if (this.flags.paid && !["take", "sitting", "placed", "decide", "free"].includes(this.step) && !ends.has(this.step)) return "full";
    return "";
  }
  get hint() {
    if (this.choice || ends.has(this.step) || this.cut) return "";
    if (this.hintUntil > this.t) return this.tip;
    if (this.room.cookieHint) return this.room.cookieHint;
    if (this.step === "sprint") return this.hornOn ? "喇叭未停，先追近他" : this.window ? "現在叫他！" : "等多一聲喇叭";
    if (this.step === "plank") return this.shaking ? "木板在震，先停一停" : "木板停了，現在過！";
    if (this.step === "lost" && this.flags.steps < 3) return "穩穩走三步，直行可以跑";
    if (this.step === "around" && !this.flags.aunt) return "走近街坊，按「借過」";
    if (this.step === "placed") return this.age < 2.86 ? "豆腐完整送達！" : "";
    if (this.step === "comic" && !this.room.cookieAction && this.still > 5 && this.still % 12 < 5) return "點積木玩小車，或者找媽媽拎藍盆";
    if (this.step === "opening") return this.age > 1.25 ? "推控制桿，或輕點畫面接手" : "";
    return this.age < 4.2 || this.still > 5 || this.pulse > this.t ? this.task : "";
  }
  get focus() {
    if (this.step === "around" && !this.flags.aunt) return { id: "excuse", label: "借過", x: 477, y: 302, fx: 344, fy: 467, rx: 108, ry: 161 };
    const list = targets(this);
    if (this.step === "sitting" && this.flags.chat >= 1) return list[1];
    if (this.step === "cafe" && this.p.x > 675) return list[1];
    if (["comic", "ask", "deliver", "free"].includes(this.step)) {
      if (this.room.cookieAction) return this.room.cookieAction;
      if (this.step !== "free" && this.p.x < 220 && this.p.y > 434 && this.room.cookieTarget) return this.room.cookieTarget;
    }
    if (this.step === "chase" && this.p.x < 227) return list[1];
    if (this.step === "market" && this.p.x > 659) return list[1];
    if (this.step === "lost" && this.p.x > 828) return list[1];
    if (this.step === "passed" && this.p.x < 223) return list[1];
    return list[0];
  }
  get nearest() {
    if (this.choice) return ["", "揀選"];
    if (this.cut || this.step === "opening") return ["", "接手"];
    if (this.step === "placed") return ["", "接手"];
    if (this.step === "sprint" && this.p.x < this.bikeX - 267) return ["", "追近啲"];
    return ["", this.focus?.label || "看看"];
  }
  get hornOn() {
    return this.hornTime >= 0 && this.hornTime < 2.28;
  }
  get window() {
    return this.hornTime >= 2.28 && this.hornTime < 3.48;
  }
  get shaking() {
    return this.age % 4.85 < 2.12;
  }
  get dog() {
    return { x: min7(825, 345 + this.age * 95), y: 343 + 40 * Math.sin(this.age * 3) };
  }
  get pumpkin() {
    const f = limit2(0, 1, (this.age - 0.27) / 2.1);
    return { x: 475 - f * 558, y: 282 + 195 * f + Math.sin(f * 3.14) * 45 - 16 * Math.abs(Math.sin(f * 13)), spin: 11 * f };
  }
  get ball() {
    const f = this.age % 3 / 3;
    return { x: 790 - 768 * f, y: 345 + f * 143, dy: 73 * Math.abs(Math.sin(f * Math.PI * 3)) };
  }
  get difficulty() {
    return this.flags.support && this.flags.spills >= 2;
  }
  save() {
    const step = ends.has(this.step) || ["free", "decide"].includes(this.step) ? "placed" : this.step;
    this.storage = storeLocal(this.flags.trial ? trialSave : saveKey, { v: 2, step, flags: this.flags, time: Math.round(this.elapsed) });
    this.savedAt = this.t;
  }
  message(msg, seconds = 2.7) {
    this.tip = msg;
    this.hintUntil = this.t + seconds;
  }
  line(msg, seconds = 2.4) {
    this.bubble = msg;
    this.bubbleEnd = this.t + seconds;
  }
  cue(id, offset = 0, pan = 0) {
    const z = play(this.audio, id, offset, pan);
    if (z.speaker || z.text) this.voice = { ...z, id, at: this.t - offset, subEnd: this.t - offset + z.subDuration, end: this.t - offset + z.duration };
    return z;
  }
  sound(id) {
    this.audio.fx(id);
  }
  speakAgain() {
    const line8 = this.who, spoken2 = this.speech;
    if (line8) {
      if (!this.audio.voicing?.(this.audio.language + line8[0])) this.audio.say(...line8);
    } else if (spoken2 && !this.audio.voicing?.(this.audio.language + "C_" + spoken2.id)) {
      this.cue(spoken2.id, this.t - spoken2.at);
    }
  }
  speaking(kind) {
    return this.speech?.speaker === kind ? this.audio.mouth || 0.4 + 0.28 * Math.sin(this.t * 19) : 0;
  }
  stopLine() {
    this.audio.stopVoice();
    this.voice = null;
    this.bubbleEnd = 0;
  }
  spawn(x, y) {
    if (this.place === "room") {
      this.room.reset(false);
      if (this.step !== "opening") {
        const q = this.room;
        Object.assign(q, { free: true, t: 22, startedMoving: true, cue: 3, openingPan: 1, reveal: 1, bit: true });
        q.p.x = x;
        q.p.y = y;
        q.tick(1e-3);
      }
      this.p = this.room.p;
      this.a = this.room.a;
    } else {
      const { box: box3, obstacles } = layout(this.step, this.flags);
      this.p = new Walker(x, y, box3, obstacles);
      this.a = new Acting(["gate", "indoor", "turn", "backstreet"].includes(this.step) ? -1 : 1);
    }
    this.holdX = this.p.x;
    this.holdY = this.p.y;
  }
  enter(step, force = false, resumed = false) {
    const old = this.place;
    this.step = step;
    this.age = 0;
    this.still = 0;
    this.hintUntil = 0;
    this.place = layout(step, this.flags).place;
    if (old !== this.place) {
      this.audio.environment?.(this.place);
      if (old === "room") this.audio.stopMusic(0.16);
    }
    this.selected = null;
    this.circle = null;
    this.choice = "";
    this.cut = null;
    this.bubbleEnd = 0;
    this.p?.stop();
    this.axisBlock = this.axisHeld;
    if (old !== this.place || force) {
      this.spawn(...defaultSpawns[step]);
      this.water.reset();
    } else if (step === "comic") {
      Object.assign(this.room, { startedMoving: true, free: true, t: 22, cue: 3, reveal: 1, openingPan: 1 });
    } else if (this.place === "works" || this.place === "park") this.spawn(this.p.x, this.p.y);
    if (old && old !== this.place) this.fadeAt = this.t;
    if (!this.flags.scenes.includes(this.place)) this.flags.scenes.push(this.place);
    this.errandPending = step === "leave" && !resumed;
    if (step === "chase") {
      this.bikeX = 583;
      this.cue("wheel");
    }
    if (step === "sprint") {
      this.bikeX = this.flags.road === "alley" ? 420 : 465;
      this.hornTime = -0.15;
      this.laps = 0;
      this.callFails = 0;
    }
    if (step === "join") {
      this.audio.stopMusic();
      this.cue("queue");
    }
    if (step === "lost") {
      this.water.grace = 1.75;
      this.startDist = this.p.dist;
      this.lostFlag = false;
      if (!resumed) this.flags.steps = this.flags.plays?.vendor ? 3 : 0;
    }
    if (step === "dodge") this.pumpkinHit = false;
    if (step === "cafe") this.flags.chat = 0;
    if (step === "sitting") {
      this.water.reset();
      this.seated = true;
      if (!resumed && !this.wired) this.cue("rest");
    }
    if (step === "around") {
      if (!resumed) this.flags.aunt = this.difficulty;
      this.passing = resumed ? -3 : 0;
    }
    if (step === "park") {
      this.audio.stopMusic();
      this.cue("runners");
    }
    if (!this.wired && (step === "team" || step === "path")) {
      if (step === "team") this.cue("cheer");
      else this.sound("birds");
    }
    if (step === "gate") {
      this.audio.stopMusic();
      this.cue("bird");
    }
    if (step === "deliver") {
      if (!resumed && !this.wired) this.cue("home");
      this.reply = !!resumed;
    }
    if (step === "placed") {
      this.flags.delivered = true;
      this.stopLine();
      this.room.cookie?.reset();
    }
    if (step === "decide") {
      this.offer("finish");
      this.cue("gasp");
    }
    if (step === "hug" || step === "splash") {
      this.stopLine();
      this.branch = step;
      if (step === "splash") {
        if (!this.wired) this.cue("grab");
      } else {
        this.sound("cloth");
        this.line("危險呀，小葵！", 1.8);
      }
    }
    if (step === "free") {
      this.stopLine();
      this.audio.stopMusic();
      this.audio.environment?.("room");
    }
    if (step === "photo") {
      this.flags.ending = this.branch;
      this.album[this.branch] = true;
      this.album.last = this.branch;
      storeLocal(this.albumKey, this.album);
    }
    if (step !== "opening") this.save();
  }
  offer(id) {
    this.choice = id;
    this.selection = 0;
    this.selected = null;
    this.p.stop();
    this.heldChoice = this.axisHeld;
    this.choiceFrom = this.t;
  }
  pick(i) {
    const k = this.choice;
    if (!k || !decisions[k][i]) return;
    const id = decisions[k][i][0];
    this.choice = "";
    this.axisBlock = this.axisHeld;
    this.sound("click");
    switch (k) {
      case "fork":
        this.flags.road = id;
        this.enter("sprint");
        break;
      case "greet":
        this.flags.market = id;
        if (id === "hello") {
          this.cue("kazama");
          this.moment("friend", 3.4, () => this.enter("dodge"));
        } else {
          this.line("唔好意思，借借！");
          this.moment("friend", 1.5, () => this.enter("dodge"));
        }
        break;
      case "seat":
        this.flags.seat = id;
        if (id === "sit") {
          if (this.flags.plays) delete this.flags.plays.cafe;
          this.enter("sitting");
        } else this.enter("rested");
        break;
      case "crossing":
        this.flags.roadwork = id;
        this.enter(id);
        break;
      case "race":
        this.flags.park = id;
        this.enter(id);
        break;
      case "finish":
        this.enter(id);
        break;
    }
  }
  moment(id, duration2, complete) {
    this.selected = null;
    this.p.stop();
    this.cut = { id, duration: duration2, complete, t: 0 };
    this.circle = null;
  }
  finishCut(skip = false) {
    const c = this.cut;
    if (!c) return;
    this.cut = null;
    if (skip) {
      this.stopLine();
      this.axisBlock = this.axisHeld;
    }
    c.complete();
  }
  skip() {
    if (this.cut) {
      if (this.cut.id === "landing" && this.cut.t < 0.86) this.cue("place");
      this.finishCut(true);
      return true;
    }
    if (this.step === "opening") {
      this.stopLine();
      this.audio.stopReaction?.();
      this.audio.stopMusic();
      this.room.startedMoving = true;
      this.enter("comic");
      return true;
    }
    if (this.step === "placed") {
      this.stopLine();
      this.enter("decide");
      return true;
    }
    if (this.step === "splash" || this.step === "hug") {
      this.stopLine();
      this.audio.stopReaction?.();
      this.audio.stopMusic(0.08);
      this.enter("photo");
      return true;
    }
    return false;
  }
  tape(branch) {
    if (!this.album[branch]) return;
    this.audio.reset();
    this.enter(branch, true);
  }
  get ended() {
    return this.step === "photo";
  }
  noteAim() {
    const pt = this.focus;
    if (pt) this.circle = { x: pt.fx, y: pt.fy, at: this.t };
    this.pulse = this.t + 4;
  }
  answer() {
    if (this.ended) return;
    if (this.choice) {
      this.pick(this.selection);
      return;
    }
    if (this.skip()) return;
    this.go(this.focus);
  }
  go(mark2) {
    if (!mark2 || this.recover > 0) return;
    if (mark2.id === "album" || mark2.id === "biteCookie") {
      this.act(mark2.id);
      return;
    }
    if (this.step === "sitting" && this.seated && ["listen", "lift", "works"].includes(mark2.id)) {
      this.act(mark2.id);
      return;
    }
    if (mark2.id === "call" && this.p.x >= this.bikeX - 267) {
      this.act("call");
      return;
    }
    if (mark2.id === "call") mark2 = { ...mark2, fx: min7(856, this.bikeX + 160), fy: 399, id: "closer" };
    if (mark2.id === "over" && this.step === "plank" && this.shaking && this.p.x <= 238) {
      this.message("等木板停一停，然後再按一次", 1);
      this.sound("wooden");
      return;
    }
    if (mark2.id === "over" && this.step === "around" && !this.flags.aunt) return this.go(this.focus);
    this.selected = mark2;
    this.room.selected = null;
    if (nextTo(this.p, mark2.fx, mark2.fy, mark2.id === "door" ? 11 : 39)) {
      this.p.stop();
      this.selected = null;
      this.act(mark2.id);
      return;
    }
    if (!this.p.target(mark2.fx, mark2.fy)) {
      this.selected = null;
      return;
    }
    this.axisBlock = this.axisHeld;
    this.circle = { x: this.p.goal?.x ?? mark2.fx, y: this.p.goal?.y ?? mark2.fy, at: this.t };
  }
  tap(x, y) {
    if (this.choice === "finish") {
      if (x >= 298 && x < 480 && y > 336 && y < 465) this.pick(0);
      else if (x >= 480 && x < 700 && y > 348 && y < 535) this.pick(1);
      return;
    }
    if (this.ended || this.choice || this.recover > 0) return;
    if (this.step === "free" && this.room.shot) {
      this.room.tap(x, y);
      return;
    }
    if (this.skip()) return;
    const focus2 = this.focus;
    for (const m of [focus2, ...targets(this)]) {
      if (m && Math.abs(x - m.x) <= m.rx && Math.abs(y - m.y) <= m.ry) {
        this.go(m);
        return;
      }
    }
    if (this.step === "sitting" && this.seated && y > 286) {
      this.enter("rested");
      this.sound("tea");
      this.line("爭啲唔記得個盆呀！");
    }
    if (nextTo(this.p, x, y + this.h * 0.47, this.h * 0.37)) {
      this.answer();
      return;
    }
    this.selected = null;
    if (this.place === "room") {
      if (["comic", "ask", "free"].includes(this.step)) {
        this.room.tap(x, y);
        return;
      }
      if (y < 315) {
        this.line("兩隻手都忙緊，遲啲先啦！");
        return;
      }
    }
    if (y < 295 && this.inspect(x, y)) return;
    this.p.target(x, y);
    if (this.p.goal) this.circle = { ...this.p.goal, at: this.t };
  }
  inspect(x, y) {
    const bits = {
      entry: ["爸爸對鞋⋯⋯都係行遠啲先。", "出面咁好天，小白去咗邊呢？"],
      gate: ["小白，今次我自己去！", "爸爸架車今日又唔喺度。"],
      lane: ["繡球花，唔知可唔可以食㗎呢？", "唔好認錯隔籬屋呀！"],
      alley: ["有風⋯⋯條衫差啲冚住我！", "抄近路真係快好多。"],
      estate: ["借個位唞吓先。", "咦？呢個郵筒頭先見過！"],
      market: ["媽媽話唔好買青椒。其實係我話嘅。", "南瓜好似風間個頭。"],
      cafe: ["我都想飲凍檸茶⋯⋯", "可唔可以用豆腐找數呀？"],
      works: ["啲喉管好似恐龍條尾巴。", "地面震，連豆腐都跳舞。"],
      park: ["盪完鞦韆，豆腐會唔會暈浪？", "紅色屋頂！認得返喇！"]
    };
    if (!bits[this.place]) return false;
    this.sound("click");
    this.line(bits[this.place][x < 475 ? 0 : 1]);
    this.lookAt = x;
    this.lookEnd = this.t + 1.9;
    return true;
  }
  act(id) {
    const done = (step) => () => this.enter(step), fx2 = (a) => this.sound(a);
    switch (id) {
      case "snack":
        this.room.touchCookie();
        break;
      case "biteCookie":
        this.room.touchCookie(true);
        break;
      case "album":
        this.branch = this.flags.ending || this.album.last || "hug";
        this.enter("photo");
        break;
      case "baby":
        this.giggleUntil = this.t + 2;
        fx2("chuckle");
        this.line("小葵，今次唔好伸手喇！");
        break;
      case "wait":
        this.flags.road = "main";
        this.flags.waited = true;
        this.enter("join", true);
        this.line("小白，原來你認得佢停車嘅地方！");
        break;
      case "short":
        this.flags.express = true;
        this.enter("works");
        this.line("沿住紅郵筒轉彎，行少一截！");
        break;
      case "shortcut":
        this.flags.shortcut = true;
        this.enter("gate");
        this.line("唔該晒！見到屋企喇。");
        break;
      case "book":
        this.flags.book = true;
        fx2("paper");
        this.moment("book", 0.85, done("ask"));
        break;
      case "mother":
        this.room.endCookie("mother");
        this.flags.book = true;
        this.stopLine();
        this.cue("errand");
        this.moment("coin", 4.55, done("leave"));
        break;
      case "door":
        if (this.assets.waitForScene?.("shoes", this.flags) === false) {
          this.message("街景載入中，稍後再試。可以先在客廳走走。");
          return;
        }
        this.cue("door");
        this.enter("shoes");
        this.cue("careful");
        break;
      case "shoes":
        fx2("double");
        this.moment("shoes", 1.14, done("exit"));
        break;
      case "exit":
        if (this.assets.waitForScene?.("chase", this.flags) === false) {
          this.message("街景載入中，請稍後再試");
          return;
        }
        this.stopLine();
        this.cue("okay");
        this.enter("chase");
        break;
      case "fork":
        this.offer("fork");
        break;
      case "closer":
        this.message(this.hornOn ? "喇叭聲太大了！" : "把握機會叫住佢", 1);
        break;
      case "call":
        if (!this.window && this.callFails < 2 && this.laps < 3) {
          this.callFails++;
          this.cue("wrong");
          this.message("畀喇叭聲蓋住咗，再試一次", 1.4);
          this.line("咦，佢聽唔到？", 1.4);
          this.dangerAt = this.t;
          if (!this.hornOn) this.hornTime = -0.65;
        } else {
          this.flags.quick = !this.callFails && this.laps <= 1;
          this.cue("call");
          this.moment("stop", 2.33, done("join"));
        }
        break;
      case "line":
        this.cue("line");
        this.moment("queue", 3.75, done("next"));
        break;
      case "give":
        this.cue("clink");
        this.moment("handover", 1.24, done("pay"));
        break;
      case "pay":
        if (!this.flags.paid) {
          this.flags.paid = true;
          this.cue("coin");
        }
        this.enter("take");
        this.audio.phrase?.("paid");
        this.message("已付一百日圓");
        break;
      case "take":
        this.stopLine();
        this.cue("take");
        this.moment("first", 3.3, done("lost"));
        break;
      case "ask":
        if (this.flags.steps < 3) {
          this.message("先試行幾步，讓水面穩下來");
          return;
        }
        this.stopLine();
        this.line(this.flags.road === "alley" ? "行返去晾住黃衫嗰度，再向左轉。" : "搵返紅色信箱，向左轉就到菜檔。", 2.4);
        this.moment("aunt", 2.48, done("way"));
        break;
      case "market":
        this.enter("turn");
        break;
      case "remember":
        fx2("click");
        this.enter("backstreet");
        this.line("係呢度喇！我頭先都冇蕩失路。");
        break;
      case "corner":
        this.enter("market");
        break;
      case "greet":
        this.offer("greet");
        break;
      case "safe":
        if (this.age < 1.96) {
          this.message("小心南瓜！", 1);
          return;
        }
        this.enter("through");
        break;
      case "cafe":
        this.enter("cafe");
        break;
      case "seat":
        this.offer("seat");
        break;
      case "listen":
        if (!(this.flags.chat % 2)) {
          this.audio.stopMusic();
          this.cue("couple");
          this.moment("couple", 3.62, () => {
            this.line("咁豆腐加蛋黃醬又得唔得呢？", 2.1);
            this.flags.chat++;
            this.save();
          });
        } else {
          this.line("兩位繼續吖，我當睇唔到。");
          fx2("chuckle");
          this.flags.chat++;
          this.save();
        }
        break;
      case "lift":
        fx2("tea");
        this.enter("rested");
        break;
      case "works":
        if (this.step === "sitting") {
          this.enter("rested");
          this.line("爭啲唔記得個盆呀！");
          this.go(this.focus);
          return;
        }
        this.enter("works");
        break;
      case "crossing":
        this.offer("crossing");
        break;
      case "excuse":
        this.flags.aunt = true;
        this.passing = this.age;
        this.line("唔該，借借！豆腐要趕住返屋企。");
        this.moment("excuse", 1.33, () => {
          this.message("可以沿下方繞過去喇！");
          this.save();
        });
        break;
      case "over":
        this.enter("passed");
        break;
      case "park":
        this.enter("park");
        break;
      case "race":
        this.offer("race");
        break;
      case "gate":
        this.enter("gate");
        break;
      case "indoor":
        this.cue("door");
        this.enter("indoor");
        break;
      case "indoors":
        fx2("double");
        this.enter("deliver");
        break;
      case "deliver":
        this.room.endCookie("deliver");
        this.stopLine();
        this.cue("breath");
        this.moment("landing", 1.62, done("placed"));
        break;
    }
  }
  restore() {
    this.stopLine();
    this.recover = 0.95;
    this.water.reset();
    this.water.grace = 1.4;
    this.flags.spills++;
    this.cue("spill");
    this.p.stop();
    this.selected = null;
    this.circle = null;
    const sx = this.step === "plank" ? [205, 360] : [this.holdX, this.holdY];
    this.spawn(...sx);
    this.axisBlock = this.axisHeld;
    if (this.difficulty && this.step === "around") {
      this.flags.aunt = true;
      this.passing = this.age - 2;
    }
    this.message(this.difficulty ? "轉彎時水面會較穩" : "抖一抖，豆腐還在！", 2);
  }
  outside(dt, x, y) {
    const p2 = this.p, step = this.step, f = this.flags;
    if (step === "around" && !f.aunt && p2.x > 340 && (x > 0 || p2.goal?.x > 350)) {
      x = 0;
      p2.stop();
      this.selected = null;
      this.message("按「借過」，請街坊讓路", 0.8);
    }
    const auto = p2.goal && p2.path.length > 1 && length(p2, p2.path[0]) < 62;
    const travel2 = p2.tick(dt, x, y, auto ? 152 : step === "plank" ? 269 : 357);
    if (Math.hypot(x, y) > 0.12) this.circle = null;
    const face2 = ["gate", "indoor", "turn", "backstreet"].includes(step) || step === "lost" && this.lostFlag ? -1 : 1;
    if (this.a.update(dt, p2, travel2, this.h, this.still > 0.45 ? face2 : 0) && this.t - this.lastStep > 0.088) {
      this.lastStep = this.t;
      this.sound(step === "plank" ? "wooden" : p2.speed > 255 && this.place !== "entry" ? "running" : "step");
    }
    if (this.carry === "full") {
      if (step === "lost" && f.steps < 3) this.water.grace = 0.28;
      if (step === "lost") f.steps = max7(f.steps || 0, min7(3, Math.floor((p2.dist - this.startDist) / 43)));
      const hazard = step === "plank" && p2.x > 245 && p2.x < 711 && this.shaking;
      const shock = hazard ? (195 + 11 * Math.sin(this.age * 44)) * Math.cos(this.age * 12) : 0;
      const risk = this.water.tick(dt, p2, this.difficulty, shock);
      if (risk === "spill") {
        this.restore();
        return;
      }
      if (risk === "drip") {
        this.cue("drip");
        this.message("放鬆控制桿，讓水面回穩", 1.15);
      }
      if (!hazard && this.water.danger < 0.44 && !p2.moving) {
        this.holdX = p2.x;
        this.holdY = p2.y;
      }
      if (step === "plank" && hazard && p2.speed > 170 && !this.difficulty) {
        if (this.t - this.dangerAt > 0.55) {
          this.cue("truck");
          this.dangerAt = this.t;
        }
        if (this.water.risk > 0.98) {
          this.restore();
          return;
        }
      }
    }
    if (step === "chase") {
      this.bikeX = min7(1180, 583 + this.age * 169);
      if (this.age >= 0.4 && this.age - dt < 0.4) this.cue("horn", 0, 0.48);
    }
    if (step === "sprint") {
      this.hornTime += dt;
      if (this.hornTime >= 4.6) this.hornTime = 0;
      if (this.hornTime >= 0 && this.hornTime < dt) {
        if (this.laps < 4) this.cue("horn", 0, limit2(-0.56, 0.56, (this.bikeX - p2.x) / 510));
        this.laps++;
      }
      const v = f.road === "alley" ? 59 : 97;
      this.bikeX = min7(813, this.bikeX + dt * v);
      if (this.laps >= 3 || this.callFails >= 2) {
        if (this.laps < 4) this.message("小販在前面等你，現在叫他", 1.1);
      }
      if (this.laps >= 4) this.hornTime = 2.54;
    }
    if (step === "lost" && f.steps === 3 && !this.lostFlag) {
      this.lostFlag = true;
      this.cue("lost");
      this.message("問街坊，或點右邊的紅郵筒抄近路");
    }
    if (step === "dodge") {
      const o = this.pumpkin;
      if (!this.pumpkinHit && this.age > 0.58 && this.age < 2.45 && nextTo(p2, o.x, o.y, 65)) {
        this.pumpkinHit = f.mishap = true;
        this.cue("oops");
        this.water.impulse(13, 3);
        this.dangerAt = this.t;
        this.message("接穩！放慢一點", 1.4);
      }
      if (this.age > 2.56 && p2.x > 620) {
        this.enter("through");
        return;
      }
    }
    if (step === "team" && nextTo(p2, this.ball.x, this.ball.y, 45) && this.ball.dy < 46 && this.t - this.dangerAt > 1.36) {
      this.water.impulse(13, -2);
      this.sound("bounce");
      this.dangerAt = this.t;
      f.bumped = true;
      this.message("睇住個波呀！", 1.3);
    }
    if (step === "path" && this.age >= 0.77 && this.age - dt < 0.77) this.line("小白！等埋我！");
    if (step === "plank" && this.shaking && p2.x > 724 && !f.nearMiss) {
      f.nearMiss = true;
      this.line("差啲變咗豆腐花。");
    }
    if (step === "sitting" && p2.x > 620) {
      this.enter("rested");
      this.line("唔好漏低個盆呀！");
      return;
    }
    if (step === "sitting" && this.age > 3.5 && this.age - dt <= 3.5 && !f.chat) this.line("兩位，介唔介意我搭枱呀？");
    if (step === "next" && this.age >= 4.7 && this.age - dt < 4.7) this.cue("found");
    if (step === "around" && f.aunt && p2.x > 745) {
      this.enter("passed");
      return;
    }
    if (step === "plank" && p2.x > 749) {
      this.enter("passed");
      return;
    }
    if (p2.x > 864 && x > 0.15 && !this.selected && step === "market") {
      this.act("cafe");
      return;
    }
    if (p2.x > 864 && x > 0.15 && !this.selected && step === "lost" && f.steps >= 3) {
      this.act("short");
      return;
    }
    if (p2.x < 96 && x < -0.15 && !this.selected && step === "backstreet") {
      this.act("corner");
      return;
    }
    if (p2.x > 864 && x > 0.15 && !this.selected && ["chase", "way", "through", "rested", "passed", "path", "team", "cafe"].includes(step)) {
      this.act(step === "cafe" ? "works" : this.focus.id);
      return;
    }
  }
  tick(dt, x = 0, y = 0) {
    this.t += dt;
    this.age += dt;
    if (!this.ended && this.step !== "free") this.elapsed += dt;
    const key2 = Math.hypot(x, y) > 0.12, hit2 = key2 && !this.axisHeld;
    this.axisHeld = key2;
    if (!key2) this.axisBlock = false;
    if (this.axisBlock) {
      x = 0;
      y = 0;
    }
    if (this.ended) return;
    if (this.choice || this.cut || this.step === "placed") this.a.update(dt, this.p, 0, this.h, 1);
    if (this.choice) {
      if (!key2) this.heldChoice = false;
      else if (!this.heldChoice && Math.abs(x) > 0.35) {
        const index2 = x < 0 ? 0 : 1;
        if (index2 !== this.selection) {
          this.selection = index2;
          this.choiceFrom = this.t;
          this.sound("click");
        }
      }
      return;
    }
    if (this.cut) {
      if (hit2) {
        this.skip();
        return;
      }
      this.cut.t += dt;
      if (this.cut.id === "landing" && this.cut.t >= 0.86 && this.cut.t - dt < 0.86) this.cue("place");
      if (this.cut.t >= this.cut.duration) this.finishCut();
      return;
    }
    if (this.step === "splash" || this.step === "hug") {
      if (hit2) {
        this.skip();
        return;
      }
      if (this.step === "hug" && this.age >= 2.41 && this.age - dt < 2.41) {
        this.sound("laugh");
        const packet = this.flags.cookie;
        this.line(packet?.at === "hidden" ? packet.covered ? "好彩頭先用腳遮咗包餅乾！" : "糟糕！邊隻手遮住包餅乾呀？" : "媽媽，我依家真係騰唔出手喇！", 2.75);
      }
      if (this.step === "hug" && this.age >= 3.18 && this.age - dt < 3.18 && this.flags.cookie?.at === "hidden" && !this.flags.cookie.covered) this.sound("paper");
      if (this.step === "hug" && this.age >= 4.45 && this.age - dt < 4.45) this.audio.phrase?.("curtain");
      if (this.age >= 7.16) this.enter("photo");
      return;
    }
    if (this.step === "placed") {
      if (!hit2 && this.age >= 0.67 && this.age - dt < 0.67) this.cue("proud");
      if (hit2 || this.age >= 4.88) {
        this.stopLine();
        this.enter("decide");
      }
      return;
    }
    if (this.recover > 0) {
      this.recover -= dt;
      return;
    }
    if (this.step === "opening") {
      if (hit2) {
        this.skip();
        this.axisBlock = false;
      } else {
        this.room.tick(dt);
        if (this.age >= 16.98) this.enter("comic", true);
        return;
      }
    }
    if (Math.hypot(x, y) > 0.12) {
      this.selected = null;
      this.circle = null;
      if (this.step === "sitting" && this.seated) {
        this.enter("rested");
        this.axisBlock = false;
        this.sound("tea");
        this.line("爭啲唔記得個盆呀！");
      }
    }
    this.still = this.p.moving ? 0 : this.still + dt;
    if (this.place === "room") {
      this.room.tick(dt, x, y);
      if (this.errandPending && this.p.moving) {
        this.errandPending = false;
        this.audio.phrase?.("errand");
      }
      if (this.step === "deliver" && this.age > 2.34 && !this.reply) {
        this.reply = true;
        this.cue("reply");
      }
      if (this.step === "leave" && this.room.zone === "door" && !this.selected && y < -0.2) {
        if (this.t >= (this.retryDoorAt || 0)) {
          this.retryDoorAt = this.t + 0.65;
          this.act("door");
        }
        return;
      }
      if (this.step === "deliver") this.water.tick(dt, this.p, true);
    } else this.outside(dt, x, y);
    if (this.selected && !this.p.goal) {
      const m = this.selected;
      this.selected = null;
      this.circle = null;
      if (nextTo(this.p, m.fx, m.fy, 44)) this.act(m.id);
    }
  }
  pose() {
    const t = this.t, calm = this.water.danger < 0.51;
    const cut = this.cut?.id;
    let mood2 = this.dangerAt + 1 > t || this.recover > 0 || !calm ? "wow" : t % 5.8 > 3.28 && t % 5.8 < 4.45 ? "impish" : "idle";
    if (this.step === "sitting" || cut === "friend" || this.step === "placed") mood2 = "impish";
    if (this.step === "decide" || cut === "stop" || cut === "aunt") mood2 = "wow";
    if (this.step === "decide" && this.selection === 1) mood2 = "smile";
    const carry = this.carry;
    return {
      carry,
      mood: mood2,
      look: this.step === "decide" ? this.selection ? 1 : 0.34 : this.lookEnd > t ? Math.sign(this.lookAt - this.p.x) : this.step === "sprint" ? 1 : 0,
      speaking: this.speaking("shin"),
      gesture: this.step === "placed" ? "boast" : this.step === "decide" ? this.selection ? "spread" : "point" : "",
      shoes: this.place !== "room" && this.step !== "shoes",
      tilt: !calm ? -0.14 : this.step === "lost" ? 0.09 : 0,
      slosh: this.water.level,
      curd: this.water.curd,
      danger: max7(this.water.danger, this.water.splash > 0 ? 0.91 : 0)
    };
  }
  render(g2) {
    g2.save();
    g2.lineJoin = "round";
    g2.lineCap = "round";
    if (ends.has(this.step)) finale(g2, this.assets, this.branch || this.step, min7(this.age, 7.1) * (this.step === "photo" ? 0 : 1) + (this.step === "photo" ? 7.1 : 0), this.flags.cookie);
    else if (this.cut) renderMoment(g2, this);
    else if (this.step === "placed" || this.step === "decide") renderDelivery(g2, this);
    else {
      if (this.place === "room") this.room.render(g2);
      else renderStreet(g2, this);
      if (!this.choice && !["placed", "decide", "opening", "free"].includes(this.step)) markTarget(g2, this);
      if (this.fadeAt != null && this.t - this.fadeAt < 0.19) {
        g2.fillStyle = "rgba(38,29,29," + 0.48 * (1 - (this.t - this.fadeAt) / 0.19) + ")";
        g2.fillRect(0, 0, 960, 540);
      }
    }
    g2.restore();
  }
};

// shotsC.js
var shots = {
  horn: { ja: "./filmC/horn-ja.mp4", zh: "./filmC/horn-zh.mp4", duration: 111 / 30, from: 150 / 30, sub: [] },
  errand: { ja: "./filmC/errand-ja.mp4", zh: "./filmC/errand-zh.mp4", duration: 134 / 30, from: 705 / 30, sub: [[0.13, 2.24, "先畀錢豆腐佬，"], [2.24, 4.45, "叫佢將豆腐放喺個盆度。"]] },
  chase: { ja: "./filmC/chase-ja.mp4", zh: "./filmC/chase-zh.mp4", duration: 126 / 30, from: 1506 / 30, sub: [[0.08, 1.86, "我嬲喇！"], [1.86, 3.8, "噴射引擎，點火！"]] },
  stop: { ja: "./filmC/stop-ja.mp4", zh: "./filmC/stop-zh.mp4", duration: 127 / 30, from: 2091 / 30, sub: [[0.25, 2.55, "豆腐佬呀！"], [3.02, 4.2, "咦？"]] },
  queue: { ja: "./filmC/queue-ja.mp4", zh: "./filmC/queue-zh.mp4", duration: 163 / 30, from: 3690 / 30, sub: [[3.46, 5.42, "喺呢度排隊呀？"]] },
  take: { ja: "./filmC/take-ja.mp4", zh: "./filmC/take-zh.mp4", duration: 115 / 30, from: 4205 / 30, sub: [[0.2, 3.72, "嚟，小心啲，唔好整爛呀。"]] },
  lost: { ja: "./filmC/lost-ja.mp4", zh: "./filmC/lost-zh.mp4", duration: 85 / 30, from: 4418 / 30, sub: [[0.02, 2.82, "咦，呢度係邊度嚟㗎？"]] },
  kazama: { ja: "./filmC/kazama-ja.mp4", zh: "./filmC/kazama-zh.mp4", duration: 116 / 30, from: 5399 / 30, sub: [[0.35, 3.8, "咦，呢個咪我老友風間？"]] },
  pumpkin: { ja: "./filmC/pumpkin-ja.mp4", zh: "./filmC/pumpkin-zh.mp4", duration: 141 / 30, from: 7038 / 30, sub: [] },
  cafe: { ja: "./filmC/cafe-ja.mp4", zh: "./filmC/cafe-zh.mp4", duration: 110 / 30, from: 8274 / 30, sub: [[0.12, 2.13, "燒雞串加蛋黃醬？"], [2.13, 3.58, "幾好喎。"]] },
  works: { ja: "./filmC/works-ja.mp4", zh: "./filmC/works-zh.mp4", duration: 89 / 30, from: 9824 / 30, sub: [] },
  park: { ja: "./filmC/park-ja.mp4", zh: "./filmC/park-zh.mp4", duration: 161 / 30, from: 10653 / 30, sub: [] },
  home: { ja: "./filmC/home-ja.mp4", zh: "./filmC/home-zh.mp4", duration: 87 / 30, from: 11430 / 30, sub: [[0.39, 2.84, "媽媽，買返嚟喇！"]] },
  proud: { ja: "./filmC/proud-ja.mp4", zh: "./filmC/proud-zh.mp4", duration: 113 / 30, from: 11749 / 30, sub: [[0.1, 3.61, "媽媽，我保護到舊豆腐喇！"]] },
  grab: { ja: "./filmC/grab-ja.mp4", zh: "./filmC/grab-zh.mp4", duration: 271 / 30, from: 12107 / 30, sub: [[0.45, 1.77, "豆腐有危險呀！"], [1.77, 3.53, "小葵，唔得呀！"]] }
};

// toys12.js
var { sin: sin8, cos: cos8, PI: PI7, abs: abs6, hypot: hypot6, atan2, min: min8, max: max8 } = Math;
var clamp13 = (x, a = 0, b = 1) => max8(a, min8(b, x));
var gap3 = (a, b) => hypot6(a.x - b.x, (a.y - b.y) / 0.55);
var ink15 = shinPaint.ink;
var paths8 = /* @__PURE__ */ new Map();
function cel2(g2, d, fill, w = 1.65, pen2 = ink15) {
  let p2 = paths8.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    paths8.set(d, p2);
  }
  if (fill) {
    g2.fillStyle = fill;
    g2.fill(p2);
  }
  if (w) {
    g2.strokeStyle = pen2;
    g2.lineWidth = w;
    g2.stroke(p2);
  }
}
function oval12(g2, x, y, a, b, c, w = 0, angle = 0, pen2 = ink15) {
  g2.beginPath();
  g2.ellipse(x, y, a, b, angle, 0, PI7 * 2);
  if (c) {
    g2.fillStyle = c;
    g2.fill();
  }
  if (w) {
    g2.strokeStyle = pen2;
    g2.lineWidth = w;
    g2.stroke();
  }
}
function position2(g2, x, y, k = 1, a = 0) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(a);
  g2.scale(k, k);
}
function shade3(g2, x, y, a, b) {
  oval12(g2, x, y, a, b, "#214d433e");
}
function child2(g2, x, y, t, look, beat, mood2, talking) {
  position2(g2, x, y, 0.85);
  shade3(g2, -10, 1, 128, 18);
  for (const side of [-1, 1]) {
    const swing = 0.31 + 0.48 * cos8(t * 5 + side * 1.65);
    position2(g2, -116 + side * 22, -57 + side * 7, 1, -0.7 + swing * 0.48);
    cel2(g2, "M-10 4L-8 -33L4 -36L10 -2Z", shinPaint.skin);
    cel2(g2, "M-9 -28L-12 -54Q-26 -64 -14 -65L4 -60L6 -28Z", shinPaint.sock);
    g2.restore();
  }
  cel2(g2, "M-144 -27L-157 -55L-125 -60L-124 -48L-112 -72L-77 -78L-65 -45L-36 -15Z", shinPaint.shorts, 2);
  cel2(g2, "M-88 -57Q-52 -65 -23 -54L54 -52L73 -8L-20 0Q-80 8 -114 -25L-105 -58Z", shinPaint.red, 2);
  cel2(g2, "M-98 -25L-112 -16L-78 1L-50 -6L-64 -38Z", shinPaint.red, 1.9);
  cel2(g2, "M79 -30L114 -15L100 7L64 3Z", shinPaint.red, 1.9);
  cel2(g2, "M-88 -14L-49 -4L18 -12L40 -3Q29 5 18 5L-54 11Q-94 7 -88 -14Z", shinPaint.skin, 1.85);
  cel2(g2, "M101 -9Q109 1 89 7L43 16L19 11L33 -1L74 -7L86 -16Z", shinPaint.skin, 1.85);
  cel2(g2, "M31 11Q19 18 7 9Q-1 9 2 3L14 -3L31 -4Q43 0 40 8Z", shinPaint.skin, 1.55);
  cel2(g2, "M9 7L12 5M17 10L19 6M27 10L28 6", null, 1.1, shinPaint.detail);
  const face2 = look < -0.28 ? -1 : 1;
  g2.save();
  g2.translate(12 + look * 8, -5 - beat * 6 + 1.4 * sin8(t * 3));
  g2.rotate(0.046 * look);
  g2.scale(face2 * 0.54, 0.54);
  g2.translate(-169, -231);
  heads(g2, abs6(look) < 0.28 ? 1 : 2, mood2, (t + 0.4) % 3.27 < 0.118, talking ? 0.54 + 0.38 * sin8(t * 21) : 0, face2 * look);
  g2.restore();
  g2.restore();
}
var wash = ["#ffe56c", "#4596d9", "#f05b47", "#53b492", "#5e8cd3", "#f2b146"];
var tone = ["#c99238", "#326096", "#b43844", "#36735e", "#31528b", "#c27c36"];
var top = ["#ffefb1", "#81caf0", "#ff9a6f", "#83d6bb", "#8ec1e6", "#ffda76"];
function block(g2, x, y, i, a = 0, k = 1) {
  position2(g2, x, y, k, a);
  const c = i % 6;
  cel2(g2, "M-22 -29L-10 -39L23 -37L14 -26Z", top[c]);
  cel2(g2, "M14 -26L23 -37L23 -9L14 1Z", tone[c]);
  cel2(g2, "M-22 -29L14 -26V1L-22 -1Z", wash[c]);
  cel2(g2, "M-19 -26L11 -23", null, 1.45, top[c]);
  g2.restore();
}
var arch = [
  [467, 305, 0],
  [501, 305, 1],
  [467, 380, 2],
  [501, 380, 3],
  [467, 278, 4],
  [501, 278, 5]
];
function portal(g2, x, y, layer, finished) {
  position2(g2, x, y);
  if (layer === "floor") {
    cel2(g2, "M-48 -39L44 -39L53 46L-50 46Z", "#25544035", 0);
    cel2(g2, "M-49 -21H41M-47 22H39", null, 2, "#c3d78e");
    for (let j = -2; j <= 2; j++) oval12(g2, 16 * j, 0, 4, 1.4, "#ecf2bd");
  } else if (layer === "back") {
    block(g2, -15, -34, 0);
    block(g2, 18, -34, 1);
    block(g2, -15, -61, 4);
    block(g2, 18, -61, 5);
  } else {
    block(g2, -15, 43, 2);
    block(g2, 18, 43, 3);
    block(g2, -15, 16, 1);
    block(g2, 18, 16, 0);
    cel2(g2, "M-45 -78L43 -77L49 -7L-41 -8Z", "#70c1ad", 1.8);
    cel2(g2, "M-45 -78L-41 -8L-41 0L-45 -69Z", "#3e7766");
    cel2(g2, "M-41 -8L49 -7L48 0L-41 0Z", "#27786b");
    cel2(g2, "M-43 -78L4 -106L46 -77L48 -7L4 -37L-40 -8Z", "#c73945", 2);
    cel2(g2, "M-43 -78L4 -106L4 -37L-40 -8Z", "#ff7452", 1.6);
    cel2(g2, "M-40 -8L4 -37L48 -7Z", "#ed5342", 1.8);
    cel2(g2, "M-31 -10L4 -32L38 -9", null, 1.8, "#ffab78");
    if (finished) {
      oval12(g2, 3, -15, 8, 7, "#fff5c8", 1.15);
      cel2(g2, "M0 -16L3 -13L7 -18", null, 1.8, "#34765e");
    }
  }
  g2.restore();
}
function drawFlag(g2, x, y, k, t) {
  position2(g2, x, y, k);
  shade3(g2, 0, 1, 12, 4);
  cel2(g2, "M-9 1L-6 -8L6 -8L9 1Z", "#da6042");
  cel2(g2, "M0 -6V-58", null, 4);
  cel2(g2, "M0 -6V-58", null, 1.7, "#fff6c7");
  oval12(g2, 0, -59, 3, 3, "#ffbb55", 1.3);
  g2.save();
  g2.translate(0, -54);
  g2.transform(1, 0.068 * sin8(9 * t + x), 0, 1, 0, 0);
  cel2(g2, "M1 0H33V20H1Z", "#fff3d7", 1.5);
  g2.fillStyle = "#332e45";
  for (let i = 0; i < 4; i++) g2.fillRect(i * 8 + 1, i % 2 * 10, 8, 10);
  g2.restore();
  g2.restore();
}
function prize(g2, k, x, y, t, z = 1) {
  position2(g2, x, y, z, 0.035 * sin8(t * 4));
  if (k === "duck") {
    cel2(g2, "M-9 -26C-20 -40 -3 -52 10 -41Q20 -36 12 -24C25 -11 15 2 0 0C-18 -1 -26 -10 -27 -24Q-16 -19 -9 -26Z", "#ffe262", 2);
    cel2(g2, "M9 -35Q28 -36 26 -29Q20 -24 10 -28Z", "#fb8c3b");
    cel2(g2, "M-17 -18Q0 -23 3 -13Q-4 -5 -14 -10Z", "#f2b449", 1.4);
    oval12(g2, 3, -35, 2.7, 3, "#302426");
  } else {
    for (const f of [-1, 1]) {
      oval12(g2, 14 * f, -44, 8.6, 8.6, "#bb7447", 1.65);
      oval12(g2, 14 * f, -44, 4.5, 4.5, "#fbd49e");
    }
    oval12(g2, 0, -16, 14, 15, "#d99864", 1.75);
    for (const f of [-1, 1]) {
      oval12(g2, 12 * f, -8, 9, 8, "#c88753", 1.65);
      oval12(g2, 16 * f, -19, 6, 7, "#d99864", 1.65);
    }
    cel2(g2, "M-12 -28L13 -26L12 -20L2 -21L-7 -14L-9 -23Z", "#e44749");
    oval12(g2, 0, -34, 19, 15, "#d99864", 1.7);
    oval12(g2, 0, -30, 7.5, 5.5, "#fee4bf");
    oval12(g2, 0, -32, 3, 2, ink15);
    oval12(g2, -8, -37, 2.1, 2.5, ink15);
    oval12(g2, 8, -37, 2.1, 2.5, ink15);
  }
  g2.restore();
}
function motor(g2, x, y, k, a, travel2, blue2 = false, load = "") {
  const u = cos8(a), v = sin8(a), near = u < 0 ? -1 : 1, end = v < 0 ? -1 : 1;
  position2(g2, x, y, k);
  oval12(g2, -1, 0, 27 + 15 * abs6(u), 17 + 2 * abs6(u), "#1a472c58", 0, atan2(v * 0.51, u));
  const paint4 = blue2 ? "#539ad7" : "#f3c043", lit = blue2 ? "#8bc9e7" : "#ffdf66", dark3 = blue2 ? "#366294" : "#d59123";
  const q = (xx, yy, z) => [u * xx - v * yy, (v * xx + u * yy) * 0.51 - z * 0.91];
  function poly2(c, pts, w = 1.85) {
    g2.beginPath();
    let first = true;
    for (const pt of pts) {
      const [x2, y2] = q(...pt);
      if (first) {
        g2.moveTo(x2, y2);
        first = false;
      } else g2.lineTo(x2, y2);
    }
    g2.closePath();
    if (c) {
      g2.fillStyle = c;
      g2.fill();
    }
    if (w) {
      g2.lineJoin = "round";
      g2.lineWidth = w;
      g2.strokeStyle = ink15;
      g2.stroke();
    }
  }
  function tyre2(ax, side) {
    const [wx, wy] = q(ax, 20 * side, 8);
    const r = 6.7 * abs6(u) + 2.2;
    oval12(g2, wx, wy, r, 9, "#323142", 1.5);
    oval12(g2, wx, wy, r * 0.55, 5.2, "#b1bdc7", 1.15);
    oval12(g2, wx + cos8(travel2 / 7) * r * 0.31, wy + sin8(travel2 / 7) * 3, 1.2, 1.3, "#4f5261");
  }
  for (const b of [-25, 25]) tyre2(b, -near);
  const lo = 21 * near, hi = 16 * near;
  poly2(paint4, [[-39, -20, 17], [35, -21, 17], [43, -16, 17], [43, 16, 17], [35, 21, 17], [-39, 20, 17], [-43, 15, 17], [-43, -15, 17]]);
  poly2(paint4, [[-41, lo, 17], [32, lo, 18], [42, 18 * near, 16], [42, 18 * near, 6], [-40, lo, 6]]);
  poly2(dark3, [[-40, lo, 10], [42, 18 * near, 10], [42, 18 * near, 6], [-40, lo, 6]], 0);
  poly2(lit, [[-37, lo, 17], [-24, hi, 34], [9, hi, 34], [28, lo, 17]]);
  poly2("#90cbdb", [[-32, lo, 18], [-22, hi, 32], [-11, hi, 32], [-11, lo, 18]], 1.2);
  poly2("#a1d8e9", [[-8, lo, 18], [-8, hi, 32], [8, hi, 32], [22, lo, 18]], 1.2);
  poly2("#e3f7ec", [[0, lo, 19], [6, hi, 31], [8, hi, 30], [6, lo, 19]], 0);
  const e2 = end, topX = e2 > 0 ? 9 : -24, baseX = e2 > 0 ? 28 : -37;
  poly2("#9bceda", [[topX, -16, 34], [topX, 16, 34], [baseX, 21, 17], [baseX, -21, 17]], 1.6);
  poly2("#ddf4ed", [[topX, -9, 33], [topX, -3, 33], [baseX, -7, 18], [baseX, -14, 18]], 0);
  poly2(lit, [[-24, 16, 34], [9, 16, 34], [9, -16, 34], [-24, -16, 34]]);
  poly2(paint4, [[43 * e2, -17, 17], [43 * e2, 17, 17], [43 * e2, 17, 5], [43 * e2, -17, 5]]);
  const bumper = e2 > 0 ? "#d6e4df" : "#b3c8c8";
  poly2(bumper, [[45 * e2, -19, 10], [45 * e2, 19, 10], [45 * e2, 19, 5], [45 * e2, -19, 5]], 1.4);
  for (const f of [-1, 1]) {
    const [bx, by] = q(e2 * 43, f * 12, 14);
    oval12(g2, bx, by, 1 + 3.1 * abs6(v), 3.1, e2 > 0 ? "#fffbdc" : "#df4143", 1.1);
  }
  for (const b of [-25, 25]) tyre2(b, near);
  if (load) prize(g2, load, -8 * u, -34 + 1.2 * sin8(travel2 / 11), travel2 / 45, 0.78);
  g2.restore();
}
var start = { x: 225, y: 320 };
var route = [
  [406, 215],
  [752, 232],
  [823, 338],
  [646, 463],
  [315, 458],
  [158, 348],
  [352, 341],
  [618, 341],
  [828, 286],
  [609, 216],
  [297, 219],
  [123, 335],
  [303, 456],
  [648, 463],
  [820, 341],
  [336, 341],
  [214, 447],
  [749, 220],
  [576, 467],
  [226, 232],
  [152, 335],
  [755, 220],
  [818, 337],
  [667, 460],
  [284, 453],
  [150, 323],
  [475, 339]
].map(([x, y]) => ({ x, y }));
var built = 6;
var lap = 16;
var total = route.length;
var sayings = {
  0: "最後一圈，真係最後一圈。",
  2: "呢架係我嘅超級戰車！",
  5: "爭一嚿就砌好喇！",
  6: "開車喇！",
  8: "咦？邊個畀你爬頭㗎？",
  11: "媽媽，等我一陣呀！",
  14: "衝線呀！",
  16: "小葵，唔好喊！有客上車呀！",
  17: "啤啤熊，請你坐穩。",
  18: "咦，仲有乘客？",
  19: "鴨仔喺邊度呢？",
  21: "小葵站，到喇！",
  22: "要收埋啲玩具，唔係又畀媽媽話。",
  25: "泊車，熄匙。",
  26: "好喇，今次真係唔玩喇。"
};
var bounds = [92, 211, 862, 481];
var pillars = [[429, 261, 543, 313], [429, 367, 543, 405]];
function vehicle(n, pt) {
  return new Walker(pt.x, pt.y, bounds, n >= built ? pillars : []);
}
var angleTo = (a, b) => atan2((b.y - a.y) / 0.55, b.x - a.x);
var approach = (a, b, k) => a + clamp13(atan2(sin8(b - a), cos8(b - a)), -k, k);
function signal(g2, x, y, t) {
  position2(g2, x, y + 3 * sin8(5 * t));
  const d = "M-14 -16Q-15 -20 -8 -17L0 -12L9 -17Q14 -20 14 -15L3 -1Q0 2 -3 -1Z";
  cel2(g2, d, "#fff5d9", 7, "#fff5d9");
  cel2(g2, d, "#ffa832", 2.1);
  g2.restore();
}
function chalk(g2, x, y, park2 = false) {
  g2.save();
  g2.translate(x, y);
  g2.setLineDash([9, 6]);
  g2.lineWidth = 2.8;
  g2.strokeStyle = "#fffce3";
  if (park2) g2.strokeRect(-57, -23, 114, 46);
  else {
    g2.beginPath();
    g2.ellipse(0, 0, 47, 20, 0, 0, PI7 * 2);
    g2.fillStyle = "#fff08759";
    g2.fill();
    g2.stroke();
  }
  g2.restore();
}
function guide(g2, p2, dest, t) {
  if (!dest) return;
  g2.save();
  g2.lineWidth = 3.2;
  g2.lineDashOffset = -t * 20;
  g2.setLineDash([4, 10]);
  g2.strokeStyle = "#fff5c5";
  g2.beginPath();
  g2.moveTo(p2.x, p2.y);
  for (const q of dest) g2.lineTo(q.x, q.y);
  g2.stroke();
  g2.restore();
}
var checkpoint = (i) => route[i - 1] || start;
function toys(r, saved) {
  let i = Number.isInteger(saved?.i) && saved.i >= 0 && saved.i < total ? saved.i : 0;
  const complete = () => i >= total;
  let p2 = vehicle(i, checkpoint(i));
  let t = 0, angle = angleTo(p2, route[i]), age = 0, dist2 = 0, note = 0, speech = "", hit2 = null;
  let bump = -9, take = -9, bell2 = -9, look = 0, still = 0;
  let ghost = null, otherAngle = 0, opponent = 0;
  let courier = i === 17 ? "bear" : i === 21 ? "duck" : "";
  let savedRun = !!saved?.won;
  let score2 = Number.isInteger(saved?.score) ? clamp13(saved.score, 0, 12) : 0;
  const speak = (str, life = 1.9) => {
    speech = str;
    note = t + life;
  };
  const task = () => {
    if (i < built) return "開黃車拾積木，砌車房　" + (i + 1) + "／6";
    if (i === 6) return "車房砌好了，駛到起步旗";
    if (i === 7) return "穿過車房，跟藍車比賽";
    if (i < 15) return "繞過皮球，駛到格仔旗　" + (i - 6) + "／9";
    if (i === 15) return "駛過車房，衝過終點";
    if (i === 16) return "接啤啤熊上車，送給小葵";
    if (i === 17 || i === 21) return "把乘客送到小葵面前";
    if (i === 18) return "找鴨仔，跟着小腳印走";
    if (i === 19) return "避開皮球，再找一排腳印";
    if (i === 20) return "找到鴨仔了，接牠上車";
    if (i === 26) return "駛入積木車房，泊好黃車";
    return "沿路拾回積木，再泊車　" + (i - 21) + "／4";
  };
  function setLeg() {
    if (complete()) return;
    age = 0;
    if (sayings[i]) speak(sayings[i]);
    if (i >= built && i < lap) {
      if (!ghost) ghost = vehicle(i, { x: p2.x, y: min8(481, p2.y + 34) });
      const dest = route[i];
      otherAngle = angleTo(ghost, dest);
      ghost.target(dest.x, dest.y);
      opponent = 0;
    } else ghost = null;
  }
  setLeg();
  function point3() {
    if (complete()) return;
    const q = route[i];
    p2.target(q.x, q.y);
  }
  function step() {
    const q = route[i];
    hit2 = { at: t, x: q.x, y: q.y, i };
    take = t;
    if (i < built) {
      r.sound("wooden");
    } else if (i < lap) {
      if (!opponent && i >= 7) score2++;
      if (i === 15) {
        savedRun = score2 >= 5;
        r.audio?.phrase?.(savedRun ? "winLap" : "loseLap");
      } else if (i === 6) r.cue("rolling");
      else r.sound(i % 2 === 0 ? "click" : "double");
    } else if (i === 16 || i === 20) {
      courier = i === 16 ? "bear" : "duck";
      if (i === 20) r.cue("glint");
      else r.sound("bop");
    } else if (i === 17 || i === 21) {
      courier = "";
      r.sound("chuckle");
    } else if (i === 26) r.sound("double");
    else r.sound(i < 21 ? "trot" : "wooden");
    i++;
    if (p2.goal) p2.stop();
    if (i === built) p2 = vehicle(i, p2);
    setLeg();
    if (i === lap) speak(savedRun ? "第一名！獎品係……幫小葵搵玩具？" : "你贏啦，我要去接乘客喇！", 2.3);
  }
  function ball2() {
    const f = (t * 0.245 + 0.06) % 1;
    return { x: 161 + 638 * (0.5 - 0.5 * cos8(PI7 * 2 * f)), y: 327 + 82 * sin8(PI7 * 2 * f), z: 45 * abs6(sin8(f * PI7 * 4)) };
  }
  function drive(d, x, y) {
    t += d;
    age += d;
    const cautious = t - bump < 0.42;
    const speed = cautious ? 112 : courier ? 173 : i >= built && i < lap ? 252 : 213;
    const cap2 = speed >= 120 ? 0.25 + (speed - 120) / 660 : 0.12 + speed * 0.13 / 120;
    const factor = min8(1, cap2 / max8(1e-4, hypot6(x, y)));
    const moved = p2.tick(d, x * factor, y * factor, speed);
    dist2 += moved;
    if (moved > 1e-4) {
      const desired = atan2(p2.vy / 0.55, p2.vx);
      angle = approach(angle, desired, d * 10);
      if (still > 0.65 && t - bell2 > 1.35) {
        r.sound("swish");
        bell2 = t;
      }
      still = 0;
    } else still += d;
    look += (clamp13((p2.x - 347) / 275, -1, 1) - look) * (1 - Math.exp(-d * 7));
    if (ghost) {
      const len2 = ghost.tick(d, 0, 0, i === 6 ? 168 : 216);
      if (len2 > 1e-4) otherAngle = approach(otherAngle, atan2(ghost.vy / 0.55, ghost.vx), d * 9);
      if (gap3(ghost, route[i]) < 34 && !opponent) opponent = t;
    }
    if (i >= 8 && i < 22) {
      const orb = ball2();
      if (t - bump > 1.5 && orb.z < 23 && gap3(p2, orb) < 62) {
        bump = t;
        r.sound("bounce");
        if (t > note) speak(courier ? "乘客，冇事吖嘛？" : "哎呀，撞親個波！", 1.16);
      }
    }
    if (gap3(p2, route[i]) < (i === 26 ? 18 : 42)) step();
  }
  const game = {
    get label() {
      return i < built ? "拾積木" : i < lap ? "過旗" : i === 26 ? "泊車" : i >= 22 ? "收拾" : courier ? "送去" : i === 18 || i === 19 ? "搵鴨仔" : "接上車";
    },
    get task() {
      return task();
    },
    get sub() {
      return t < note ? speech : "";
    },
    get progress() {
      return min8(1, i / total);
    },
    get goal() {
      return route[i];
    },
    get car() {
      return p2;
    },
    get index() {
      return i;
    },
    save() {
      return { i: min8(i, total - 1), won: savedRun, score: score2 };
    },
    answer: point3,
    tap(x, y) {
      if (complete() || !Number.isFinite(x) || !Number.isFinite(y)) return;
      if (hypot6(x - route[i].x, y - route[i].y) < 86 || courier && x > 610 && y < 212) {
        point3();
        return;
      }
      p2.target(x, y);
    },
    tick(dt, x = 0, y = 0) {
      if (complete()) return true;
      if (!(dt > 0) || !Number.isFinite(dt)) return false;
      const n = Math.ceil(dt * 60);
      for (let j = 0; j < n && !complete(); j++) drive(dt / n, x, y);
      return complete();
    },
    render(g2) {
      render(g2);
    }
  };
  function render(g2) {
    g2.save();
    g2.lineJoin = "round";
    g2.lineCap = "round";
    const bg = r.assets.bg, w = bg.naturalWidth || bg.width, h = bg.naturalHeight || bg.height;
    g2.drawImage(bg, w * 224 / 960, h * 252 / 540, w * 594 / 960, h * 288 / 540, 0, 0, 960, 540);
    const ax = 482, ay = 339, last = t - take, dent = t - bump;
    const roles = [], put = (y, draw3) => roles.push([y, draw3]);
    const happy = last < 0.47;
    const close3 = i >= 16 && i <= 21;
    const mood2 = dent < 0.61 ? "wow" : happy ? "smile" : p2.moving ? "impish" : still > 2 ? "sheepish" : "idle";
    child2(g2, 282, 188, t, look, clamp13(1 - last / 0.62), mood2, t < note && i !== 17);
    g2.save();
    g2.translate(111, 186);
    g2.rotate(-0.16);
    drawComic(g2, 0, 0, 115);
    g2.restore();
    const reach = clamp13((278 - gap3(p2, { x: 750, y: 183 })) / 172);
    shade3(g2, 750, 181, 63, 13);
    baby(g2, 747, 183, 129, t, { face: p2.x < 736 ? -1 : 1, reach: close3 ? reach : 0.11, joy: (i === 18 || i === 22) && age < 1.8, tilt: 0.046 * sin8(t * 3) });
    if (i > 17) prize(g2, "bear", 682, 181, t, 0.86);
    if (i > 21) prize(g2, "duck", 805, 181, t, 0.86);
    if (i <= 16) prize(g2, "bear", 214, 447, t, 1.1);
    if (i >= 18 && i <= 20) prize(g2, "duck", 152, 335, t, 1.1);
    const boxProgress = max8(0, min8(4, i - 22) - (hit2 && hit2.i >= 22 && hit2.i <= 25 && last < 0.62 ? 1 : 0));
    position2(g2, 898, 224, 0.85);
    shade3(g2, 2, 1, 60, 10);
    cel2(g2, "M-56 -42L-44 -68H52L59 -39L-54 -25Z", "#326b9b");
    cel2(g2, "M-50 -41L-39 -62H45L52 -40Z", "#273f62");
    for (let j = 0; j < boxProgress; j++) block(g2, -32 + j * 20, -34 - j % 2 * 9, j + 2, 0.18, 0.67);
    cel2(g2, "M-56 -44L59 -44L50 0L-51 -1Z", "#53a7d8", 2);
    cel2(g2, "M-60 -46H62V-36H-60Z", "#7bc5e8");
    cel2(g2, "M-14 -31L14 -30L12 -21L-11 -21Z", "#23668b");
    g2.restore();
    if (i < 6) {
      for (let j = i; j < 6; j++) {
        const { x, y } = route[j];
        put(y, () => {
          shade3(g2, x, y, 26, 6);
          block(g2, x, y, j, 0.18 * sin8(j * 16));
        });
      }
      for (let j = 0; j < i; ++j) {
        if (hit2 && hit2.i === j && last < 0.52) continue;
        block(g2, ...arch[j]);
      }
      if (hit2 && last < 0.52) {
        const u = clamp13(last / 0.52), [x, y, c] = arch[hit2.i];
        put(490, () => block(g2, hit2.x + (x - hit2.x) * u, hit2.y + (y - hit2.y) * u - 97 * sin8(u * PI7), c, -PI7 * 2 * u));
      }
    } else {
      portal(g2, ax, ay, "floor");
      put(302, () => portal(g2, ax, ay, "back"));
      put(377, () => {
        g2.save();
        const passing = clamp13((99 - abs6(p2.x - ax)) / 39) * clamp13((88 - abs6(p2.y - ay)) / 25);
        g2.globalAlpha = 1 - 0.62 * passing;
        portal(g2, ax, ay, "front", complete());
        g2.restore();
      });
    }
    if (i >= built && i < lap) {
      const k = max8(6, i);
      for (let j = k; j < min8(i + 3, lap); j++) {
        const pt = route[j];
        const poleX = j === 10 ? pt.x + 90 : pt.x + (pt.x > 490 ? 33 : -32);
        put(pt.y, () => {
          g2.save();
          g2.globalAlpha = j === k ? 1 : 0.6;
          drawFlag(g2, poleX, pt.y + 1, j === k ? 0.95 : 0.72, t);
          g2.restore();
        });
      }
    }
    if (i >= 8 && i < 22) {
      const orb = ball2();
      put(orb.y, () => {
        shade3(g2, orb.x, orb.y, 20 - orb.z * 0.1, 6);
        prop(g2, "ball", orb.x, orb.y - orb.z, 42, t * 3.5);
      });
    }
    if (i >= 18 && i < 21) {
      for (const j of [18, 19]) {
        if (i > j) continue;
        position2(g2, route[j].x, route[j].y, 0.8, j === 18 ? -0.9 : -1.5);
        for (let f = 0; f < 3; f++) {
          g2.translate(f % 2 ? 25 : -24, -19);
          cel2(g2, "M-9 -7L-3 -4L0 -11L4 -4L11 -7L4 5L-3 5Z", "#ffdf72", 1.5);
        }
        g2.restore();
      }
    }
    if (i >= 22) {
      for (let j = i; j <= 25; j++) {
        const { x, y } = route[j];
        put(y, () => {
          shade3(g2, x, y, 25, 6);
          block(g2, x, y, (j - 20) % 6, 0.24 * sin8(j));
        });
      }
      if (hit2 && hit2.i >= 22 && hit2.i < 26 && last < 0.62) {
        const u = clamp13(last / 0.62);
        put(520, () => block(g2, hit2.x + (896 - hit2.x) * u, hit2.y + (188 - hit2.y) * u - 122 * sin8(u * PI7), (hit2.i - 20) % 6, PI7 * 2 * u, 0.95 - 0.21 * u));
      }
    }
    if (!complete()) {
      const dest = route[i];
      chalk(g2, dest.x, dest.y, i === 26);
      guide(g2, p2, p2.path.length ? p2.path : [dest], t);
      put(531, () => {
        if (dest.y < 235 && i >= built) {
          position2(g2, dest.x, dest.y + 28, 1, PI7);
          signal(g2, 0, 0, t);
          g2.restore();
        } else signal(g2, dest.x, dest.y - (i === 26 ? 120 : i === 16 || i === 20 ? 68 : 51), t);
      });
    }
    if (ghost) {
      put(ghost.y, () => {
        const close4 = gap3(ghost, p2) < 78;
        g2.save();
        g2.globalAlpha = close4 ? 0.56 : 0.96;
        motor(g2, ghost.x, ghost.y, 0.73, otherAngle, ghost.dist, true);
        g2.restore();
      });
    }
    put(p2.y, () => {
      if (p2.moving) {
        for (let j = 0; j < 3; j++) {
          const f = (dist2 / 104 + j * 0.335) % 1;
          g2.save();
          g2.globalAlpha = 0.7 * (1 - f);
          oval12(g2, p2.x - (42 + 31 * f) * cos8(angle), p2.y - 3 - (24 + 17 * f) * sin8(angle) - 9 * f, 2 + 7 * f, 2 + 5 * f, "#fff6d9", 0.8, 0, "#bdcb93");
          g2.restore();
        }
      }
      const bounce = dent < 0.32 ? 12 * sin8(PI7 * dent / 0.32) : abs6(sin8(dist2 / 13)) * 0.9;
      motor(g2, p2.x, p2.y - bounce, 0.87 + 5e-4 * (p2.y - 270), angle, dist2, false, courier);
    });
    roles.sort((a, b) => a[0] - b[0]);
    for (const [depth, draw3] of roles) draw3();
    if (hit2 && last < 0.34) {
      position2(g2, hit2.x, hit2.y - 46, 0.8 + last);
      g2.globalAlpha = 1 - last / 0.34;
      const d = "M-13 -3L-26 -19M-3 -9L-6 -28M11 -5L23 -23";
      cel2(g2, d, null, 6, "#fff8dc");
      cel2(g2, d, null, 2.6, "#923d26");
      g2.restore();
    }
    g2.restore();
  }
  return game;
}

// run12.js
var { sin: sin9, cos: cos9, abs: abs7, max: max9, min: min9, PI: PI8 } = Math;
var clamp14 = (x, l, h) => max9(l, min9(h, x));
function ellipse(g2, x, y, w, h, c = "#30274337", edge = "", thick = 1.4) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, 0, 0, 2 * PI8);
  g2.fillStyle = c;
  g2.fill();
  if (edge) {
    g2.strokeStyle = edge;
    g2.lineWidth = thick;
    g2.stroke();
  }
}
function arrow3(g2, x, y, angle = 0, s = 1, fill = "#ffce50") {
  g2.save();
  g2.translate(x, y);
  g2.rotate(angle);
  g2.scale(s, s);
  const path6 = new Path2D("M-18 -6L0 -6L0 -16L21 0L0 16L0 6H-18Z");
  g2.strokeStyle = "#ffffed";
  g2.lineWidth = 7;
  g2.stroke(path6);
  g2.fillStyle = fill;
  g2.fill(path6);
  g2.strokeStyle = "#66341c";
  g2.lineWidth = 2;
  g2.stroke(path6);
  g2.restore();
}
function sprintCel(g2, atlas2, x, y, h, phase, face2 = 1) {
  const n = phase % 1 * 23, i = n < 4 ? 0 : n < 8 ? 1 : n < 11 ? 2 : n < 15 ? 3 : n < 19 ? 4 : 5;
  const anchors = [144, 140, 116, 187, 146, 137];
  g2.save();
  g2.translate(x, y);
  g2.scale(face2 * h / 207, h / 207);
  g2.drawImage(atlas2, i % 3 * 640, Math.floor(i / 3) * 480, 640, 480, -anchors[i], -231, 320, 240);
  g2.restore();
}
var laneY = [352, 417, 487];
var mid = 239;
var pace = 284;
var forkLength = 580;
function chase(r, saved) {
  const small = r.flags.road === "alley";
  const lengths3 = small ? [1930] : [2040, 1810];
  const obstacles = small ? [[[970, 0]]] : [[[690, 2], [1530, 0]], [[705, 1], [1410, 2]]];
  const total2 = lengths3.reduce((a2, b) => a2 + b) + forkLength * (lengths3.length - 1);
  const last = lengths3.length - 1;
  const fresh = saved?.version === 15;
  const oldPart = Number.isInteger(saved?.part) ? clamp14(saved.part, 0, 3) : 0;
  const oldDist = Number.isFinite(saved?.dist) ? max9(0, saved.dist) : 0;
  const oldProgress = clamp14((oldPart + oldDist / 7040) / 3, 0, 1);
  let part2 = fresh ? min9(last, oldPart) : min9(last, Math.floor(oldProgress * lengths3.length));
  let dist2 = fresh ? min9(lengths3[part2], oldDist) : lengths3[part2] * (oldProgress * lengths3.length - part2);
  let turn = part2 < last && dist2 >= lengths3[part2] ? 1 : 0;
  let y = fresh && Number.isFinite(saved?.y) ? clamp14(saved.y, 352, 487) : 417;
  let go = false, follow = false, aim = null, hit2 = 0, phase = 0, chosen = 0, confirm2 = 0;
  let t = 0, foot2 = 0, note = "", until = -1, honk = 0, guide3 = 0, waiting = 0, blocked2 = false;
  const a = new Acting(1);
  const stride2 = { x: mid, y, vx: 0, vy: 0, speed: 0, drive: 0 };
  const beam = (i) => obstacles[part2][i][0];
  const gap4 = (i) => laneY[obstacles[part2][i][1]];
  const near = () => obstacles[part2].findIndex(([x]) => x > dist2 - 30);
  const expected = () => 1;
  const cyclist = () => small ? min9(1100, 1240 - dist2 * 0.42) : 644 + 58 * sin9(dist2 * 28e-4) + (part2 ? 0 : 136 * max9(0, 1 - dist2 / 870));
  function info2(msg, life = 1.78) {
    note = msg;
    until = t + life;
  }
  function select(direction) {
    if (turn < 1) return;
    if (direction !== expected()) {
      guide3 = 2.2;
      info2("咦？小白望住另一邊喎。");
      chosen = 0;
      confirm2 = 0;
    } else {
      r.cue("wheel");
      part2++;
      turn = dist2 = hit2 = waiting = 0;
      go = true;
      chosen = 0;
      y = 417;
      aim = null;
      honk = 0;
      guide3 = 0;
      until = -1;
      blocked2 = false;
    }
  }
  function touch(x, py) {
    if (!Number.isFinite(x + py)) return;
    if (turn >= 1) {
      select(x < 448 ? -1 : 1);
      return;
    }
    if (turn > 0) return;
    if (x < mid - 50) {
      go = follow = false;
      aim = null;
      return;
    }
    go = true;
    follow = py < 343 && abs7(x - cyclist()) < 154;
    aim = follow ? null : clamp14(py, 352, 487);
  }
  const m = {
    get task() {
      if (turn >= 1) return chosen ? "鬆手轉彎，或點路口" : "剛才單車往哪邊走？點路口";
      if (turn > 0) return "留意單車轉彎的方向";
      if (blocked2) return "上下移動，或按「讓路」穿過空位";
      if (!go) return small ? "穿過後巷，向右推或按「帶路」" : "向右推起跑，或點單車跟着走";
      if (follow) return "跟着單車，向左推可停步";
      if (part2) return "快追上了，穿過前面的空位";
      return small ? "沿着晾黃衫的後巷抄近路" : "上下移動或點路上的空位";
    },
    get label() {
      return turn >= 1 ? chosen < 0 ? "向左" : chosen > 0 ? "向右" : "聽聲" : turn > 0 ? "望清楚" : blocked2 ? "讓路" : follow ? "收步" : !go && small ? "帶路" : "追車";
    },
    get sub() {
      return until > t ? note : "";
    },
    get progress() {
      return min9(1, ((part2 ? lengths3[0] + forkLength : 0) + dist2 + turn * forkLength) / total2);
    },
    get target() {
      const i = near();
      return turn >= 1 ? expected() : i < 0 ? 417 : gap4(i);
    },
    get leg() {
      return part2;
    },
    get h() {
      return turn ? 167 - 66 * turn : 117 + (y - 352) * 0.185;
    },
    get screenX() {
      return turn ? 447 : mid;
    },
    get screenY() {
      return turn ? 513 - turn * 137 : y;
    },
    get running() {
      return go && !blocked2 && !turn;
    },
    get fork() {
      return turn >= 1;
    },
    get stopped() {
      return !go;
    },
    get y() {
      return y;
    },
    save() {
      return { version: 15, part: part2, dist: dist2, y };
    },
    tap: touch,
    drag(x, y2) {
      if (!turn) touch(x, y2);
    },
    answer() {
      if (turn >= 1) {
        if (chosen) select(chosen);
        else {
          guide3 = 3;
          chosen = expected();
          r.cue("bell", 0, chosen * 0.64);
        }
        return;
      }
      if (turn > 0) {
        guide3 = 2;
        return;
      }
      follow = go = blocked2 || !follow;
      aim = null;
    },
    tick(dt, x = 0, v = 0) {
      if (!(dt > 0)) return false;
      t += dt;
      hit2 = max9(0, hit2 - dt);
      guide3 -= dt;
      if (turn >= 1) {
        const dir2 = abs7(x) > 0.35 ? Math.sign(x) : 0;
        if (dir2) {
          if (chosen !== dir2) {
            confirm2 = 0;
            chosen = dir2;
          }
          confirm2 += dt;
          if (confirm2 > 0.52) select(dir2);
        } else if (chosen) select(chosen);
        else if (follow) {
          confirm2 += dt;
          if (confirm2 > 0.68) select(expected());
        }
        return false;
      }
      if (turn > 0) {
        turn = min9(1, turn + dt * pace / forkLength);
        if (turn === 1) {
          chosen = abs7(x) > 0.35 ? Math.sign(x) : 0;
          guide3 = 1.6;
          confirm2 = 0;
          r.cue("bell", 0, 0.58);
        }
        return false;
      }
      if (x > 0.14) go = true;
      if (x < -0.4) {
        go = follow = false;
        aim = null;
      }
      const priorY = y, i = near();
      if (abs7(v) > 0.12) {
        follow = false;
        aim = null;
        y += dt * 270 * v;
      } else if (follow && i >= 0) y += clamp14(gap4(i) - y, -229 * dt, 229 * dt);
      else if (aim !== null) y += clamp14(aim - y, -255 * dt, 255 * dt);
      y = clamp14(y, 352, 487);
      blocked2 = i >= 0 && dist2 >= beam(i) - 69 && dist2 < beam(i) + 29 && abs7(gap4(i) - y) > 33;
      if (blocked2) {
        if (hit2 <= 0 && go) {
          r.cue("skid");
          hit2 = 1.6;
        }
        waiting += dt;
        if (waiting > 1.1) guide3 = 1;
        if (go && waiting > 0.8 && r.flags.support !== false && abs7(v) < 0.12) aim = gap4(i);
      } else waiting = 0;
      if (!go || blocked2) {
        stride2.vy = (y - priorY) / dt;
        stride2.drive = stride2.speed = abs7(stride2.vy) / 0.55;
        stride2.y = y;
        a.update(dt, stride2, abs7(y - priorY) / 0.55, 117 + (y - 352) * 0.185, 1);
        return false;
      }
      const d = dt * pace, prev2 = dist2;
      dist2 = min9(lengths3[part2], dist2 + d);
      phase += d / 217;
      const h = Math.floor(phase * 2);
      if (h !== foot2) {
        foot2 = h;
        r.sound(h % 2 ? "runL" : "runR");
      }
      if (prev2 < 32 && dist2 >= 32) {
        if (small) {
          info2("嗰件黃衫……同我條褲一樣色！", 2.3);
          r.cue("horn", 0, 0.62);
          honk = t + 2.28;
        } else if (!part2) {
          info2("紅色信箱！返嚟就靠你喇。", 2.2);
          r.cue("wheel");
        }
      }
      if (!small && !part2 && prev2 < 1470 && dist2 >= 1470) {
        r.cue("horn", 0, 0.52);
        honk = t + 2.28;
      }
      if (small && prev2 < 995 && dist2 >= 995) info2("嘿！我行後巷仲快過你呀！");
      if (dist2 >= lengths3[part2]) {
        if (part2 === last) return true;
        turn = 1e-3;
        chosen = 0;
      }
      return false;
    },
    render(g2) {
      const am = r.assets;
      if (turn > 0) {
        g2.drawImage(am.turn12, 0, -121, 960, 720);
        const e2 = turn;
        const xx = 450 + expected() * clamp14((turn - 0.41) * 1.95, 0, 1) * 154;
        if (e2 < 1) {
          g2.save();
          g2.beginPath();
          g2.rect(359, 0, 160, 357);
          g2.clip();
          ellipse(g2, xx, 330, 43, 5);
          neighbour(g2, "vendor", xx, 330, 86, t, { face: expected(), walk: true, horn: true });
          g2.restore();
        }
        const b = new Acting(1);
        b.shown = 4;
        b.sector = 4;
        if (e2 < 1) {
          b.walk = true;
          b.bob = 11 * abs7(sin9(t * 11));
          b.feet[0].lift = 46 * max9(0, sin9(t * 13));
          b.feet[1].lift = 46 * max9(0, -sin9(t * 13));
          b.swing = sin9(t * 13);
        }
        const yy = 513 - e2 * 137, h = 167 - 66 * e2;
        ellipse(g2, 447, yy, h * 0.42, h * 0.1);
        drawKid(g2, { x: 447, y: yy }, b, h, t, { carry: "empty", shoes: true });
        if (turn >= 1) {
          for (const s of [-1, 1]) {
            const hot = chosen === s || !chosen && expected() === s && (guide3 > 0 || t % 3.4 < 0.85);
            arrow3(g2, 447 + s * (154 + (hot ? 9 * sin9(t * 10) : 0)), 302, s < 0 ? PI8 : 0, hot ? 1.55 : 0.93, hot ? "#ffce50" : "#ffffde");
          }
          if (guide3 > 0) neighbour(g2, "dog", 452 + expected() * 119, 365, 53, t, { walk: true, face: expected() });
        }
        return;
      }
      const sheet = am.street12, side = am[small ? "alley" : "lane"];
      const panels = part2 ? [am.estate, sheet, side] : small ? [am.gate, side, sheet] : [side, sheet, am.gate];
      const sizes = panels.map((img) => img === sheet ? img.width * 0.661 : 960), span = sizes.reduce((a2, b) => a2 + b, 0);
      g2.fillStyle = "#c3cde8";
      g2.fillRect(0, 0, 960, 540);
      let left = -((dist2 + (small ? 510 : 0)) % span);
      for (let j = 0; left < 960; j++) {
        const p2 = j % panels.length, img = panels[p2], w = sizes[p2], zoom = img === sheet;
        if (left + w > 0) {
          g2.save();
          const flip = (Math.floor(j / panels.length) + Math.floor(p2 / 2)) % 2;
          g2.translate(left + (flip ? w : 0), 0);
          if (flip) g2.scale(-1, 1);
          if (zoom) {
            g2.drawImage(img, 0, -54, w + 1, 720 * 0.661);
            g2.drawImage(img, 0, 647, img.width, 72, 0, 370, w + 1, 171);
          } else if (small && img === side) {
            g2.fillStyle = "#bfd3ca";
            g2.fillRect(0, 0, w + 1, 82);
            g2.fillStyle = "#728f8a";
            g2.fillRect(0, 63, w + 1, 12);
            g2.fillStyle = "#39484b";
            g2.fillRect(0, 72, w + 1, 5);
            g2.drawImage(img, 0, 76, w + 1, 485);
          } else g2.drawImage(img, 0, 0, w + 1, 572);
          g2.restore();
          for (const xb of [left, left + w]) {
            g2.fillStyle = "#545e64";
            g2.fillRect(xb - 10, 0, 21, 336);
            g2.fillStyle = "#91a8a7";
            g2.fillRect(xb - 8, 0, 16, 334);
            g2.fillStyle = "#b5cbbe";
            g2.fillRect(xb - 6, 0, 5, 334);
            for (let p3 = 0; p3 < 3; p3++) {
              g2.fillStyle = "#e4c55b";
              g2.fillRect(xb - 9, 268 + p3 * 20, 19, 9);
            }
          }
        }
        left += w;
      }
      const road = g2.createLinearGradient(0, 337, 0, 420);
      road.addColorStop(0, "#c7cfea00");
      road.addColorStop(1, "#c7cfea");
      g2.fillStyle = road;
      g2.fillRect(0, 337, 960, 201);
      g2.fillStyle = "#f3edce";
      for (let i = -(dist2 % 290); i < 960; i += 290) g2.fillRect(i, 527, 132, 6);
      const roles = [];
      function add(y2, fn) {
        roles.push([y2, fn]);
      }
      const vx = cyclist();
      add(329, () => {
        ellipse(g2, vx, 329, 111, 16);
        neighbour(g2, "vendor", vx, 329, 220, t, { walk: go && !blocked2, horn: honk > t });
        if (honk > t) {
          g2.save();
          g2.translate(min9(916, vx + 61), 151);
          g2.strokeStyle = "#6a4727";
          g2.lineWidth = 5;
          g2.beginPath();
          for (let j = -1; j < 2; j++) {
            g2.moveTo(15, j * 9);
            g2.lineTo(29 + sin9(t * 15) * 4, j * 19);
          }
          g2.stroke();
          g2.lineWidth = 2.8;
          g2.strokeStyle = "#fff3ad";
          g2.stroke();
          g2.restore();
        }
      });
      for (let i = 0; i < obstacles[part2].length; i++) {
        const x = mid + beam(i) - dist2;
        if (x < -100 || x > 1040) continue;
        const hole = gap4(i), pair2 = laneY.filter((d) => d !== hole);
        for (let j = 0; j < 2; j++) {
          const z = pair2[j], kind = ["pot", "cone", "crate", "post", "dog", "aunt", "lady"][(i * 2 + part2 * 3 + j) % 7];
          const person2 = kind === "aunt" || kind === "lady", dog2 = kind === "dog";
          const kx = x + (j ? 1 : -1) * (person2 ? 33 : 14), size = 1 + (z - 417) * 1e-3;
          add(z, () => {
            const w = (person2 ? 83 : dog2 ? 73 : 62) * size;
            g2.save();
            if (z > y && abs7(kx - mid) < 102) g2.globalAlpha *= 0.42 + 0.58 * clamp14((abs7(kx - mid) - 12) / 90, 0, 1);
            ellipse(g2, kx, z, w * 0.55, 9);
            if (person2 || dog2) neighbour(g2, kind, kx, z, (person2 ? 195 : 62) * size, t, { face: kind === "aunt" && !j ? 1 : -1, react: x < 480, walk: dog2 && go && !blocked2 });
            else prop(g2, kind, kx, z, w);
            g2.restore();
          });
        }
        if (x > 185 && x < 875) {
          g2.save();
          g2.globalAlpha = guide3 > 0 ? 0.99 : 0.72;
          arrow3(g2, x - 86, hole - 8, 0, 0.78 + 0.12 * sin9(8 * t));
          g2.restore();
        }
      }
      add(y, () => {
        const h = 117 + (y - 352) * 0.185;
        ellipse(g2, mid, y, h * 0.4, h * 0.076);
        if (go && !blocked2) sprintCel(g2, am.run12, mid, y, h, phase);
        else drawKid(g2, { x: mid, y }, a, h, t, { shoes: true, carry: "empty", mood: blocked2 ? "wow" : "impish", tilt: blocked2 ? -0.15 : 0 });
      });
      roles.sort((a2, b) => a2[0] - b[0]);
      for (const [, fn] of roles) fn();
    }
  };
  return m;
}

// vendor12.js
var { sin: sin10, PI: PI9, abs: abs8, min: min10, max: max10, hypot: hypot7 } = Math;
var ink16 = "#392820";
var flesh = "#ddaf92";
var coat = "#92bc90";
var clamp15 = (n, a = 0, b = 1) => max10(a, min10(n, b));
var lerp3 = (a, b, f) => a + (b - a) * f;
var ease6 = (n) => clamp15(n) ** 2 * (3 - 2 * clamp15(n));
var paths9 = /* @__PURE__ */ new Map();
function line7(g2, d, c, w = 2, edge = ink16) {
  let p2 = paths9.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    if (!/\.\d{2}/.test(d) && paths9.size < 128) paths9.set(d, p2);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = edge;
    g2.stroke(p2);
  }
}
function oval13(g2, x, y, rx, ry, color2, angle = 0, stroke2 = null, w = 2) {
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, angle, 0, 2 * PI9);
  if (color2) {
    g2.fillStyle = color2;
    g2.fill();
  }
  if (stroke2) {
    g2.lineWidth = w;
    g2.strokeStyle = stroke2;
    g2.stroke();
  }
}
function at4(g2, x, y, angle = 0, k = 1) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(angle);
  g2.scale(k, k);
}
function poly(g2, pts, c, w, close3 = false) {
  g2.beginPath();
  g2.moveTo(...pts[0]);
  for (let i = 1; i < pts.length; i++) g2.lineTo(...pts[i]);
  if (close3) g2.closePath();
  g2.lineWidth = w;
  g2.strokeStyle = c;
  g2.stroke();
}
function estate(g2, m) {
  if (m.r.assets.estate) g2.drawImage(m.r.assets.estate, 0, 0, 960, 540);
  else {
    g2.fillStyle = "#cde8cb";
    g2.fillRect(0, 0, 960, 540);
  }
}
function counter(g2, y) {
  at4(g2, 0, y);
  line7(g2, "M-6 0L965 -6L968 439H-10Z", "#e0b972", 3);
  line7(g2, "M-4 12L965 7M-5 89L967 85M-4 166L968 161M-4 243L968 241", null, 2.1, "#895939");
  line7(g2, "M-6 4L966 -2M-8 92L963 88M-6 168L968 164M-4 247L967 244", null, 2.7, "#f8db97");
  for (let i = 0; i < 4; i++) {
    at4(g2, (i % 2 ? 722 : 56) + 37 * i, 43 + i * 77);
    line7(g2, "M-128 -19L-32 -19L-59 -11 M-108 16L37 15L67 18L157 17 M66 -10L121 -12 M16 -16L91 -18", null, 1.55, "#b27747");
    oval13(g2, 24, -1, 36, 6, null, 0, "#c38a54", 1.6);
    oval13(g2, 26, -1, 9, 2, "#af8055");
    g2.restore();
  }
  g2.restore();
}
function curd(g2, x, y, w, h, selected = false) {
  at4(g2, x, y);
  const a = w / 2, b = h / 2;
  g2.fillStyle = "#326a6e59";
  g2.fillRect(-a + 3, -b + 14, w + 3, h + 4);
  g2.fillStyle = selected ? "#cbdbb0" : "#bdded0";
  g2.fillRect(-a, -b, w, h + 12);
  g2.lineWidth = 1.65;
  g2.strokeStyle = "#56867b";
  g2.strokeRect(-a, -b, w, h + 12);
  g2.fillStyle = selected ? "#fffce2" : "#f6f8da";
  g2.fillRect(-a, -b, w, h);
  g2.strokeRect(-a, -b, w, h);
  g2.beginPath();
  g2.moveTo(-a + 5, -b + 6);
  g2.lineTo(-a + w * 0.45, -b + 5);
  g2.strokeStyle = "#ffffed";
  g2.lineWidth = 3.2;
  g2.stroke();
  oval13(g2, a - 17, b - 13, 2.4, 1.6, "#c4d4b6");
  oval13(g2, a - 25, b - 10, 1.8, 1.3, "#d2ddc1");
  g2.restore();
}
function hand4(g2) {
  line7(g2, "M-31 -15 Q-40 -39 -16 -44 L-9 -54 L27 -37 L28 4 Q28 22 4 25 Q-17 25 -28 7Z", flesh, 2.4);
  line7(g2, "M-28 -15L2 -12 Q16 -10 17 2 Q19 9 10 10 L-15 6 Q-28 4 -28 -5Z", flesh);
  line7(g2, "M-4 -30 L30 -30 L31 12 Q25 27 9 24 Q3 23 5 17 Q-7 14 -1 7 Q-10 4 -5 -4 Q-15 -8 -9 -14 Q-9 -17 -2 -19", flesh);
  line7(g2, "M-6 -4L13 -5 M-2 7L13 5 M4 17L19 15", null, 1.65, "#965644");
}
function seller(g2, t, smile, look, talk, lean) {
  at4(g2, 813 - lean, 164 + lean * 0.27, 0.044 * sin10(t * 2.4) - lean * 2e-3, 0.88);
  line7(g2, "M-193 226L-160 80Q-151 47 -93 48L2 58L104 47Q152 41 174 100L207 272Z", coat, 2.8);
  line7(g2, "M-57 42L-76 64L-20 122L42 64L36 25Z", flesh);
  line7(g2, "M-87 45L-114 100L-69 90L-27 140L-19 121L-81 48 M43 45L87 83L52 82L-7 137L-18 121L41 59", coat);
  line7(g2, "M-14 137L-10 205M116 109L123 192", null, 2.4, "#487457");
  oval13(g2, -2, 164, 5, 5, "#e2edcc", 0, ink16);
  g2.rotate(-0.04 - 0.11 * look);
  line7(g2, "M-65 -74L64 -75Q67 21 27 78Q5 107 -22 101Q-63 90 -74 -3C-97 13 -94 -44 -79 -42L-70 -33Z", flesh, 2.6);
  line7(g2, "M-73 -30L-84 -52Q-87 -78 -57 -91L-63 -36Z", "#251b1a");
  line7(g2, "M-44 -29Q-26 -48 -13 -36M18 -36Q34 -55 51 -35 M-57 -10 Q-31 -33 -14 -13M11 -14Q34 -42 46 -22 M-5 -1L4 32L-8 25 M-42 13L-56 44 M-13 46L-15 51M-8 45L-9 50 M-2 44L-1 50 M5 46L7 51M11 45L15 49", null, 1.9);
  if (smile || t % 4 < 0.12) line7(g2, "M-49 2L-22 0M15 -5L40 -7", null, 2.5);
  else for (const x of [-28, 25]) oval13(g2, x + look * 5, x < 0 ? 0 : -6, 3.2, 4, shinPaint.black);
  if (talk) oval13(g2, -6, 68, 16, 4 + talk * 9, shinPaint.mouth, -0.1, ink16);
  else line7(g2, smile ? "M-27 64Q-3 78 23 57Q10 89 -3 83Q-18 81 -27 64Z" : "M-24 64Q-8 71 13 61", smile ? shinPaint.mouth : null, 2.5);
  line7(g2, "M-82 -57L-87 -113Q-66 -141 37 -135L68 -79Z", "#79aba3");
  line7(g2, "M-59 -60Q-59 -131 8 -136L43 -134L72 -67Z", "#a5cec0");
  line7(g2, "M-85 -57Q-20 -100 64 -76Q119 -66 133 -46Q35 -71 -16 -52Q-53 -42 -85 -57Z", "#7ea89c");
  g2.restore();
}
function arm2(g2, x, y, lean = 0) {
  const shoulder3 = 718 - lean, top2 = 233 + lean * 0.27;
  const ex = lerp3(shoulder3, x, 0.46) - 43 * clamp15((x - 335) / 305);
  const ey = lerp3(top2, y, 0.43) + clamp15(121 - abs8(x - shoulder3) * 0.31, 14, 65);
  const pts = [[shoulder3, top2], [ex, ey], [x, y]];
  poly(g2, pts, ink16, 42);
  poly(g2, pts, flesh, 37);
  at4(g2, shoulder3, top2, Math.atan2(ey - top2, ex - shoulder3));
  line7(g2, "M-14 -43Q40 -56 83 -36L72 31L-13 36", coat, 2.5);
  line7(g2, "M67 -31L60 24", null, 1.8, "#4c7860");
  g2.restore();
}
function chest(g2, m, u) {
  at4(g2, 96, 298, -0.028);
  line7(g2, "M-125 -63H85L113 26L95 121L-135 135Z", "#a57448", 3);
  line7(g2, "M-132 -66L75 -70L113 22L-145 30Z", "#e2c48d", 2.8);
  line7(g2, "M-124 -56L66 -60L93 11L-125 18Z", "#6ca7a5");
  line7(g2, "M-129 -43L69 -47L92 9L-122 18Z", "#95ded1", 1.5, "#467170");
  for (let i = 0; i < 3; i++) {
    at4(g2, i % 2 * 88 - 53, -35 + 32 * (i >> 1), 0, 0.91);
    curd(g2, 0, 0, 76, 22);
    g2.restore();
  }
  if (u < 0) curd(g2, 34, -4, 69, 21);
  for (let i = 0; i < 4; i++) {
    at4(g2, -63 + i * 26, -4 - 24 * (i % 2) + sin10(m.t * 4 + i) * 2);
    line7(g2, "M-21 0L-2 -1M5 1L14 1", null, 2.1, "#e8fff3");
    g2.restore();
  }
  line7(g2, "M-135 39L107 31M-135 82L100 77", null, 2, "#694229");
  line7(g2, "M63 23L85 22L76 122L55 123Z", "#898462");
  for (const y of [38, 104]) oval13(g2, 75 - y * 0.1, y, 4, 4, "#cbcaa9", 0, ink16);
  at4(g2, 28, -100, 0.065);
  line7(g2, "M-57 6V57L69 54L50 -18Z", "#805337");
  line7(g2, "M-95 -35L58 -38L60 34L-97 32Z", "#fff5d5", 2.3);
  line7(g2, "M-88 -28L51 -31L52 27L-90 25Z", null, 1.35, "#df9276");
  line7(g2, "M-77 -7L-66 -17V13M-74 14H-59 M-51 -3C-49 -24 -29 -22 -30 -3C-31 17 -54 25 -51 -3 M-20 -3C-18 -24 1 -22 1 -3C0 17 -23 25 -20 -3 M12 13V-13L38 -14L39 14L33 12 M12 1L37 0 M25 -13V0", null, 4.2, "#ad4234");
  g2.restore();
  g2.restore();
}
function glint2(g2, x, y, t) {
  const q = sin10(t * 4.3);
  at4(g2, x, y + 4 * q, 0, 1 + 0.07 * q);
  const d = "M-13 -13L0 -6L14 -14L13 -5L1 5L-13 -4Z";
  line7(g2, d, "#ffd276", 7, "#fff8db");
  line7(g2, d, "#fbb744", 2.4);
  g2.restore();
}
function pointToBasin(g2, x, y, lean) {
  arm2(g2, x + 31, y - 12, lean);
  at4(g2, x, y, 0.05);
  line7(g2, "M39 -32L-4 -33Q-19 -34 -27 -17L-44 29Q-46 43 -32 40L-11 6Q-4 22 8 15Q23 22 29 9L43 3", flesh, 2.6);
  line7(g2, "M-10 6L-6 -6M8 15L13 0M28 9L29 -2", null, 1.9, "#905643");
  line7(g2, "M-22 -15Q-18 -25 -7 -20L10 -13Q14 -3 4 -2L-8 -5", flesh, 2.1);
  g2.restore();
}
function palm(g2, x, y, grip2, lean) {
  arm2(g2, x + 36, y, lean);
  at4(g2, x, y, -0.11);
  if (grip2) {
    line7(g2, "M49 -19L10 -21Q-17 -34 -31 -4L-28 12Q-12 26 17 21L43 21", flesh, 2.6);
    line7(g2, "M-31 -4Q-48 -4 -48 8Q-48 18 -36 16L-12 12Q7 14 8 4", flesh, 2.4);
  } else {
    line7(g2, "M45 -20L17 -24Q-4 -52 -21 -47Q-30 -43 -20 -29L-10 -22L-54 -25Q-70 -24 -61 -13Q-78 -8 -64 1Q-72 9 -53 15Q-55 24 -39 27L-9 32Q15 36 46 16", flesh, 2.6);
    line7(g2, "M-61 -13L-28 -9 M-64 1L-32 4 M-53 15L-30 16 M12 -12Q-1 -2 4 11", null, 1.8, "#905643");
  }
  g2.restore();
}
function coin2(g2, x, y, w, turn) {
  at4(g2, x, y, turn, w / 50);
  oval13(g2, 0, 2, 25, 25, "#828e8c", 0, ink16, 2);
  oval13(g2, 0, 0, 25, 25, "#b9c7c1", 0, ink16, 1.5);
  oval13(g2, 0, 0, 21, 21, "#eff0df", 0, "#6e7e81", 1.2);
  line7(g2, "M-18 -5L-14 -9V8M-17 8H-11M-8 0C-8 -12 2 -12 2 0C2 12 -8 12 -8 0M6 0C6 -12 16 -12 16 0C16 12 6 12 6 0 M-9 13Q1 16 10 12", null, 2.1, "#464749");
  line7(g2, "M-17 -15L-13 -18 M-10 -19L-7 -20", null, 2.2, "#fff");
  g2.restore();
}
function pay(g2, m, travel2, hx, hy, withdraw) {
  const hand6 = travel2;
  const x = lerp3(315, hx, travel2), y = lerp3(388, hy - 8, travel2) - 35 * sin10(PI9 * travel2);
  const dx = lerp3(315, hx - 29, hand6) - 50 * withdraw;
  const dy = lerp3(388, hy + 4, hand6) - 35 * sin10(PI9 * hand6) + 34 * ease6((travel2 - 0.9) / 0.1) + 300 * withdraw;
  at4(g2, dx, dy, -0.04 + hand6 * 0.4);
  line7(g2, "M-48 36Q-47 -30 -25 -15L22 18Q42 28 7 78L-6 341L-149 334L-54 86Z", shinPaint.skin, 2.6);
  line7(g2, "M-126 165L30 193L10 338L-164 333Z", shinPaint.red, 2.8);
  g2.restore();
  if (!m.paid) coin2(g2, x, y, 66 - 21 * travel2, 0.12 * sin10(m.t * 2) - 0.5 * travel2);
  at4(g2, dx, dy, -0.04 + hand6 * 0.4);
  line7(g2, "M-49 35Q-47 3 -19 3L0 7Q8 15 -3 21L-14 23Q-7 28 -14 36 M7 21Q29 7 31 17Q48 20 31 38L20 51Q16 58 8 54Q0 55 -6 48Q-16 40 7 21", shinPaint.skin, 2.5);
  line7(g2, "M29 18L4 39M32 33L15 48", null, 1.8, shinPaint.lid);
  g2.restore();
}
function littleGrip(g2, d, offset) {
  g2.save();
  g2.scale(d, 1);
  g2.translate(0, offset);
  line7(g2, "M123 -25 Q158 -20 179 32L286 327L150 343L126 46L115 8Z", shinPaint.skin, 2.7);
  line7(g2, "M118 101L212 78L327 325L119 329Z", shinPaint.red, 2.5);
  line7(g2, "M133 -2Q114 1 105 -18L98 -29Q96 -39 112 -34L124 -25Q110 -53 128 -54Q143 -61 150 -43Q163 -39 161 -22Q171 -9 153 6", shinPaint.skin, 2.7);
  line7(g2, "M124 -25L132 -15M147 -43L138 -38M161 -23L151 -20", null, 1.8, shinPaint.lid);
  g2.restore();
}
function draw2(g2, m) {
  const { t, stage, age: a } = m;
  const moving = stage === "coin" || stage === "basin";
  const move = moving ? ease6(a / 0.47) : 0;
  const leaving = ["carry", "step", "walk", "stop", "done"].includes(stage);
  const loading = stage === "fill";
  const u = loading ? a : leaving || stage === "take" ? 3.2 : -1;
  const reach = stage === "carry" ? ease6((a - 0.14) / 0.46) : leaving ? 1 : 0;
  const extend = stage === "basin" ? move : m.basin ? 1 : 0;
  const slide = ease6((u - 2.25) / 0.78);
  const dipTime = stage === "carry" ? max10(0, a - 0.44) : 0;
  const sag = 42 * Math.exp(-6 * dipTime) * sin10(dipTime * 13);
  const x = lerp3(602, 534, extend) - 35 * slide - 16 * reach + m.offset;
  const y = lerp3(412 + 2 * sin10(t * 2), 342, extend) - 22 * sin10(PI9 * extend) + 27 * slide + 31 * reach + sag - 24 * sin10(reach * PI9) + (stage === "walk" ? 6 * sin10(a * 15) : 0);
  const k = 0.96 - 0.18 * extend + 0.09 * slide + 0.14 * reach;
  const serving = u >= 0 && u < 2.26;
  const pulling = stage === "coin" ? sin10(PI9 * ease6((a - 0.47) / 0.29)) : 0;
  const waiting = stage === "offer" ? ease6(a / 0.27) : moving ? 1 - ease6(a / 0.32) : 0;
  const catchLip = stage === "basin" ? ease6((a - 0.07) / 0.35) * (1 - ease6((a - 0.49) / 0.28)) : 0;
  const point3 = waiting * Number(m.paid && !m.basin);
  const ask = waiting * Number(!m.paid && m.basin);
  const push = slide * (1 - reach);
  const ready = loading ? ease6((u - 2.26) / 0.13) * (1 - slide) : 0;
  const px = 526 + pulling * 95 + push * 101 + reach * 189 + ready * 106 + 108 * point3 - 97 * ask + 60 * catchLip;
  const py = 227 + 4 * sin10(3 * t) - pulling * 33 + push * 97 + reach * 52 + ready * 72 + (33 + 9 * sin10(a * 6)) * point3 + 43 * ask + 61 * catchLip;
  const spoon = ease6((u - 0.34) / 1.18), dip = ease6((u - 1.41) / 0.58), withdraw = ease6((u - 1.95) / 0.38);
  const sx = 132 + spoon * 403 + withdraw * 76, sy = 303 - 118 * sin10(PI9 * spoon) - 84 * spoon + 101 * dip - 41 * withdraw;
  const lean = 216 * ease6((u + 1e-3) / 0.28) * (1 - spoon) + 30 * ask + 14 * point3 + 18 * catchLip;
  estate(g2, m);
  seller(g2, t, m.basin && m.paid && !serving, serving ? -1 : m.basin && !m.paid ? -1.1 : point3 ? -0.7 : -0.3, m.r.speaking?.("vendor"), lean);
  counter(g2, 287);
  chest(g2, m, u);
  at4(g2, 329, 298);
  oval13(g2, 0, 0, 33, 8, "#6c7871", 0, ink16);
  line7(g2, "M-14 -2L-14 -66Q-14 -113 24 -113L122 -113Q146 -113 146 -86L146 -59L124 -59L124 -78Q124 -90 108 -90L27 -90Q11 -90 11 -67L11 -2Z", "#98afb1", 2.3);
  line7(g2, "M-7 -7L-7 -75Q-7 -106 24 -106L117 -106M139 -80L139 -62", null, 3.7, "#d6edda");
  line7(g2, "M-17 -45L15 -45L15 -32L-16 -32Z M119 -66H150V-56H119Z", "#586e73", 2);
  oval13(g2, 0, -77, 15, 14, "#96533a", 0, ink16);
  at4(g2, 0, -77, ease6((u - 0.07) / 0.2) * 1.4 - ease6((u - 1.02) / 0.2) * 1.4);
  line7(g2, "M-28 -9L-17 -10L0 -5L24 -11L29 7L18 10L0 6L-28 10Z", "#c8423b", 2.2);
  oval13(g2, 0, 0, 4, 4, "#dad5a8", 0, ink16, 1.6);
  g2.restore();
  g2.restore();
  if (serving) {
    const approach2 = ease6(u / 0.28);
    const h = lerp3(px + 36, sx + 114, approach2), b = lerp3(py, sy - 63, approach2);
    arm2(g2, h, b, lean);
    at4(g2, sx, sy, 0.045 * sin10(t * 5));
    line7(g2, "M21 -20L128 -81L141 -66L45 2Z", "#b8784b", 2.3);
    line7(g2, "M-68 -17L45 -24L64 -14L68 6L-56 18L-68 5Z", "#d9b775");
    line7(g2, "M-67 4L60 -7", null, 1.9, "#83512a");
    at4(g2, h - sx, b - sy, 0.99, 0.85);
    hand4(g2);
    g2.restore();
    if (u < 1.95) {
      if (u < 1.29) curd(g2, 0, -21, 101, 36, true);
      for (let j = 0; j < 3; j++) {
        const f = (u * 2.3 + j * 0.36) % 1;
        if (spoon < 0.98) oval13(g2, -40 + 33 * j, 8 + 65 * f, 2.5, 4.5, "#b8f7ec", 0.05, "#489896", 1.2);
      }
    }
    g2.restore();
  } else {
    if (point3 > 0.38) pointToBasin(g2, px, py, lean);
    else palm(g2, px, py, slide > 0.1 || pulling > 0.5 || ready > 0.1 || catchLip > 0.5, lean);
    if (stage === "coin" && move === 1 && a < 0.56) coin2(g2, px, py - 9, 44, -0.42);
  }
  oval13(g2, x + 7, 412 - 10 * extend + 31 * slide + 30 * reach, 136 * k, 18 * k, "#533a2440");
  at4(g2, x, y, m.water.level * 0.033, k);
  drawBasin(g2, 0, 0, 284, { full: u >= 1.95, slosh: m.water.level, curd: m.water.curd, danger: m.spray || 0, t });
  if (u >= 0 && u < 1.95) {
    const f = ease6((u - 0.39) / 0.88);
    g2.save();
    g2.beginPath();
    g2.ellipse(0, -32, 131, 39, 0, 0, 2 * PI9);
    g2.clip();
    g2.globalAlpha = clamp15(f * 8);
    oval13(g2, 0, 13 - 37 * f, 131, 32, "#9ceade", 0, "#448c8e", 2);
    for (let i = 0; i < 2; i++) {
      const v = (t * 2 + i * 0.5) % 1;
      oval13(g2, -83, -1 - 20 * f, 10 + 43 * v, 4 + 9 * v, null, 0, "#e5fff1", 2.8 - 1.8 * v);
    }
    g2.restore();
  }
  if (leaving || !m.basin || stage === "basin" && a < 0.74) {
    const slip = stage === "basin" ? ease6((a - 0.47) / 0.27) : stage === "carry" ? 1 - ease6(a / 0.24) : 0;
    littleGrip(g2, 1, 305 * slip);
  }
  if (leaving) littleGrip(g2, -1, stage === "carry" ? 301 * (1 - ease6(a / 0.24)) : 0);
  g2.restore();
  if (loading && u >= 1.29 && u < 1.95) {
    at4(g2, sx, sy, 0.045 * sin10(t * 5));
    curd(g2, 0, -21, 101, 36, true);
    g2.restore();
  }
  if (loading && u >= 1.95 && u < 2.54) {
    const age = (u - 1.95) / 0.59;
    g2.save();
    g2.globalAlpha = 1 - age;
    for (const sign2 of [-1, 1]) {
      const dx = x + sign2 * (49 + 48 * age), dy = y - 34 + 18 * age - 55 * sin10(age * PI9);
      oval13(g2, dx, dy, 4, 7, "#ccfff5", 0.54 * sign2, "#418887", 1.5);
      oval13(g2, dx + 13 * sign2, dy + 14, 2, 3, "#ccfff5");
    }
    g2.restore();
  }
  if (loading && u > 0.14 && u < 1.46) {
    const flow = clamp15((u - 0.14) / 0.29), tail = clamp15((u - 1.17) / 0.29);
    const spout = 464, top2 = 240, btm = y - 17;
    const y1 = lerp3(top2, btm, tail), y2 = lerp3(top2, btm, flow);
    poly(g2, [[spout - 1, y1], [spout, y2]], "#438992", 12);
    poly(g2, [[spout - 1, y1], [spout, y2]], "#a3eee8", 8);
  }
  if (!m.paid || stage === "coin" && a < 0.71) pay(g2, m, stage === "coin" ? move : 0, stage === "coin" && a > 0.47 ? 526 : px, py, ease6((a - 0.47) / 0.24) * (stage === "coin" ? 1 : 0));
  if (stage === "offer") {
    if (!m.paid) glint2(g2, 315, 327, t);
    if (!m.basin && !m.paid) glint2(g2, 602, 308, t + 0.31);
    if (m.basin && !m.paid && a < 1.1) {
      at4(g2, 727, 147);
      line7(g2, "M-4 -11L-17 -29M-14 3L-37 -6M-13 14L-31 25", null, 4, "#fff6c5");
      g2.restore();
    }
  } else if (stage === "take") {
    for (const side of [-1, 1]) glint2(g2, x + side * 105, y - 84, t);
  }
}
var Order = class {
  constructor(r, saved) {
    this.r = r;
    this.t = 0;
    this.age = 0;
    this.offset = 0;
    this.velocity = 0;
    this.held = false;
    this.water = new Water();
    const s = saved?.version === 15 || saved?.version === 16 ? saved : null;
    this.paid = !!(r.flags.paid || s?.paid || r.step === "take");
    this.basin = !!(s?.basin || r.step === "pay" || r.step === "take");
    if (this.paid) r.flags.paid = true;
    this.stage = this.paid && this.basin ? s?.stopped ? "done" : s?.held ? "step" : s?.filled ? "take" : "fill" : "offer";
    if (this.stage === "fill") {
      if (!s && saved?.phase >= 2) this.stage = "take";
      else if (Number.isFinite(s?.pourAt)) this.age = clamp15(s.pourAt, 0, 3.05);
    }
    if (!saved && !this.paid && !this.basin) r.cue("welcome");
  }
  save() {
    return {
      version: 15,
      paid: this.paid,
      basin: this.basin,
      filled: this.progress >= 0.62,
      pourAt: this.stage === "fill" ? this.age : 0,
      held: this.progress >= 0.74,
      stopped: this.progress >= 0.9
    };
  }
  get progress() {
    if (this.stage === "done") return 1;
    if (this.stage === "stop") return 0.9 + 0.1 * clamp15(this.age / 0.76);
    if (this.stage === "step" || this.stage === "walk") return 0.86;
    if (this.stage === "carry") return 0.74 + 0.12 * clamp15(this.age / 0.85);
    if (this.stage === "take") return 0.62;
    if (this.stage === "fill") return 0.36 + 0.26 * clamp15(this.age / 3.05);
    return 0.18 * (Number(this.paid) + Number(this.basin));
  }
  get label() {
    if (this.stage === "offer") return this.paid ? "遞盆" : "畀錢";
    if (this.stage === "coin" || this.stage === "basin" || this.stage === "fill") return "等一等";
    return this.stage === "step" ? "起步" : this.stage === "walk" ? "收步" : this.stage === "stop" ? "企穩" : "接穩";
  }
  get task() {
    if (this.stage === "offer") {
      if (this.basin) return "還欠一百日圓，點硬幣";
      if (this.paid) return "錢收好了，再遞空盆";
      return this.age < 3.5 ? "先遞硬幣，還是空盆？" : "點物件，或按 ← 遞錢、→ 遞盆";
    }
    if (this.stage === "coin" || this.stage === "basin") return this.stage === "coin" ? "一百日圓，剛剛好" : "把空盆放在檔口";
    if (this.stage === "fill") return "看着豆腐滑進盆裏";
    if (this.stage === "take") return "點盆沿，雙手接穩";
    if (this.stage === "step") return "輕推再鬆手，或點一下試走";
    if (this.stage === "carry") return "原來盛了水這麼重";
    if (this.stage === "walk") return this.automatic ? "再點一下，提早收步" : "鬆手停步，留意盆裏的水";
    return this.gentle ? "輕輕收步，水也穩了" : "腳停了，水還會向前晃";
  }
  get sub() {
    const v = this.r.speech;
    if (v?.text && v.subEnd > this.r.t) return v.text;
    if (this.stage === "offer" && this.age < 2.3) {
      if (this.basin && !this.paid) return "咦，原來唔可以用個盆換豆腐？";
      if (this.paid && !this.basin) return "差啲要用隻手裝豆腐添！";
    }
    if (this.stage === "step" && this.age < 1.7) return "豆腐呀，你唔好心急過我啦！";
    return "";
  }
  get target() {
    if (this.stage === "offer") return this.paid ? [602, 405] : [315, 390];
    return [499, 350];
  }
  get point() {
    if (this.stage === "offer" && !this.paid) return [420, 390];
    return ["offer", "take", "step"].includes(this.stage) ? [444, 390] : this.target;
  }
  get phase() {
    return this.stage === "offer" ? 0 : 1;
  }
  setStage(stage) {
    this.stage = stage;
    this.age = 0;
  }
  offer(item) {
    if (this.stage !== item && ["coin", "basin"].includes(this.stage) && this.age > 0.16) {
      this.next = item;
      return;
    }
    if (this.stage !== "offer" || item === "coin" && this.paid || item === "basin" && this.basin) return;
    this.setStage(item);
  }
  take() {
    if (this.stage !== "take") return;
    this.setStage("carry");
    this.r.save?.();
  }
  walk(sign2 = 1, automatic = true) {
    if (this.stage !== "step") return;
    this.walkSign = sign2;
    this.automatic = automatic;
    this.setStage("walk");
    this.r.sound("step");
  }
  answer() {
    if (this.stage === "offer") this.offer(this.paid ? "basin" : "coin");
    else if (this.stage === "coin" || this.stage === "basin") this.offer(this.stage === "coin" ? "basin" : "coin");
    else if (this.stage === "take") this.take();
    else if (this.stage === "step") this.walk();
    else if (this.stage === "walk" && this.age > 0.08) this.brake = true;
  }
  tap(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (["offer", "coin", "basin"].includes(this.stage)) {
      if (!this.paid && (hypot7(x - 315, y - 390) < 101 || x < 198 && y > 146 && y < 256)) this.offer("coin");
      else if (!this.basin && abs8(x - 602) < 165 && y >= 243 && y < 510) this.offer("basin");
      else if (this.basin && !this.paid && hypot7(x - 429, y - 270) < 76) this.offer("coin");
      else if (hypot7(x - 526, y - 227) < 88) this.answer();
    } else if (this.stage === "take" && abs8(x - 499) < 170 && abs8(y - 350) < 118) this.take();
    else if (this.stage === "step") this.walk(x < 462 ? -1 : 1);
    else if (this.stage === "walk" && this.age > 0.08) this.brake = true;
  }
  tick(dt, x = 0, y = 0) {
    if (!(dt > 0) || !Number.isFinite(dt)) return false;
    if (this.stage === "done") return true;
    this.spray = max10(0, (this.spray || 0) - dt * 1.7);
    const held2 = hypot7(x, y) > 0.22, fresh = held2 && !this.held;
    this.held = held2;
    if (fresh) {
      if (this.stage === "offer") this.offer(this.basin || !this.paid && x <= 0 ? "coin" : "basin");
      else if (this.stage === "take") this.take();
      else if (this.stage === "step") this.walk(x < 0 ? -1 : 1, false);
    }
    const before2 = this.age;
    this.t += dt;
    this.age += dt;
    const hits = (t) => before2 < t && this.age >= t;
    if (this.stage === "coin" || this.stage === "basin") {
      if (hits(0.47)) {
        if (this.stage === "coin") {
          this.paid = this.r.flags.paid = true;
          this.r.cue("coin");
          this.r.audio?.phrase?.("paid");
        } else {
          this.basin = true;
          this.r.cue("clink");
        }
        this.r.save?.();
      }
      if (hits(0.77)) {
        this.setStage(this.basin && this.paid ? "fill" : "offer");
        if (this.next) {
          this.offer(this.next);
          this.next = null;
        }
      }
    } else if (this.stage === "fill") {
      if (hits(0.15)) this.r.cue("pour");
      if (hits(1.95)) {
        this.r.cue("droplets");
        this.water.impulse(6);
      }
      if (hits(1.99)) this.r.cue("take");
      if (hits(3.05)) {
        this.setStage("take");
        this.r.save?.();
      }
    } else if (this.stage === "carry") {
      if (hits(0.46)) {
        this.water.impulse(-9, 2);
        this.r.cue("place");
      }
      if (hits(0.85)) {
        this.setStage("step");
        this.r.save?.();
      }
    } else if (this.stage === "walk") {
      const rate = this.automatic ? clamp15(this.age / 0.27, 0.2, 1) : clamp15(hypot7(x, y));
      const moving = !this.brake && (this.automatic ? this.age < 0.49 : held2 && this.age < 0.78);
      if (!this.automatic && abs8(x) > 0.2) this.walkSign = Math.sign(x);
      this.velocity = moving ? this.walkSign * rate * 400 : 0;
      this.offset += this.velocity * 0.37 * dt;
      if (!moving) {
        this.r.sound("step");
        this.setStage("stop");
        this.gentle = abs8(this.water.prevX) <= 0.54 && abs8(this.water.level) < 0.45;
        if (!this.gentle) {
          this.r.cue("drip");
          this.spray = 1;
        }
      }
    } else if (this.stage === "stop" && hits(0.76)) {
      this.setStage("done");
      return true;
    }
    this.water.grace = 1;
    this.water.tick(dt, { vx: this.velocity, vy: 0 });
    return false;
  }
  render(g2) {
    g2.save();
    g2.lineJoin = "round";
    g2.lineCap = "round";
    draw2(g2, this);
    g2.restore();
  }
};
function vendor2(r, saved) {
  return new Order(r, saved);
}

// map12.js
var { sin: sin11, cos: cos10, abs: abs9, PI: PI10, hypot: hypot8, min: min11, max: max11 } = Math;
var brown2 = "#503532";
var dark2 = "#344454";
var paper4 = "#fff4ca";
var color = ["#e97553", "#edb756", "#559ba3", "#8c9abb", "#e18787"];
var rows = ["1010111", "1111101", "0111011", "1101110", "11011101", "10100111", "01111011"];
var origin = 24;
var box2 = 7;
var shirt = 30;
var X = (i) => 162 + i % 8 * 91;
var Y = (i) => 145 + Math.floor(i / 8) * 84;
var graph = Array.from({ length: 32 }, () => []);
function join(a, b) {
  graph[a].push(b);
  graph[b].push(a);
}
for (let i = 0; i < 32; i++) {
  if (rows[Math.floor(i / 8)][i % 8] === "1") join(i, i + 1);
  if (i < 24 && rows[4 + Math.floor(i / 8)][i % 8] === "1") join(i, i + 8);
}
function from(n) {
  const steps = Array(32).fill(Infinity), q = [n];
  steps[n] = 0;
  for (const a of q) for (const b of graph[a]) if (steps[b] === Infinity) {
    steps[b] = steps[a] + 1;
    q.push(b);
  }
  return steps;
}
var distances = graph.map((_, i) => from(i));
var lengths2 = [distances[box2][origin], distances[shirt][origin]];
var stride = 0.78;
function path5(g2, p2, c, w = 0, b = brown2) {
  g2.beginPath();
  g2.moveTo(p2[0], p2[1]);
  for (let i = 2; i < p2.length; i += 2) g2.lineTo(p2[i], p2[i + 1]);
  if (c) {
    g2.closePath();
    g2.fillStyle = c;
    g2.fill();
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = b;
    g2.stroke();
  }
}
function rect3(g2, x, y, w, h, c, b = brown2, d = 1.4) {
  g2.fillStyle = c;
  g2.fillRect(x, y, w, h);
  if (b) {
    g2.strokeStyle = b;
    g2.lineWidth = d;
    g2.strokeRect(x, y, w, h);
  }
}
function tree(g2, x, y, size = 1) {
  g2.save();
  g2.translate(x, y);
  g2.scale(size, size);
  ellipse(g2, 3, 3, 13, 4, "#3e71574a");
  rect3(g2, -2, -15, 4, 15, "#bc8050");
  ellipse(g2, 0, -16, 12, 11, "#5ca778", "#32644f");
  ellipse(g2, -2, -21, 9, 8, "#91cd75");
  ellipse(g2, -5, -23, 3, 2, "#d2e986");
  g2.restore();
}
function house2(g2, x, y, i, h = 1) {
  g2.save();
  g2.translate(x, y);
  g2.scale(h, h);
  rect3(g2, -18, -26, 36, 26, "#ffedbd");
  rect3(g2, 3, -17, 10, 17, "#bd855c");
  rect3(g2, -13, -16, 10, 10, "#97cfdd");
  path5(g2, [-23, -24, -11, -39, 11, -39, 23, -24], color[i % 5], 1.45);
  path5(g2, [-18, -25, -9, -36, 9, -36], null, 1.4, "#ffe8a3");
  g2.restore();
}
function landmark(g2, x, y, t, alley) {
  g2.save();
  g2.translate(x, y);
  if (alley) {
    house2(g2, 0, 7, 0, 1.6);
    path5(g2, [-38, -44, 34, -42], null, 2.3, brown2);
    g2.translate(0, -43);
    g2.rotate(0.09 * sin11(t * 3));
    g2.translate(0, 43);
    path5(g2, [-11, -43, 10, -43, 21, -32, 14, -27, 10, -32, 10, -12, -10, -12, -10, -32, -15, -27, -22, -32], "#ffde42", 2);
  } else {
    rect3(g2, -30, -32, 60, 40, "#bbd6d5");
    rect3(g2, -20, -42, 40, 34, "#d53d39");
    path5(g2, [-26, -40, 0, -56, 25, -40], "#ee6250", 2);
    rect3(g2, -13, -36, 26, 5, dark2);
    rect3(g2, -6, -26, 12, 6, paper4, false);
  }
  g2.restore();
}
function landscape(g2, t) {
  g2.fillStyle = "#c5e0da";
  g2.fillRect(0, 0, 960, 540);
  for (let i = 0; i < 54; i++) {
    const x = 13 + i % 9 * 107 + i % 3 * 9, y = 68 + Math.floor(i / 9) * 90;
    if (i % 4 === 2) tree(g2, x, y, 0.7);
  }
  for (let i = 0; i < 27; i++) {
    const x = 117 + i % 9 * 91, y = 192 + Math.floor(i / 9) * 91;
    if (i % 6 === 0) {
      tree(g2, x + 14, y, 1.15);
      tree(g2, x - 13, y + 6, 0.94);
    } else if (i % 5 === 2) {
      rect3(g2, x - 24, y - 34, 51, 42, "#90c681", "#458955");
      tree(g2, x, y + 2, 1.2);
    } else {
      house2(g2, x, y, i * 3 + 2, 0.91);
      if (i % 2) tree(g2, x - 22, y + 7, 0.74);
    }
  }
  {
    for (let i = 0; i < 37; i++) rect3(g2, i * 27, 246, 10, 40, "#ad805f", brown2, 1);
    rect3(g2, 0, 250, 960, 4, "#959aa2");
    rect3(g2, 0, 278, 960, 4, "#959aa2");
  }
  for (const [c, w] of [[dark2, 32], ["#f7ebc5", 27]]) {
    for (let i = 0; i < 32; i++) for (const j of graph[i]) if (i < j) path5(g2, [X(i), Y(i), X(j), Y(j)], null, w, c);
  }
  {
    const x = t * 77 % 1600 - 350;
    for (let i = 0; i < 3; i++) {
      rect3(g2, x + 109 * i, 244, 104, 40, "#f4ca4e");
      rect3(g2, x + 109 * i, 275, 104, 5, "#c94c3d", null);
      for (let j = 0; j < 5; j++) rect3(g2, x + 109 * i + 6 + 19 * j, 253, 15, 13, "#a5cfe3");
    }
  }
  for (let i = 0; i < 32; i++) if (graph[i].length) {
    ellipse(g2, X(i), Y(i), 6, 6, "#ead4a7");
  }
  landmark(g2, X(box2), Y(box2), t, false);
  landmark(g2, X(shirt), Y(shirt), t, true);
}
function valid(i) {
  return Number.isInteger(i) && i >= 0 && i < 32;
}
function mapWalk(r, saved) {
  const alley = r.flags.road === "alley", a = new Acting(1);
  const goal = alley ? shirt : box2, wrong = alley ? box2 : shirt, dist2 = distances[goal];
  const restore = saved?.s === 2 && valid(saved.node);
  let node = restore ? saved.node : origin;
  let history = restore && Array.isArray(saved.history) ? saved.history.filter(valid).slice(-48) : [node];
  if (history.at(-1) !== node) history = [node];
  let next = -1, u = 0, t = 0, line8 = "", until = 0, help = 0, route2 = -1, stop2 = false, foot2 = 0;
  let previous = history.at(-2) ?? -1, asked = false, facing = 2, sidestep = 0;
  if (restore && graph[node].includes(saved.next) && Number.isFinite(saved.u)) {
    step(saved.next);
    u = clamp14(saved.u, 0, 1);
  }
  function best(dest = goal) {
    const d = distances[dest];
    return graph[node].reduce((a2, b) => d[a2] < d[b] ? a2 : b);
  }
  function cue(v) {
    line8 = v;
    until = t + 2.1;
  }
  function direct(x, y) {
    const v = abs9(x) > abs9(y) ? Math.sign(x) : 8 * Math.sign(y);
    if (graph[node].includes(node + v)) {
      step(node + v);
      return true;
    }
    return false;
  }
  function step(b) {
    next = b;
    u = 0;
    stop2 = false;
    facing = X(b) < X(node) ? -2 : X(b) > X(node) ? 2 : Y(b) < Y(node) ? 4 : 0;
  }
  function travelTo(id) {
    route2 = id;
    stop2 = id === node && next < 0;
    if (stop2) route2 = -1;
    else if (next < 0) step(best(id));
  }
  function to(x, y) {
    if (!Number.isFinite(x + y)) return;
    for (const i of [box2, shirt]) {
      if (hypot8(x - X(i), y - Y(i) + 17) < 47) {
        travelTo(i);
        return;
      }
    }
    const px = X(node) + ((next < 0 ? X(node) : X(next)) - X(node)) * u;
    const py = Y(node) + ((next < 0 ? Y(node) : Y(next)) - Y(node)) * u;
    if (hypot8(x - px, y - py) < 40) {
      route2 = -1;
      stop2 = true;
      return;
    }
    const near = graph.findIndex((_, i) => hypot8(x - X(i), y - Y(i)) < 44);
    if (near >= 0) {
      travelTo(near);
      return;
    }
    if (next < 0) {
      route2 = -1;
      direct(x - X(node), y - Y(node));
    }
  }
  return {
    get task() {
      if (route2 >= 0) return "跟着橙線走，點自己可停步";
      if (node === wrong) return alley ? "街坊指向晾黃衫的露台" : "街坊指向紅色信箱";
      return alley ? "點晾黃衫的露台，或推桿認路" : "點紅色信箱，或推桿認路";
    },
    get label() {
      return route2 === goal ? "停步" : "問路";
    },
    get sub() {
      return t < until ? line8 : "";
    },
    get progress() {
      return clamp14(1 - (dist2[node] + (next < 0 ? 0 : u * (dist2[next] - dist2[node]))) / dist2[origin], 0, 1);
    },
    get h() {
      return 64;
    },
    get screenX() {
      return X(node) + ((next < 0 ? X(node) : X(next)) - X(node)) * u;
    },
    get screenY() {
      return Y(node) + ((next < 0 ? Y(node) : Y(next)) - Y(node)) * u;
    },
    get target() {
      return node === goal ? null : best();
    },
    get moving() {
      return next >= 0;
    },
    get start() {
      return node;
    },
    save() {
      return { s: 2, node, next, u, history: history.slice(-48) };
    },
    answer() {
      if (route2 === goal) {
        route2 = -1;
        stop2 = true;
        return;
      }
      help = t + 4;
      if (!asked) {
        r.cue("bell");
        asked = true;
      }
      cue(alley ? "睇到件黃衫喇！" : "紅色信箱就喺嗰邊！");
      travelTo(goal);
    },
    tap: to,
    drag: to,
    tick(dt, x = 0, y = 0) {
      if (node === goal) return true;
      if (!(dt > 0)) return false;
      t += dt;
      const held2 = hypot8(x, y) > 0.18;
      if (held2) {
        route2 = -1;
        stop2 = false;
      }
      if (next < 0) {
        if (route2 === node) {
          route2 = -1;
          stop2 = true;
        }
        if (route2 >= 0) step(best(route2));
        else if (!held2 || !direct(x, y)) {
          const exits = graph[node].filter((i) => i !== previous);
          if (!stop2 && previous >= 0 && exits.length === 1) step(exits[0]);
          else if (held2 && help < t - 0.3) {
            help = t + 1.23;
            cue("呢度行唔通，試吓另一邊。");
          }
        }
      }
      if (next < 0) return false;
      const was = foot2;
      u = min11(1, u + dt / stride);
      foot2 += dt / stride * 3;
      if (Math.floor(foot2) !== Math.floor(was)) r.sound("step");
      if (u < 1) return false;
      if (dist2[node] < dist2[next]) help = t + 2;
      previous = node;
      node = next;
      next = -1;
      u = 0;
      history.push(node);
      if (history.length > 48) history.shift();
      if (node === wrong) {
        help = t + 5;
        sidestep = t + 3;
        r.sound("paper");
        cue(alley ? "「落返下面，睇吓邊間晾衫。」" : "「向上行，信箱喺門口。」");
      }
      if (node === goal) {
        r.cue("bell");
        return true;
      }
      if (route2 === node) {
        route2 = -1;
        stop2 = node === wrong;
      }
      return false;
    },
    render(g2) {
      landscape(g2, t);
      const i = next < 0 ? node : next;
      const x = this.screenX, y = this.screenY;
      const points = history.flatMap((k) => [X(k), Y(k)]);
      path5(g2, [...points, x, y], null, 4, "#af805d");
      if (route2 >= 0 && route2 !== i) {
        const pathPoints = [x, y, X(i), Y(i)], d = distances[route2];
        let n = i;
        while (n !== route2) {
          n = graph[n].find((j) => d[j] < d[n]);
          pathPoints.push(X(n), Y(n));
        }
        g2.save();
        g2.setLineDash([8, 8]);
        g2.lineDashOffset = -t * 33;
        path5(g2, pathPoints, null, 5, "#de732a");
        g2.restore();
      }
      if (sidestep > t) {
        neighbour(g2, "aunt", X(wrong) - 51, Y(wrong) + 9, 85, t, { face: 1, react: true, talk: true });
      }
      if (next < 0 && node !== goal) {
        for (const b of graph[node]) {
          const guided = b === best() && help > t;
          const ang = Math.atan2(Y(b) - y, X(b) - x);
          arrow3(g2, x + cos10(ang) * 62, y + sin11(ang) * 62, ang, guided ? 1.15 + 0.09 * sin11(t * 8) : 0.64, guided ? "#ffd129" : "#ebfaff");
        }
      }
      ellipse(g2, x, y, 30, 11, "#46363451");
      a.shown = facing;
      a.walk = i !== node;
      a.phase = foot2 % 1;
      const bounce = sin11(foot2 * PI10);
      a.bob = a.walk ? 10 * abs9(bounce) : 0;
      a.feet[0].lift = a.walk ? max11(0, 48 * bounce) : 0;
      a.feet[1].lift = a.walk ? max11(0, -48 * bounce) : 0;
      drawKid(g2, { x, y }, a, 64, t, { shoes: true, carry: "full", mood: help > t ? "impish" : "idle", slosh: sin11(t * 7) * 0.13 });
      if (help > t) arrow3(g2, X(goal) + 49, Y(goal) - 23, PI10, 0.88);
    }
  };
}

// market12.js
var { abs: abs10, hypot: hypot9, max: max12, min: min12, sin: sin12, PI: PI11, sign } = Math;
var clamp16 = (x) => max12(0, min12(1, x));
var mix5 = (a, b, u) => a + (b - a) * u;
var distance = (a, b) => hypot9(a.x - b.x, (a.y - b.y) / 0.55);
var spot = (x, y) => ({ x, y });
var ink17 = "#3a2926";
function oval14(g2, x, y, a, b, c, k = null, l = 1.4) {
  g2.beginPath();
  g2.ellipse(x, y, a, b, 0, 0, PI11 * 2);
  g2.fillStyle = c;
  g2.fill();
  if (k) {
    g2.strokeStyle = k;
    g2.lineWidth = l;
    g2.stroke();
  }
}
var paths10 = /* @__PURE__ */ new Map();
function cel3(g2, d, c, w = 1.5, col2 = ink17) {
  let p2 = paths10.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    paths10.set(d, p2);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (w) {
    g2.strokeStyle = col2;
    g2.lineWidth = w;
    g2.stroke(p2);
  }
}
var shadow6 = (g2, x, y, a) => oval14(g2, x, y, a, a * 0.23, "#25234232");
function fruit(g2, k, x, y, size, angle = 0, hop = 0) {
  shadow6(g2, x, y, size * (0.51 - 0.18 * clamp16(hop / 65)));
  prop(g2, k, x, y - hop, size, angle);
}
function stamp2(g2, x, y, t) {
  g2.save();
  g2.translate(x, y);
  g2.strokeStyle = "#80533a";
  g2.lineWidth = 2;
  g2.beginPath();
  g2.ellipse(0, 0, 42 + sin12(t * 6) * 2, 13, 0, 0, PI11 * 2);
  g2.fillStyle = "#fff29c9c";
  g2.fill();
  g2.strokeStyle = "#4b3726";
  g2.stroke();
  g2.setLineDash([10, 8]);
  g2.lineDashOffset = -t * 20;
  g2.lineWidth = 3;
  g2.strokeStyle = "#fff8df";
  g2.stroke();
  g2.restore();
}
function mark(g2, x, y, t) {
  g2.save();
  g2.translate(x, y - 6 + 4 * sin12(t * 5));
  const d = "M-13 -15Q-13 -19 -9 -17L0 -12L10 -17Q15 -18 13 -13L3 -1Q0 3 -3 -1Z";
  cel3(g2, d, "#fff8d7", 7, "#fff8d7");
  cel3(g2, d, "#ffd448", 2.2);
  g2.restore();
}
function flash(g2, x, y, s) {
  g2.save();
  g2.translate(x, y);
  g2.scale(s, s);
  const d = "M-13 -2L-24 -19 M0 -7L-1 -30 M13 -4L26 -20";
  cel3(g2, d, null, 7, "#fff8d2");
  cel3(g2, d, null, 3.1, "#d55b2c");
  g2.restore();
}
function arc(g2, x, y, q, z, amount2) {
  g2.save();
  g2.strokeStyle = "#fffdf0ed";
  g2.lineWidth = 3;
  g2.setLineDash([3, 11]);
  g2.lineDashOffset = -amount2 * 24;
  g2.beginPath();
  g2.moveTo(x, y);
  g2.quadraticCurveTo((x + q) / 2, (y + z) / 2 - 18, q, z);
  g2.stroke();
  g2.restore();
}
var shield = spot(466, 356);
var exit = spot(831, 427);
var ease7 = (x) => clamp16(x) ** 2 * (3 - 2 * clamp16(x));
var roll = (t) => {
  const u = clamp16((t - 0.53) / 3.42);
  return { x: 348 + 292 * u, y: 308 + 75 * u, hop: 32 * (1 - clamp16(u * 4)) + abs10(sin12(PI11 * 4 * u)) * 24 * (1 - u), spin: u * 10 };
};
function market(r, saved) {
  const s = saved?.version === 15 ? saved : null;
  const resume = !!s && Number.isFinite(s.x) && Number.isFinite(s.y);
  const p2 = new Walker(resume ? s.x : 222, resume ? s.y : r.flags.market === "wall" ? 402 : 429, [119, 333, 857, 480]);
  const act2 = new Acting(1), water = new Water();
  let t = resume && Number.isFinite(s.t) ? max12(0, s.t) : 0;
  let called = resume ? s.called : r.flags.market === "hello";
  let hit2 = resume && ["foot", "walk", "call"].includes(s.hit) && Number.isFinite(s.touch) && [s.origin?.x, s.origin?.y, s.origin?.hop, s.origin?.spin].every(Number.isFinite) ? s.hit : "";
  let touch = hit2 ? s.touch : 0;
  let origin2 = hit2 ? s.origin : null;
  let tip = "", until = -1, lastStep = -1, won = false;
  if (saved?.i > 0 && !s) {
    t = 6;
    hit2 = called ? "call" : "walk";
    touch = 3.95;
    origin2 = roll(t);
  }
  function say2(text2, duration2 = 1.65) {
    tip = text2;
    until = t + duration2;
  }
  function call() {
    if (called || hit2) return;
    called = true;
    say2("風間，後面呀！", 1.22);
    r.sound("swish");
    r.save?.();
  }
  function catchAt(kind, o) {
    hit2 = kind;
    touch = t;
    origin2 = o;
    if (kind === "foot") {
      p2.stop();
      r.sound("bop");
      water.impulse(-4.8);
      say2("風間！腳都可以幫手㗎。", 1.64);
    } else if (kind === "call") {
      r.cue("oops");
      say2("我、我一早就見到啦！");
    } else {
      r.sound("bounce");
      say2("差啲跟埋我返屋企添。");
    }
    r.save?.();
  }
  function finish3() {
    won = true;
    r.flags.pumpkin = hit2 || (called ? "call" : "walk");
    return true;
  }
  const game = {
    get task() {
      if (hit2) return "繼續往右走，到茶座";
      return called ? "點南瓜用腳截停，或繼續往右走" : "叫風間、點南瓜，或直接往右走";
    },
    get label() {
      return hit2 || called ? "往右走" : "叫風間";
    },
    get sub() {
      return t < until ? tip : "";
    },
    get progress() {
      return won ? 1 : hit2 ? 0.74 : clamp16(t / 3.96) * 0.66;
    },
    get goal() {
      return hit2 ? exit : shield;
    },
    get player() {
      return p2;
    },
    get p() {
      return p2;
    },
    get chasing() {
      return !hit2;
    },
    get index() {
      return won ? 2 : hit2 ? 1 : 0;
    },
    save() {
      return { version: 15, t, x: p2.x, y: p2.y, called, hit: hit2, touch, origin: origin2 };
    },
    answer() {
      if (!hit2 && !called) call();
      else p2.target(exit.x, exit.y);
    },
    tap(x, y) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (!hit2) {
        const o = roll(t);
        if (hypot9(x - shield.x, y - shield.y) < 62 || hypot9(x - o.x, y - o.y + o.hop + 25) < 62) {
          const intercept = roll(max12(1.92, t + distance(p2, o) / 312 + 0.12));
          p2.target(intercept.x, intercept.y);
          return;
        }
        if (abs10(x - 693) < 72 && y < 388) {
          call();
          return;
        }
      }
      p2.target(x > 772 ? exit.x : x, x > 772 ? exit.y : y);
    },
    tick(dt, x = 0, y = 0) {
      if (won) return true;
      if (!(dt > 0) || !Number.isFinite(dt)) return false;
      for (let n = Math.ceil(dt * 60); n > 0; n--) {
        const d = dt / n;
        dt -= d;
        t += d;
        const o = roll(t), age = t - touch;
        const dir2 = hit2 === "foot" && age < 0.4 ? -1 : hit2 ? 1 : sign(o.x - p2.x) || act2.face;
        const travel2 = p2.tick(d, x, y, 316);
        if (act2.update(d, p2, travel2, 123 + (p2.y - 332) * 0.338, dir2) && t - lastStep > 0.15) {
          lastStep = t;
          r.sound("step");
        }
        water.grace = 1;
        water.tick(d, p2);
        if (!hit2) {
          if (t - d < 0.53 && t >= 0.53) r.cue("rolling");
          if (t - d < 1.39 && t >= 1.39) r.sound("bounce");
          if (t > 0.84 && distance(p2, o) < 43 && o.hop < 9) catchAt("foot", o);
          else if (t >= 3.95) catchAt(called ? "call" : "walk", o);
        } else if (age - d < 0.64 && age >= 0.64) r.sound("double");
        if (p2.x >= 798) return finish3();
      }
      return false;
    },
    render(g2) {
      g2.save();
      g2.lineCap = "round";
      g2.lineJoin = "round";
      const roles = [], add = (z, fn) => roles.push([z, fn]);
      const npc = (who, x, y, h2, options, off = 0) => add(y, () => {
        shadow6(g2, x, y, h2 * 0.23);
        neighbour(g2, who, x, y, h2, t + off, options);
      });
      g2.drawImage(r.assets.market, 0, 0, 960, 540);
      const age = hit2 ? t - touch : -1;
      const f = ease7(age / 0.64), delivered = f === 1;
      const reaction = called && t > 2.1 || !!hit2;
      const shake = hit2 === "call" ? sin12(PI11 * clamp16(age / 0.38)) * 9 : 0;
      const kx = 695 + shake, ky = 380;
      const greet = called && t < 2.1;
      npc("kazama", kx, ky, 157, { face: called || hit2 ? -1 : 1, talk: greet || hit2 === "call" && age < 1, react: reaction && age < 0.9, pumpkin: delivered && hit2 !== "walk" }, 0.3);
      npc("aunt", 796 - 59 * ease7((t - 3) / 0.9) * (called || hit2 === "foot" ? 0 : 1), 315, 217, { face: -1, react: hit2 === "walk" && age < 1, walk: !called && !hit2 && t > 3 }, 1.1);
      add(311, () => {
        shadow6(g2, 345, 311, 45);
        g2.save();
        g2.translate(343, 309);
        g2.rotate(0.06 + 0.32 * ease7((t - 0.25) / 0.45));
        prop(g2, "crate", 0, 0, 78);
        g2.restore();
      });
      const intercept = !hit2 && t < 1.97;
      if (intercept) {
        const o = roll(t);
        stamp2(g2, shield.x, shield.y, t);
        arc(g2, o.x, o.y, shield.x, shield.y, t);
      }
      if (!hit2 && !called) mark(g2, 695, 209, t);
      if (!hit2 || !delivered) {
        const o = origin2 || roll(t);
        const dest = hit2 === "walk" ? spot(748, 321) : spot(kx - 30, 315);
        const bx = mix5(o.x, dest.x, f), by = mix5(o.y, dest.y, f);
        const height = (1 - f) * o.hop + sin12(PI11 * f) * (hit2 === "foot" ? 79 : 37);
        add(hit2 ? 456 : o.y + 4, () => fruit(g2, "pumpkin", bx, by, mix5(55, 60, f), o.spin + 5.6 * f, height));
      } else if (hit2 === "walk") {
        add(336, () => fruit(g2, "pumpkin", 750, 320, 53, 0.02));
      }
      const h = 123 + (p2.y - 332) * 0.338;
      add(p2.y, () => {
        shadow6(g2, p2.x, p2.y, h * 0.32);
        const kick = hit2 === "foot" && age < 0.35 && !act2.walk ? sin12(PI11 * age / 0.35) : 0;
        const stance2 = kick ? { ...act2, feet: act2.feet.map((f2, i) => i === (act2.face > 0 ? 1 : 0) ? { ...f2, x: f2.x + act2.face * 56 * kick, lift: f2.lift + 36 * kick } : f2) } : act2;
        drawKid(g2, p2, stance2, h, t, {
          carry: "full",
          shoes: true,
          mood: hit2 ? "impish" : t > 0.53 ? "wow" : "idle",
          look: hit2 ? 1 : sign(roll(t).x - p2.x),
          tilt: 0.09 * kick,
          curd: water.curd,
          slosh: water.level,
          danger: water.danger,
          speaking: t < until && hit2 !== "call" ? 0.49 + 0.39 * sin12(t * 18) : 0
        });
      });
      roles.sort((a, b) => a[0] - b[0]);
      for (const [, fn] of roles) fn();
      if (hit2 && age < 0.36) flash(g2, origin2.x, origin2.y - 41, 1 - age / 0.36);
      if (called && !hit2 && t > 2.1 && t < 2.59) flash(g2, kx - 48, ky - 123, 0.9);
      if (hit2 || t > 1.32) {
        g2.save();
        g2.translate(891 + 4 * sin12(t * 4), 335);
        g2.rotate(-PI11 / 2);
        mark(g2, 0, 0, t);
        g2.restore();
      }
      g2.restore();
    }
  };
  return game;
}

// cafe12.js
var { sin: sin13, PI: PI12, abs: abs11, max: max13, min: min13 } = Math;
var clamp17 = (n, l = 0, h = 1) => max13(l, min13(h, n));
var smooth3 = (n) => clamp17(n) ** 2 * (3 - 2 * clamp17(n));
var ink18 = "#402827";
var shadow7 = "#76453239";
var lip3 = "#9a3642";
var paths11 = /* @__PURE__ */ new Map();
function cel4(g2, s, c, w = 2, pen2 = ink18) {
  let path6 = paths11.get(s);
  if (!path6) {
    path6 = new Path2D(s);
    paths11.set(s, path6);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(path6);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = pen2;
    g2.stroke(path6);
  }
}
function oval15(g2, x, y, w, h, c, edge = 0, angle = 0, pen2 = ink18) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, angle, 0, 2 * PI12);
  if (c) {
    g2.fillStyle = c;
    g2.fill();
  }
  if (edge) {
    g2.lineWidth = edge;
    g2.strokeStyle = pen2;
    g2.stroke();
  }
}
function heart2(g2, x, y, size, a, c) {
  g2.save();
  g2.translate(x, y);
  g2.rotate(a);
  g2.scale(size / 32, size / 32);
  const d = "M0 -7C-19 -49 -53 -15 -26 10Q-16 19 0 30Q12 22 22 12C57 -18 17 -46 0 -7Z";
  cel4(g2, d, c, 2.3, "#782d3e");
  cel4(g2, "M-22 -9Q-22 -18 -14 -17", null, 4, "#ffd8d7");
  g2.restore();
}
function blush(g2, x, y, opacity) {
  g2.save();
  g2.translate(x, y);
  g2.globalAlpha *= opacity;
  oval15(g2, 0, 0, 31, 10, "#de6a6f32", 0, -0.01);
  oval15(g2, 0, -1, 23, 7, "#e6728738");
  cel4(g2, "M-14 -4L-20 4M-5 -4L-12 5M2 -4L-5 5M10 -4L4 4M19 -4L12 4", null, 1.4, "#c56763");
  g2.restore();
}
function face(g2, m, him, open2, alarm, talk) {
  const flesh2 = him ? "#e6b99b" : "#f4d8bd";
  const hair4 = him ? "#41272b" : "#841f2d";
  if (him) {
    cel4(g2, "M-37 69L-92 8Q-85 -21 -53 -52L-38 -80L8 -108L54 -80L83 1L58 -9L45 30L11 33Z", hair4);
    cel4(g2, "M-54 13Q-84 0 -75 41Q-70 67 -66 64L-45 51L-40 82L48 121L35 52L46 46L35 -13L19 -54L-4 -28L-15 -39L-33 -15L-33 -26L-49 -4Z", flesh2);
    cel4(g2, "M-63 26Q-72 19 -66 38L-62 43 M-10 12L6 11L11 19 M14 21L31 53L25 58", null, 1.8);
    cel4(g2, "M-47 -5L-24 -66L-19 -42L6 -78L16 -52L46 -74L51 -46L30 -62L18 -20L13 -42L-8 -19L-13 -37L-35 -10L-30 -32Z", hair4, 1.6, hair4);
  } else {
    cel4(g2, "M-78 67L-91 -19Q-39 -99 11 -106Q51 -103 77 -68L81 28Q45 55 18 67Q-8 36 -35 57Z", hair4);
    cel4(g2, "M-49 18Q-61 -6 -72 16Q-79 37 -55 49L-41 42L-6 67L51 112L41 58L54 40L49 -45L36 -74Q21 -44 -33 -18L-35 -31Z", flesh2);
    cel4(g2, "M-64 19Q-60 28 -62 33M20 33L36 47L28 52", null, 1.6);
    cel4(g2, "M-40 -39L-34 -5Q-11 -37 27 -61L30 -90Z", hair4, 1.4, hair4);
  }
  const peek = m.rang && m.mode === "listen" && m.ring < (him ? 0.56 : 0.78);
  const shut = !alarm && !peek && (m.t + (him ? 0.8 : 0)) % 3.3 < 0.12;
  const k = alarm ? 1 : peek ? 0.74 : open2 ? 0.5 : 0;
  g2.save();
  g2.translate(-2, -10 * k);
  cel4(g2, "M-33 3Q-20 -12 -5 1M18 0Q30 -13 38 0", null, 2, him ? ink18 : "#99514a");
  g2.restore();
  for (const side of [-1, 1]) {
    const x = side < 0 ? -15 : 28, y = him ? 17 : 19;
    if (shut || !peek && !alarm && him) {
      g2.save();
      g2.translate(x, y);
      cel4(g2, "M-11 3Q0 -6 11 0Q0 3 -11 3Z", "#2c1d20", 1.5);
      g2.restore();
    } else {
      const h = alarm ? 14 : peek ? 10 : 7.5;
      oval15(g2, x, y, 12, h, "#2a1a20", 1, -0.12);
      oval15(g2, x + (alarm || peek ? 5 : 3), y + (alarm || peek ? 3 : -1), 3.1, 3, "#fffbe7");
      g2.save();
      g2.translate(x, y - (alarm ? 9 : 5));
      cel4(g2, "M-14 -2Q0 -18 12 -2", null, 1.35);
      g2.restore();
    }
  }
  blush(g2, -21, 39, alarm ? 0.28 : 0.95);
  if (alarm) {
    oval15(g2, 32, 84, 9, 12, lip3, 1.8, -0.22);
    cel4(g2, "M-44 10Q-58 27 -48 29Q-41 30 -44 10Z", "#d7faf4", 1.3);
  } else if (talk) oval15(g2, him ? 34 : 37, him ? 84 : 82, him ? 7.3 : 6.3, 3 + 8 * talk, lip3, 1.8, -0.18);
  else cel4(g2, "M23 79Q32 86 41 80Q40 90 33 91Z", "#a34a50", 1.7);
}
function person(g2, m, him) {
  const sign2 = him ? 1 : -1, active = m.speaker === -sign2;
  const tissue = him ? "#e6b99b" : "#f4d8bd", blouse2 = him ? "#9be46a" : "#abe863";
  const startled = m.startle(him);
  const jolt = m.shock(him);
  const tilt = (active ? 0.022 * sin13(m.t * 9) : 0.02 * sin13(m.t * 2 + sign2)) - jolt * 0.115 + m.pull * 0.047;
  g2.save();
  g2.translate(him ? 109 : 851, 353);
  g2.scale(sign2, 1);
  g2.save();
  g2.translate(0, 87);
  g2.rotate(tilt);
  g2.translate(0, -87);
  cel4(g2, "M-70 -57Q-21 -103 25 -94L90 -73Q133 -58 145 8L138 28L116 39L148 207L-139 204L-136 -25Z", blouse2, 2.3);
  cel4(g2, "M8 -165L61 -159L63 -101L92 -79L73 -32L-1 -84L21 -90Z", tissue);
  cel4(g2, "M67 -33L30 -9L-7 -74M67 -33L107 -39L93 -74M81 157L89 173", null, 1.8);
  heart2(g2, 78, 83, 46, -0.18, "#dc367f");
  g2.save();
  g2.translate(55 + 11 * m.pull, -170 + 3 * sin13(m.t * 2.5 + sign2));
  g2.rotate((him ? -0.11 : 0.06) + jolt * 0.12);
  g2.scale(1.04, 1.04);
  face(g2, m, him, active, startled, active && m.mouth);
  g2.restore();
  g2.restore();
  if (startled && jolt > 0.72) {
    cel4(g2, "M179 -241L203 -268M186 -219L221 -227M172 -253L178 -276", null, 7, "#fffbe6");
    cel4(g2, "M179 -241L203 -268M186 -219L221 -227M172 -253L178 -276", null, 3.5, "#9b4739");
  }
  g2.restore();
}
function hand5(g2, m, him) {
  const tissue = him ? "#e6b99b" : "#f4d8bd";
  g2.save();
  g2.translate(him ? 94 : 866, 404);
  g2.scale(him ? 1 : -1, 1);
  const x = him ? m.cupX - 94 - 21 : 866 - (519 + 110 * m.withdraw);
  const y = him ? 66 - 41 * m.reach : 72 - 15 * m.withdraw;
  const ex = him ? 58 - 18 * m.reach : 63 + 34 * m.withdraw;
  g2.fillStyle = tissue;
  g2.lineWidth = 2.3;
  g2.strokeStyle = ink18;
  g2.beginPath();
  g2.moveTo(-35, -25);
  g2.lineTo(47, -29);
  g2.lineTo(ex + 25, y - 19);
  g2.lineTo(x + 4, y - 16);
  g2.lineTo(x + 6, y + 20);
  g2.lineTo(ex + 7, y + 36);
  g2.quadraticCurveTo(ex - 17, y + 36, ex - 23, y + 20);
  g2.closePath();
  g2.fill();
  g2.stroke();
  g2.save();
  g2.translate(x, y);
  if (him) g2.rotate(-0.34 * m.reach);
  cel4(g2, "M-9 -16 Q3 -28 15 -20 Q25 -23 30 -11 Q42 -10 38 1 Q48 18 29 20 Q5 29 -9 20", tissue, 2.2);
  cel4(g2, "M-4 -15 Q5 -25 15 -20 L25 -11 M29 20 Q33 7 28 4 M19 22 Q22 13 17 8 M7 22 Q9 14 4 9", null, 1.6);
  g2.restore();
  cel4(g2, "M-74 -92Q-48 -129 -17 -125L31 -116Q52 -96 72 -11L-39 19L-68 -34", him ? "#9be46a" : "#abe863", 2.5);
  cel4(g2, "M-46 6L65 -21M21 -98L28 -81", null, 1.6, "#629952");
  g2.restore();
}
function cafeTable(g2) {
  cel4(g2, "M-31 474C78 355 219 362 509 362Q852 364 984 466L985 566L-25 558Z", "#e6f4df", 2.35);
  cel4(g2, "M102 409Q383 329 835 403", null, 3.7, "#fffce7");
}
function drink(g2, m) {
  const x = m.cupX;
  oval15(g2, x, 445, 57, 9, shadow7);
  g2.save();
  g2.translate(x, 438);
  oval15(g2, 0, 0, 53, 9, "#f9f5df", 1.8);
  oval15(g2, 0, -2, 41, 5, "#d9e0d1", 1.3);
  cel4(g2, "M-41 -74L41 -74L26 -2Q3 8 -26 -2Z", "#dceddf", 2.35);
  cel4(g2, "M-30 -23Q-11 -26 30 -23L26 -5Q-1 4 -26 -4Z", "#b88657", 0);
  oval15(g2, 0, -23, 30, 5, "#dda972", 1.2);
  oval15(g2, 0, -74, 41, 9, "#f6ead1", 2.3);
  oval15(g2, 0, -74, 36, 6, "#c5d4cf", 1.4);
  g2.save();
  g2.rotate(-m.shake * 0.115);
  for (const s of [1, -1]) {
    g2.save();
    g2.scale(s, 1);
    cel4(g2, "M2 -14L30 -113L57 -118", null, 7.4);
    cel4(g2, "M2 -14L30 -113L57 -118", null, 4.5, s > 0 ? "#df4b5f" : "#4597b9");
    g2.restore();
  }
  g2.restore();
  cel4(g2, "M-19 -27L-4 -32L2 -22L-8 -15L-18 -16Z M3 -18L8 -29L21 -24L18 -13L9 -12Z", "#fff5dd", 1.4);
  cel4(g2, "M-31 -61L-27 -41 M-25 -34L-24 -29M30 -64L29 -56", null, 4, "#fffdf6");
  if (m.ring > 0) {
    g2.save();
    g2.globalAlpha *= m.ring;
    g2.translate(-31, -81);
    g2.rotate(-0.26);
    cel4(g2, "M-9 -3L-25 -15 M-6 -14L-8 -34 M-14 5L-32 5", null, 7, "#fff7d5");
    cel4(g2, "M-9 -3L-25 -15 M-6 -14L-8 -34 M-14 5L-32 5", null, 3, "#a34831");
    g2.restore();
  }
  g2.restore();
}
function wrist(g2, s, x, y, w) {
  g2.save();
  g2.translate(x, y);
  g2.scale(s, 1);
  g2.scale(w / 172, w / 172);
  cel4(g2, "M-8 -6Q-1 -18 7 -11Q15 -10 16 0Q21 5 15 11Q13 19 5 16Q-12 16 -11 7Q-15 0 -8 -6Z", shinPaint.skin, 2, shinPaint.ink);
  cel4(g2, "M-9 -4 Q-8 -9 1 -5 M-11 2 Q-7 -2 -1 1 M-11 7Q-7 4 -2 7", null, 1.35, shinPaint.ink);
  g2.restore();
}
function player3(g2, m) {
  const { t, lean, lift: lift2, focus: focus2, flinch } = m;
  const bx = 527 - 20 * lean - 26 * lift2, by = 370 - 47 * lift2 + 3 * flinch + 1.55 * sin13(t * 3);
  const w = 158 + 35 * lift2, tx = 527 - 14 * lean;
  const hx = tx - 31 * lean + 11 * flinch - 10 * lift2;
  const hy = 265 - 17 * lean - 42 * lift2 + 2.4 * sin13(t * 3) - 12 * flinch;
  const angle = 0.02 * sin13(t * 3) + 0.043 * m.shake;
  const base3 = hy - 4;
  cel4(g2, "M429 255Q429 234 446 234L609 232Q628 234 628 257L628 377L429 380Z", "#b5d6be", 2);
  cel4(g2, "M440 248L616 246", null, 4, "#f3f0d6");
  g2.save();
  g2.translate(tx, base3);
  cel4(g2, "M-45 -14Q-70 -11 -74 22L-64 164L72 158L69 17Q64 -11 47 -13Z", shinPaint.red, 2, shinPaint.ink);
  cel4(g2, "M-21 72L-28 84 M31 61L46 69", null, 2, "#9b2127");
  g2.restore();
  for (const s of [-1, 1]) {
    const sx = tx + 57 * s, sy = base3 + 19;
    const ex = tx + s * (99 + 6 * lift2), ey = by - 18 - 5 * lift2;
    const gx = bx + s * 0.47 * w, gy = by - 0.09 * w + s * w * 0.47 * angle;
    g2.beginPath();
    g2.moveTo(sx, sy);
    g2.lineTo(ex, ey);
    g2.lineTo(gx, gy);
    g2.strokeStyle = shinPaint.ink;
    g2.lineWidth = 23;
    g2.stroke();
    g2.strokeStyle = shinPaint.skin;
    g2.lineWidth = 19;
    g2.stroke();
    g2.save();
    g2.translate(sx, sy);
    g2.scale(s, 1);
    cel4(g2, "M-20 -25Q10 -31 19 -11L45 39L6 59L-10 29", shinPaint.red, 2, shinPaint.ink);
    cel4(g2, "M9 49L39 35", null, 1.5, "#a52127");
    g2.restore();
  }
  const shy = m.mode === "innocent";
  const surprised = m.mode === "serve" && m.age > 1.05 && m.age < 1.86;
  const mood2 = surprised ? "wow" : shy ? "sheepish" : lift2 > 0.36 ? "smile" : lean > 0.2 || m.seen ? "impish" : "idle";
  const blink2 = (t + 0.3) % 3.65 < 0.095 || abs11(focus2) < 0.5 && m.mode === "listen" && lean > 0.35;
  const sign2 = focus2 < -0.4 ? -1 : 1;
  g2.save();
  g2.translate(hx, hy);
  g2.rotate(-0.14 * lean + 0.21 * flinch - 0.06 * lift2);
  g2.scale(sign2 * (0.635 + 0.052 * lean), 0.635 + 0.052 * lean);
  g2.translate(-171, -222);
  heads(g2, abs11(focus2) > 0.48 ? 2 : 1, mood2, blink2, m.mode === "serve" && m.age < 0.98 ? 0.45 + 0.39 * sin13(t * 17) : 0, focus2 * sign2);
  g2.restore();
  cafeTable(g2);
  oval15(g2, bx + 2, 390, 78 + 10 * lift2, 9 - 3 * lift2, shadow7);
  g2.save();
  g2.translate(bx, by);
  g2.rotate(angle);
  drawBasin(g2, 0, 0, w, { full: true, t, slosh: m.wave, danger: abs11(m.wave) });
  for (const s of [-1, 1]) wrist(g2, s, s * w * 0.47, -0.09 * w, w);
  g2.restore();
}
function street(g2) {
  g2.save();
  g2.translate(715, 403);
  g2.rotate(0.018);
  oval15(g2, 0, 23, 70, 6, shadow7);
  cel4(g2, "M-57 -24L51 -23L67 1L52 23L-57 25Q-66 21 -62 -15Z", "#fff4cf", 2.6);
  cel4(g2, "M20 -5L34 -5L34 -13L51 0L34 14L34 5L20 5Z", "#c45432", 1.6);
  g2.fillStyle = "#4a332e";
  g2.font = 'bold 26px "PingFang HK", "Noto Sans CJK HK", sans-serif';
  g2.textAlign = "center";
  g2.textBaseline = "middle";
  g2.fillText("離座", -20, 1);
  g2.restore();
}
function picture(g2, m, r) {
  g2.save();
  g2.lineCap = "round";
  g2.lineJoin = "round";
  g2.drawImage(r.assets.cafe, 480 - 2.7 * 185, -151, 2592, 1458);
  g2.fillStyle = "#def8f429";
  g2.fillRect(0, 0, 960, 540);
  person(g2, m, true);
  person(g2, m, false);
  player3(g2, m);
  drink(g2, m);
  hand5(g2, m, true);
  hand5(g2, m, false);
  street(g2);
  g2.restore();
}
function cafe(r, saved) {
  saved ??= r.flags.cafeMemory;
  const valid2 = saved?.v === 15 && saved.sit === true;
  const seen = valid2 ? clamp17(saved.seen | 0, 0, 2) : 0;
  const prior = valid2 && (saved.tried === true || seen > 0);
  const m = {
    t: 0,
    age: 0,
    mode: r.flags.seat === "pass" ? "exit" : "rest",
    seen,
    tried: prior,
    lean: 0,
    lift: 0,
    focus: 0,
    flinch: 0,
    withdraw: 0,
    reach: 0,
    move: 0,
    shake: 0,
    ring: 0,
    wave: 0,
    pressedAt: null,
    heard: valid2 && saved.heard === true,
    start: -100,
    warningAt: 0,
    rang: false,
    music: false,
    get cupX() {
      return 393 - 109 * this.move;
    },
    get target() {
      return 1;
    },
    // street exit, on the right
    get pull() {
      return 0.48 + 0.13 * sin13(this.t * 1.85) - 0.44 * this.withdraw;
    },
    get progress() {
      if (this.mode === "exit" || this.seen) return 1;
      return this.mode === "listen" ? clamp17(this.age / (this.warningAt + 0.68)) : 0;
    },
    get label() {
      return this.mode === "listen" ? "縮返" : this.tried ? "離座" : "偷聽";
    },
    get task() {
      if (this.mode === "listen") {
        if (this.rang) return "佢哋望過嚟喇！";
        return this.pressedAt != null ? "放手扮冇事，按住繼續聽" : "再點一下扮冇事";
      }
      if (this.mode === "serve") return "推桿或點「離座」離開";
      if (this.tried) return "點客人再試，推桿離座";
      return "點客人或按住偷聽，推桿離座";
    },
    get duet() {
      return info("couple", r.audio?.language);
    },
    get elapsed() {
      return this.t - this.start;
    },
    get speaker() {
      const q = this.elapsed / this.duet.duration;
      return q < 0 || q > 0.94 ? 0 : q < 0.438 ? 1 : -1;
    },
    get mouth() {
      return r.audio?.speaker === "couple" ? r.audio.mouth : 0.48 + 0.4 * sin13(this.t * 18);
    },
    get sub() {
      if (this.elapsed < this.duet.duration) {
        const words = this.duet.text.split("　");
        return words[this.elapsed / this.duet.duration < 0.46 ? 0 : 1] || "";
      }
      if (this.mode === "serve" && this.age > 0.18 && this.age < 1.51) return this.seen > 1 ? "又係我呀。" : "兩位，邊個叫咗豆腐？";
      return "";
    },
    startle(him) {
      const wait = him ? 0.09 : 0;
      return this.mode === "serve" && this.age > wait && this.age < 2.07 || this.mode === "innocent" && this.rang && this.age > wait && this.age < 0.83;
    },
    shock(him) {
      if (!this.startle(him)) return 0;
      const q = this.age - (him ? 0.09 : 0);
      return smooth3(q / 0.115) * (1 - smooth3((q - 0.23) / 0.34));
    },
    save() {
      return { v: 15, sit: true, heard: this.heard, tried: this.tried, seen: this.seen };
    },
    transition(mode) {
      this.mode = mode;
      this.age = 0;
      this.pressedAt = null;
    },
    listen() {
      if (this.mode === "exit" || this.mode === "serve") return;
      if (this.mode === "listen") {
        this.transition("innocent");
        this.tried = true;
        return;
      }
      this.transition("listen");
      this.rang = false;
      if (!this.heard) {
        this.heard = true;
        this.start = this.t;
        r.cue?.("couple");
      }
      this.warningAt = max13(this.seen ? 0.74 : 1.28, this.duet.duration - this.elapsed);
    },
    tap(x, y) {
      if (x >= 635 && x <= 797 && y >= 353 && y <= 452) this.transition("exit");
      else this.listen();
    },
    answer() {
      if (this.tried && this.mode !== "listen") {
        this.transition("exit");
        return;
      }
      this.listen();
      if (this.mode === "listen") this.pressedAt = this.t;
    },
    release(cancelled = false) {
      if (this.mode !== "listen") return;
      if (cancelled) {
        this.rang = false;
        this.transition("rest");
        return;
      }
      if (this.pressedAt == null) return;
      const duration2 = this.t - this.pressedAt;
      this.pressedAt = null;
      if (duration2 >= 0.24) this.listen();
    },
    tick(dt, x = 0, y = 0) {
      if (Math.hypot(x, y) > 0.32) this.transition("exit");
      if (this.mode === "exit") {
        if (r.flags.seat !== "pass") r.flags.cafeMemory = this.save();
        return true;
      }
      if (!(dt > 0)) return false;
      this.t += dt;
      this.age += dt;
      const listen3 = this.mode === "listen";
      if (listen3 && !this.rang && this.age >= this.warningAt) {
        this.rang = true;
        r.sound?.("tea");
      }
      if (listen3 && this.age >= this.warningAt + 0.68) {
        this.cupStart = this.move;
        this.transition("serve");
        this.tried = true;
        this.seen = min13(2, this.seen + 1);
        if (this.seen === 1) r.cue?.("croak");
      }
      const giving = this.mode === "serve", shy = this.mode === "innocent";
      const t = this.age, wait = this.seen > 1 ? 0.18 : 0.65;
      const slide = giving ? smooth3((t - wait) / 0.4) : 0;
      const give = giving ? smooth3((t - 0.09) / 0.37) * (1 - smooth3((t - 1.53) / 0.33)) : 0;
      if (giving && slide > 0 && this.seen === 1) this.music = true;
      const ease8 = (k, v, speed = 13) => {
        this[k] += (v - this[k]) * (1 - Math.exp(-dt * speed));
      };
      ease8("lean", this.mode === "listen" ? 1 : 0, shy ? 21 : 8);
      ease8("flinch", shy && t < 0.74 ? 1 : 0, 18);
      ease8("lift", give, 24);
      ease8("focus", shy ? -1 : giving ? t < 1.23 ? 1 : -1 : this.speaker || (!this.tried && this.t % 5 < 2.5 ? 1 : -1), 13);
      ease8("withdraw", giving && t > 0.22 ? 1 : 0, 12);
      ease8("reach", giving && t > wait - 0.18 && t < wait + 0.75 ? 1 : 0, 23);
      const resting = this.seen > 1 ? 1.46 : this.seen ? 1 : 0;
      ease8("move", giving ? this.cupStart + (resting - this.cupStart) * slide : resting, 20);
      this.ring = this.rang && this.mode === "listen" ? clamp17(1 - (t - this.warningAt) / 0.68) : 0;
      this.shake = this.ring * sin13(35 * t) - sin13(PI12 * slide);
      this.wave = 0.1 * sin13(this.t * 4) - this.shake * 0.24 - 0.31 * sin13(PI12 * give);
      if (shy && t >= 1.18 || giving && t >= 2.42) this.transition("rest");
      return false;
    },
    render(g2) {
      picture(g2, this, r);
    }
  };
  if (seen) m.move = seen > 1 ? 1.46 : 1;
  return m;
}

// bridge12.js
var { min: min14, max: max14, abs: abs12, hypot: hypot10, sin: sin14, cos: cos11, PI: PI13 } = Math;
var clamp18 = (v, lo = 0, hi = 1) => max14(lo, min14(v, hi));
var smooth4 = (x) => clamp18(x) ** 2 * (3 - 2 * clamp18(x));
var mid2 = 411;
var finite = (v, fallback = 0) => Number.isFinite(v) ? v : fallback;
var between2 = (v, lo, hi) => v >= lo && v <= hi;
var openAt = 0.55;
var closeAt = 1.24;
var landAt = 1.69;
var canLift = (c) => c?.idx === 1 && !c.landed && between2(c.age, openAt, closeAt);
var timed = (c) => c?.method === "lift" || c?.method === "release";
var lift = (age, start2, duration2) => between2(age, start2, start2 + duration2) ? sin14(PI13 * (age - start2) / duration2) ** 2 : 0;
function boardOffset(c, x) {
  if (!c || c.age < 0) return 0;
  const phase = c.age, where = clamp18((x - c.entry) / (c.end - c.entry));
  if (!c.idx) return (8 * lift(phase, 0, 0.75) - 2 * lift(phase, 0.75, 0.45)) * sin14(PI13 * where);
  return (-13 * lift(phase, 0.27, 0.61) + 12 * lift(phase, 0.88, 0.46) - 4 * lift(phase, 1.34, 0.38)) * (1 - where);
}
function bridgeRun(r, saved = {}) {
  const timber = r.flags.roadwork === "plank";
  const length2 = timber ? 2250 : 1610;
  const stages = (timber ? [[590, 218], [1500, 287]] : [[784, 178]]).map(([x, w], idx) => ({
    x,
    w,
    idx,
    y: mid2,
    entry: x - w,
    end: x + w,
    kind: timber ? "full" : "lady",
    age: -1,
    clear: false,
    called: false,
    side: 0,
    startY: mid2,
    opened: -1,
    braced: false,
    releaseAt: -1,
    method: "",
    catch: false,
    landed: false
  }));
  const compatible = saved?.plank === timber && Number.isInteger(saved.index);
  const modern = compatible && saved.v === 15;
  const resume = compatible ? clamp18(modern ? saved.index : Math.floor(saved.index * stages.length / 16), 0, stages.length) : 0;
  const minX = stages[resume - 1]?.end ?? 0, limit3 = stages[resume]?.end ?? length2;
  const startX = modern ? clamp18(finite(saved.x, minX), minX, limit3) : minX;
  const startY = modern ? clamp18(finite(saved.y, mid2), 333, 486) : mid2;
  const water = new Water(), p2 = { x: startX, y: startY, vx: 0, vy: 0, speed: 0, drive: 0 };
  const act2 = new Acting(1);
  for (const c of stages.slice(0, resume)) {
    c.age = 15;
    c.clear = true;
    c.opened = 0;
    c.landed = true;
  }
  if (modern && stages[resume]) {
    const c = stages[resume];
    c.age = clamp18(finite(saved.age, -1), -1, 15);
    c.side = Math.sign(finite(saved.side));
    c.startY = clamp18(finite(saved.startY, mid2), 333, 486);
    c.called = !!saved.called;
    c.clear = !!saved.clear;
    c.braced = !!saved.braced;
    c.releaseAt = finite(saved.releaseAt, -1);
    if (c.releaseAt >= 0) c.method = ["lift", "release", "stop"].includes(saved.method) ? saved.method : "";
    c.opened = finite(saved.opened, -1);
    c.catch = !!saved.caught;
    c.landed = !!saved.landed;
  }
  const m = {
    timber,
    length: length2,
    t: 0,
    p: p2,
    act: act2,
    water,
    index: resume,
    done: false,
    tip: "",
    tipEnd: 0,
    goal: null,
    blocked: false,
    foot: -4,
    press: -1,
    grip: 0,
    strain: 0,
    shock: 0,
    heel: 0,
    get progress() {
      return clamp18(p2.x / length2);
    },
    get current() {
      return stages[this.index];
    },
    get cam() {
      return p2.x - 267;
    },
    get held() {
      return !!this.current?.braced;
    },
    get near() {
      return !!this.current && this.current.entry - p2.x < (timber ? 315 : 345);
    },
    get sub() {
      return this.t < this.tipEnd ? this.tip : "";
    },
    get canRelease() {
      return canLift(this.current) && this.press >= 0 && this.t - this.press > 0.14 && this.current.braced;
    },
    get label() {
      const c = this.current;
      if (!c || !this.near) return "向前";
      if (!timber) return c.clear ? "行過" : c.called ? "你先行" : "借過";
      if (c.landed || c.releaseAt >= 0 || c.idx && c.age > closeAt) return "向前";
      if (this.canRelease) return "鬆手";
      if (canLift(c)) return "托起";
      if (c.idx && this.press >= 0) return "按住";
      return this.held ? "向前" : "扶穩";
    },
    get task() {
      const c = this.current;
      if (!c) return "向右走，前面就是公園";
      if (!this.near) return timber ? "沿木板向右走，留意板邊" : "向右走，跟街坊打個招呼";
      if (!timber) {
        if (c.clear) return "趁有空位行過去";
        if (c.age >= 0) return c.side > 0 ? "停一停，或從上面過" : "停一停，或從下面過";
        return "按「借過」，或走近讓街坊先行";
      }
      if (c.landed) return "繼續向右走";
      if (c.idx) {
        if (c.releaseAt >= 0) return c.method === "stop" ? "腳步穩了，向右走" : "托穩了，看着水珠";
        if (c.age > closeAt) return "留意水珠的落點";
        if (this.canRelease) return "現在鬆手接水！";
        if (canLift(c)) return "按「托起」或停步接水";
        if (this.press >= 0) return "先按住，等板尾回彈";
        if (c.braced) return "已扶穩，留意板尾";
        return "板尾會彈，按「扶穩」或停步";
      }
      if (c.braced) return "雙手托穩，向右走";
      return "鬆桿讓木板回穩，或按「扶穩」";
    },
    save() {
      const c = this.current;
      return {
        v: 15,
        index: this.index,
        plank: timber,
        x: p2.x,
        y: p2.y,
        age: c?.age,
        side: c?.side,
        startY: c?.startY,
        called: c?.called,
        clear: c?.clear,
        braced: c?.braced,
        releaseAt: c?.releaseAt,
        opened: c?.opened,
        caught: c?.catch,
        landed: c?.landed,
        method: c?.method
      };
    },
    say(line8, d = 1.52) {
      this.tip = line8;
      this.tipEnd = this.t + d;
    },
    tap(x, y) {
      if (!Number.isFinite(x + y)) return;
      const c = this.current;
      const to = clamp18(this.cam + x, 0, length2);
      if (c && this.near && abs12(c.x - to) < c.w + 62 && (timber || !c.clear)) {
        this.answer();
        return;
      }
      this.goal = { x: to, y: clamp18(y, 333, 486) };
    },
    answer() {
      const c = this.current;
      if (!c || !this.near) {
        this.goal = { x: c ? c.entry - 115 : length2, y: p2.y };
        return;
      }
      if (!timber) {
        if (!c.called && !c.clear) {
          c.called = true;
          this.say("唔該，借借！", 1.18);
          r.sound("cloth");
        } else if (c.age >= 0.46 && !c.clear) this.open(c);
      } else if (!c.landed && c.releaseAt < 0 && (!c.idx || c.age <= closeAt)) {
        if (!c.braced) {
          c.braced = true;
          water.u *= 0.38;
          water.v *= 0.38;
          r.sound("cloth");
        }
        if (canLift(c)) {
          c.releaseAt = c.age;
          c.method = "lift";
        }
        this.press = this.t;
      }
      this.goal = { x: c.end + 73, y: p2.y };
    },
    release(cancel = false) {
      const c = this.current;
      if (!cancel && timber && this.canRelease && c.releaseAt < 0) {
        c.releaseAt = c.age;
        c.method = "release";
      }
      this.press = -1;
    },
    open(c) {
      c.clear = true;
      c.opened = c.age;
      this.say(c.called ? "你先啦！我唔趕時間……" : "我哋諗埋一樣㖭！");
    },
    tick(dt, x = 0, y = 0) {
      if (this.done) return true;
      if (!(dt > 0) || !Number.isFinite(dt)) return false;
      if (dt > 1 / 60 + 1e-6) {
        const n = Math.ceil(60 * dt);
        for (let i = 0; i < n; i++) if (this.tick(dt / n, x, y)) return true;
        return false;
      }
      this.t += dt;
      const c = this.current;
      const steering = hypot10(x, y) > 0.12;
      if (steering) {
        this.goal = null;
        x = clamp18(x, -1, 1);
        y = clamp18(y, -1, 1);
      } else {
        x = y = 0;
        const g2 = this.goal;
        if (g2) {
          const dx2 = g2.x - p2.x, dy2 = g2.y - p2.y;
          if (abs12(dx2) < 2.6 && abs12(dy2) < 2.6) this.goal = null;
          else {
            x = clamp18(dx2 / 18, -1, 1);
            y = clamp18(dy2 / 15, -1, 1);
          }
        }
      }
      const speed = timber ? this.held ? 172 : 222 : 234;
      const damp2 = 1 - Math.exp(-dt * 24);
      const vx = p2.vx + (x * speed - p2.vx) * damp2, vy = p2.vy + (y * 145 - p2.vy) * damp2;
      const floor2 = stages[this.index - 1]?.end ?? 0;
      let nx = clamp18(p2.x + vx * dt, floor2, length2), ny = clamp18(p2.y + vy * dt, 333, 486);
      this.blocked = false;
      if (c) {
        if (c.age < 0 && nx >= c.entry) {
          c.age = 0;
          if (timber) {
            r.sound("wooden");
            if (c.idx) r.cue("truck");
            else this.say("咦？塊板識得鞠躬㗎？");
          } else {
            c.startY = p2.y;
            c.side = p2.y > mid2 + 7 ? 1 : p2.y < mid2 - 7 ? -1 : y < 0 ? -1 : 1;
            if (!c.called) this.say("左邊……定係右邊？", 0.89);
          }
        }
        if (c.age >= 0) {
          const a = c.age;
          c.age += dt;
          if (!timber) {
            if (!c.clear) {
              if (a > 0.3 && ((ny - mid2) * c.side < -24 || a > (c.called ? 0.96 : 1.39) || !x && a > 0.71)) this.open(c);
              else if (!steering || abs12(y) < 0.12) {
                const dest = c.startY + (mid2 + c.side * 48 - c.startY) * smooth4(c.age / 0.42);
                if (a < 0.42) ny = p2.y + clamp18(dest - p2.y, -dt * 170, dt * 170);
                else if (a < 0.52) ny = p2.y;
              }
            }
            if (c.clear) {
              const target = mid2 - c.side * 31;
              if (c.side * (ny - target) > 0) ny = p2.y + clamp18(target - p2.y, -dt * 177, dt * 177);
              else if (c.side * (p2.y - target) > 0 && abs12(y) < 0.12) ny = target;
              if (this.goal) this.goal.y = target;
            }
            if (!c.clear || c.age - c.opened < 0.48) {
              if (nx >= c.entry) {
                nx = c.entry;
                this.blocked = true;
              }
            }
          } else if (!c.idx) {
            if (a < 0.27 && c.age >= 0.27) water.impulse(c.braced ? 1.5 : 4.8);
            if (c.age > 0.95) c.landed = true;
          } else {
            if (a < 0.48 && c.age >= 0.48) {
              water.impulse(c.braced ? -1.8 : -4.6);
              r.sound("wooden");
            }
            if (a < 0.9 && c.age >= 0.9) water.impulse(c.braced ? 2.35 : 6.1);
            if (c.releaseAt < 0 && between2(c.age, 0.49, closeAt) && abs12(x) < 0.25 && abs12(vx) < 72) {
              c.releaseAt = c.age;
              c.method = "stop";
            }
            if (!c.landed && c.age >= closeAt) c.catch = c.releaseAt >= 0 || c.braced;
            if (!c.landed && c.age >= landAt) {
              c.landed = true;
              r.cue("drip");
              if (c.catch) {
                water.impulse(timed(c) ? -1.7 : -2.8);
                this.say(timed(c) ? "睇到冇？一滴都冇少！" : c.method === "stop" ? "企穩就接得住！" : "好彩一早扶穩咗！");
              } else {
                this.say("右腳飲咗一啖。");
                this.heel = 0.43;
              }
            }
          }
        }
      }
      const dx = nx - p2.x, dy = ny - p2.y;
      p2.vx = dx / dt;
      p2.vy = dy / dt;
      p2.x = nx;
      p2.y = ny;
      const travel2 = hypot10(dx, dy / 0.55);
      p2.drive = p2.speed = travel2 / dt;
      if (act2.update(dt, p2, travel2, 139 + (ny - 331) * 0.25, 1) && this.t - this.foot > 0.164) {
        this.foot = this.t;
        r.sound("step");
      }
      const grab = !!(timber && c?.idx && c.releaseAt >= 0 && !c.landed);
      const gripTarget = grab ? timed(c) ? 0.97 : 0.7 : this.held && !c.landed ? 0.48 : 0;
      this.grip += (gripTarget - this.grip) * (1 - Math.exp(-dt * (grab ? 17 : 10)));
      this.strain += (clamp18(p2.speed / 300) - this.strain) * (1 - Math.exp(-dt * 7.2));
      this.shock = timber ? boardOffset(c, nx) : 0;
      this.heel = max14(0, this.heel - dt);
      if (water.tick(dt, p2, !!r.flags.support) === "spill") {
        this.heel = 0.43;
        r.cue("drip");
      }
      if (c && nx >= c.end) {
        this.index++;
        this.press = -1;
        if (this.goal) this.goal.y = p2.y;
        if (!this.current) r.cue("bird");
      }
      if (nx >= length2 - 2.6) p2.x = length2;
      return this.done = p2.x >= length2;
    },
    render(g2) {
      paint2(g2, r, this, stages);
    }
  };
  return m;
}
var outlines = /* @__PURE__ */ new Map();
function shape3(g2, d, c = null, w = 1.8, stroke2 = "#352624") {
  let p2 = outlines.get(d);
  if (!p2) {
    p2 = new Path2D(d);
    if (outlines.size < 144) outlines.set(d, p2);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = stroke2;
    g2.stroke(p2);
  }
}
function oval16(g2, x, y, rx, ry, c, w = 0, stroke2 = "#352624") {
  g2.beginPath();
  g2.ellipse(x, y, rx, ry, 0, 0, 2 * PI13);
  g2.fillStyle = c;
  g2.fill();
  if (w) {
    g2.strokeStyle = stroke2;
    g2.lineWidth = w;
    g2.stroke();
  }
}
function lines2(g2, path6, ink19 = "#523729", w = 1.6) {
  shape3(g2, path6, null, w, ink19);
}
function shadow8(g2, x, y, w) {
  oval16(g2, x, y, w, 0.19 * w, "#31274733");
}
function blips(g2, x, y) {
  g2.save();
  g2.translate(x, y);
  const d = "M-3 -8L-12 -27 M4 -10L10 -29 M11 -4L25 -13";
  lines2(g2, d, "#fffbe4", 6.5);
  lines2(g2, d, "#91411e", 3);
  g2.restore();
}
function lorry(g2, t) {
  g2.save();
  g2.translate(0, 1.1 * sin14(24 * t));
  shape3(g2, "M-230 -130H204V-21H-229Z", "#344046");
  shape3(g2, "M-239 -212L84 -214L84 -73L-235 -73Z", "#339685");
  shape3(g2, "M-228 -209L-214 -213L-214 -85L-228 -85Z M-134 -210L-122 -210L-122 -85L-134 -85Z M-44 -210H-30V-85H-44Z M52 -210H66V-85H52Z", "#2b8073", 1.2);
  shape3(g2, "M-241 -220L86 -221L88 -208L-242 -207Z", "#5aaf96");
  shape3(g2, "M95 -224Q95 -233 104 -233L175 -233Q188 -234 192 -220L231 -129L233 -47H206C196 -113 106 -107 111 -43L96 -43Z", "#2b9884");
  shape3(g2, "M110 -218H175Q179 -219 182 -210L211 -134L111 -133Z", "#535c75");
  shape3(g2, "M116 -201L139 -215H164L118 -168Z M147 -136L187 -189L192 -176L166 -136Z", "#b4d0dc", 0);
  shape3(g2, "M98 -104L99 -121L233 -120V-103Z", "#eedec2");
  shape3(g2, "M215 -93L236 -93L237 -73L215 -70Z", "#ffd86c");
  shape3(g2, "M-194 -212L-161 -230L-112 -244L-80 -250L-37 -244L-18 -235L12 -229L31 -212Z", "#95713d");
  lines2(g2, "M-173 -218L-157 -223L-140 -224 M-126 -232L-93 -242L-80 -236M-67 -228L-57 -231L-32 -221", "#62492f", 2.8);
  lines2(g2, "M213 -128H244V-177", "#282234", 4);
  shape3(g2, "M231 -190Q231 -198 240 -200H255V-149H238Q230 -151 231 -160Z", "#486170");
  lines2(g2, "M106 -200L106 -111L107 -65 M103 -96L188 -96", "#22665d", 1.6);
  shape3(g2, "M207 -52L241 -52V-32L208 -31ZM-250 -54H-205V-31H-251Z", "#93383c");
  lines2(g2, "M111 -110H133 M-231 -83H81 M-233 -212H82", "#1e4541", 3);
  for (const x of [-169, -60, 158]) {
    oval16(g2, x, -48, 46, 48, "#283441", 2);
    oval16(g2, x, -48, 29, 30, "#bc4240", 1.8);
    oval16(g2, x, -48, 10, 10, "#d15a4c", 1.2);
    for (let j = 0; j < 7; j++) oval16(g2, x + 20 * cos11(j * 0.8976), -48 + 20 * sin14(j * 0.8976), 3, 3, "#9a3734", 1);
  }
  g2.restore();
}
function background(g2, r, m, stages) {
  const { cam, t, timber } = m;
  const pano = cam * 0.42, w = 1140;
  for (let i = Math.floor(pano / w); i <= Math.floor((pano + 960) / w); i++) {
    const k = timber ? "works" : ["works", "lane", "estate", "alley", "lane", "estate", "gate", "park", "works"][Math.max(0, i)];
    g2.save();
    g2.translate(Math.round(i * w - pano) + (i % 2 ? w + 1 : 0), 0);
    if (i % 2) g2.scale(-1, 1);
    g2.drawImage(r.assets[k] || r.assets.works, 0, -38, w + 2, 596);
    g2.restore();
  }
  if (!timber) {
    for (let i = Math.ceil((pano - 40) / w); i <= (pano + 1e3) / w; i++) {
      g2.save();
      g2.translate(i * w - pano, 0);
      shape3(g2, "M-19 -10L17 -10L20 301Q1 309 -21 300Z", "#8aabb2");
      shape3(g2, "M-14 -6L-8 -6L-9 298H-15Z", "#abcace", 0);
      shape3(g2, "M-20 74H20V87H-20Z M-20 106H20V117H-20Z", "#506877");
      shape3(g2, "M-20 208L20 207V271L-20 272Z", "#f9ce4f");
      shape3(g2, "M-20 230L20 208V222L-20 244Z M-20 259L20 236V250L-19 272Z", "#383747", 0);
      lines2(g2, "M0 0L-1 53M-12 138L-12 165M10 136L10 196", "#546d6c");
      g2.restore();
    }
    g2.fillStyle = "#c3cbe6";
    g2.fillRect(0, 304, 960, 236);
    for (let i = Math.floor(cam / 342) - 1; i <= (cam + 960) / 342; i++) {
      g2.save();
      g2.translate(i * 342 - cam, 306);
      g2.fillStyle = i % 2 ? "#c9d2eb" : "#cbd3ec";
      g2.fillRect(-1, 0, 344, 235);
      lines2(g2, "M0 2L342 2 M0 5L-3 81L2 89L-4 236 M-10 101L2 85L8 87 M0 12L342 12", "#929ebf", 1.8);
      lines2(g2, "M5 5L331 5 M5 98L-1 231", "#eaeff8", 1.7);
      for (let j = 0; j < 6; j++) {
        const x = 36 + (i + 35) * (65 + j * 9) % 270, y = 33 + (i + 12) * (j * 37 + 52) % 177;
        oval16(g2, x, y, 2 + j % 3 * 3, 1.5, "#8394be55");
      }
      if (i % 5 === 1) {
        g2.save();
        g2.translate(168, 64);
        oval16(g2, 0, 0, 47, 23, "#7890a6", 2, "#546675");
        oval16(g2, 0, 0, 40, 18, "#93a8bb", 1.4, "#4e6576");
        lines2(g2, "M-19 -9L-32 -1M-6 -12L-28 5M11 -12L-16 11M23 -9L3 12M32 -3L19 10", "#5d7089", 3.4);
        g2.restore();
      }
      g2.restore();
    }
    return;
  }
  const c = stages[1], travel2 = max14(c.age, 0) * 423;
  const lx = c.x + 432 - cam - travel2;
  if (lx > -270 && lx < 1230) {
    g2.save();
    g2.translate(lx, 300);
    g2.scale(-1, 1);
    lorry(g2, max14(c.age, 0));
    g2.restore();
  }
  g2.fillStyle = "#705444";
  g2.fillRect(0, 302, 960, 238);
  for (let j = Math.floor(cam / 240) - 1; j <= (cam + 960) / 240; j++) {
    g2.save();
    g2.translate(j * 240 - cam, 290);
    shape3(g2, "M-3 16L42 11L67 20L81 12L172 9L185 15L241 13L241 39L-4 39Z", "#987752", 1.3);
    lines2(g2, "M1 18L38 18M88 16L105 13L131 13 M158 26L169 19L193 23", "#72513c");
    lines2(g2, "M-8 5H250", "#422c29", 10);
    lines2(g2, "M-8 5H250", "#f5be42", 6);
    g2.save();
    g2.setLineDash([9, 12]);
    lines2(g2, "M0 5H236", "#46312c", 6);
    g2.restore();
    prop(g2, "cone", 3, 29, 32);
    g2.restore();
  }
}
var woods = ["#dfbf79", "#d8b771", "#dcbc78", "#e0c57e"];
function boards2(g2, m) {
  const x0 = Math.floor(m.cam / 384);
  for (let col2 = x0 - 1; col2 <= (m.cam + 960) / 384; col2++) {
    for (let row = 0; row < 4; row++) {
      const x = col2 * 384 - m.cam + row % 2 * 70, y = 320 + row * 48;
      g2.save();
      g2.translate(x, y);
      shape3(g2, "M-1 0L201 1L382 0L384 48H-1Z", woods[(row + col2 + 8) % 4], 1.9);
      lines2(g2, "M5 3L204 4 M233 4L374 4", "#ffdda0", 1.5);
      lines2(g2, row % 2 ? "M1 34L20 30L44 31M41 16L94 14M138 31L232 32L257 30M371 34L320 32 M230 11L274 12 M238 15L278 16" : "M28 9L68 9L126 12 M160 40L236 39 M271 26L311 26L327 24L350 25M359 15L384 13 M64 18L50 19 M7 33L53 33", "#9d7642", 1.5);
      for (const x2 of [12, 372]) oval16(g2, x2, 23, 3.4, 3, "#81715e", 1.2);
      if ((col2 + row) % 5 === 0) {
        oval16(g2, 118, 29, 14, 6, "#c59f63", 1.1, "#956433");
        oval16(g2, 118, 29, 6, 3, "#a37848");
      }
      if (row === 3) shape3(g2, "M0 48L384 48L384 59H0Z", "#795637", 1.4);
      g2.restore();
    }
  }
}
function flex(g2, m, c) {
  const x = c.entry - m.cam, w = 2 * c.w;
  if (x > 970 || x + w < -10) return;
  const hinge = boardOffset(c, c.entry), middle2 = boardOffset(c, c.x);
  g2.save();
  g2.translate(x, 321);
  shape3(g2, "M0 0H" + w + "V192H0Z", "#705444", 1);
  for (let part2 = 0; part2 < 2; part2++) {
    const left = part2 ? middle2 : hinge, right = part2 ? 0 : middle2;
    g2.save();
    g2.translate(part2 * w / 2, left);
    g2.transform(w / 2 / 228, (right - left) / 228, 0, 1, 0, 0);
    for (let j = 0; j < 4; j++) {
      g2.save();
      g2.translate(0, j * 48);
      shape3(g2, "M-.5 0L229 0V48H-.5Z", j % 2 ? "#c9985f" : "#d6a45f", 0);
      lines2(g2, "M0 1L228 1M0 47H228", "#755133", 1.7);
      lines2(g2, "M1 4L228 4 M42 31L95 32L113 30 M138 38L161 36L201 36", "#f6ce91", 1.4);
      lines2(g2, "M8 20L61 19L70 22L85 21 M95 15L125 13 M188 27L218 25 M147 30L162 28L186 28", "#86582d", 1.4);
      if (j === part2 + 1) oval16(g2, 114, 27, 11, 4, "#ba8042", 1.3, "#805431");
      g2.restore();
    }
    g2.restore();
  }
  for (const left of [true, false]) {
    g2.save();
    g2.translate(left ? 2 : w - 20, left ? hinge : 0);
    shape3(g2, "M1 0H17L18 190H0Z", "#f7cd5e");
    for (let n = 0; n < 7; n++) {
      shape3(g2, "M1 16L17 4V16L1 28Z", "#44342b", 0);
      g2.translate(0, 26);
    }
    g2.restore();
  }
  const active = c === m.current && m.near;
  if (active && !c.landed) {
    const amp = c.age < 0 ? 1 : clamp18(abs12(hinge + middle2) / 5);
    g2.save();
    g2.globalAlpha *= amp;
    blips(g2, 14, hinge + 3 * sin14(m.t * 6));
    if (c.idx) blips(g2, 6, 180 + hinge);
    g2.restore();
  }
  g2.restore();
}
function marketBag(g2, x, y, h, t, walk) {
  const bob = walk ? -abs12(sin14(t * 6.8) * 18) * 0.2 : 1.4 * sin14(2.2 * t);
  g2.save();
  g2.translate(x, y);
  g2.scale(-h / 300, h / 300);
  g2.translate(25, -136 + bob);
  g2.rotate(walk ? 0.1 * sin14(6.8 * t) : 0.03 * sin14(t * 2));
  shape3(g2, "M15 34L26 -27L32 -27L29 -5L36 -17L43 -15L25 37Z", "#4d8853", 1.5);
  shape3(g2, "M9 37L18 -21L24 -23L22 1L28 -9L29 -5L18 41Z", "#83b14e", 1.5);
  shape3(g2, "M17 46L25 7L31 8L25 48Z", "#e2ebb8", 1.15);
  oval16(g2, 4, 36, 14, 15, "#f1a845", 1.45);
  oval16(g2, -8, 35, 10, 11, "#cf6847", 1.4);
  shape3(g2, "M-18 28L-11 14L-3 29L12 33L20 18L28 30L29 77Q8 85 -17 76Z", "#fcf2d6", 1.6);
  lines2(g2, "M-11 18Q2 -10 19 21 M-12 67L-10 42 M21 44L23 72", "#9a7563", 1.9);
  shape3(g2, "M-14 46L24 49V59L-14 56Z", "#ec8d75", 0);
  g2.restore();
}
function passer(g2, m, c) {
  const age = max14(0, c.age), walk = c.clear;
  const go = walk ? max14(0, age - c.opened) : 0;
  const move = c.side * 55 * smooth4(age / 0.42);
  const x = c.x - m.cam - 7 * smooth4(age / 0.41) - go * 126;
  const y = mid2 + move + c.side * 14 * smooth4(go / 0.46);
  if (x < -100 || x > 1050) return;
  const h = 262 + (y - mid2) * 0.3;
  const time2 = m.t + 1.15;
  const shuffle = c.age >= 0 && age < 0.44;
  g2.save();
  shadow8(g2, x, y, h * 0.19);
  neighbour(g2, "aunt", x, y, h, time2 - 0.69, { face: -1, react: age > 0 && go < 0.65, talk: age > 0.28 && age < 0.82, walk: walk || shuffle });
  marketBag(g2, x, y, h, time2, walk || shuffle);
  if (c === m.current && m.near && !walk) blips(g2, x + 7, y - h + 5 * sin14(6 * m.t));
  g2.restore();
}
function drop2(g2, m, c) {
  const t = c.age, p2 = m.p, h = 139 + (p2.y - 331) * 0.25;
  if (t < openAt || t > landAt + 0.34) return;
  const rim = 267 + h * (0.405 + 0.11 * m.strain - 0.028 * m.grip);
  const lip4 = p2.y + m.shock - h * (0.425 + 0.027 * m.strain + 0.04 * m.grip);
  if (canLift(c) && c.releaseAt < 0) {
    const u = clamp18((t - openAt) / 0.37);
    g2.save();
    g2.translate(rim + 0.19 * h, lip4 - 5 - 19 * u);
    g2.globalAlpha *= sin14(PI13 * u);
    lines2(g2, "M-10 2L-1 -9L8 1 M0 -7L0 12", "#2c615a", 7);
    lines2(g2, "M-10 2L-1 -9L8 1 M0 -7L0 12", "#fcffed", 3.5);
    g2.restore();
  }
  if (t < 0.92) return;
  if (t >= landAt) {
    if (c.catch) {
      const u = clamp18((t - landAt) / 0.34);
      g2.save();
      g2.translate(rim, lip4 - 1);
      g2.globalAlpha *= 1 - u;
      g2.beginPath();
      g2.ellipse(0, 0, (0.04 + 0.16 * u) * h, 2 + u * 3, 0, 0, 2 * PI13);
      g2.strokeStyle = "#3f7b74";
      g2.lineWidth = 4;
      g2.stroke();
      g2.strokeStyle = "#effff7";
      g2.lineWidth = 2;
      g2.stroke();
      g2.restore();
    }
    return;
  }
  const k = clamp18((t - 0.92) / (landAt - 0.92));
  const misses = t >= closeAt ? !c.catch : c.releaseAt < 0 && !c.braced;
  const down2 = misses ? smooth4((k - 0.68) / 0.32) : 0;
  const x = rim + 30 * sin14(k * PI13) - down2 * (h * 0.43 - 24);
  const y = lip4 - 94 * 4 * k * (1 - k) + down2 * (p2.y + m.shock - lip4 - 4);
  g2.save();
  g2.translate(x, y);
  g2.rotate(0.22 + 2.8 * k);
  const size = 0.52 + 0.48 * sin14(PI13 * k);
  g2.scale(size, size);
  shape3(g2, "M0 -15C-4 -8 -10 -2 -9 3Q-9 12 0 12Q9 11 9 2Q8 -4 0 -15Z", "#9eeade", 2, "#286375");
  lines2(g2, "M-4 -1 Q-7 4 -2 6", "#fffef1", 2.6);
  g2.restore();
}
function paint2(g2, r, m, stages) {
  const { cam, t, p: p2, water } = m;
  g2.save();
  g2.lineCap = "round";
  g2.lineJoin = "round";
  background(g2, r, m, stages);
  if (m.timber) {
    boards2(g2, m);
    for (const c of stages) flex(g2, m, c);
  }
  const exit2 = m.length - cam;
  if (exit2 < 1130) {
    shadow8(g2, exit2, 340, 33);
    prop(g2, "pot", exit2, 340, 75);
    shadow8(g2, exit2 + 95, 402, 54);
    neighbour(g2, "dog", exit2 + 95, 402, 85, t, { face: -1, react: true });
  }
  const street2 = !m.timber, behind = stages[0].side < 0;
  if (street2 && behind) passer(g2, m, stages[0]);
  const h = 139 + (p2.y - 331) * 0.25, wet = m.heel > 0;
  const a = Object.create(m.act);
  a.shown = 2;
  if (wet) {
    const heel = sin14(m.heel / 0.43 * PI13);
    a.feet = m.act.feet.map((f, i) => i ? { ...f, lift: f.lift + 29 * heel } : f);
  }
  const risk = water.danger, foot2 = p2.y + m.shock;
  const effort = m.timber && m.current?.age < 0 && !m.near || wet;
  const pace3 = m.strain * (effort ? 0.93 : 0.72);
  shadow8(g2, 267, foot2, h * 0.32);
  drawKid(g2, { x: 267, y: foot2 }, a, h, t, {
    profile: true,
    shoes: true,
    carry: "full",
    rush: pace3,
    slosh: water.level,
    danger: risk,
    proudCatch: m.timber && timed(stages[1]) && between2(stages[1].age, landAt + 0.07, landAt + 0.87),
    steady: m.grip,
    look: 1,
    speaking: t < m.tipEnd ? 0.45 + 0.33 * sin14(t * 20) : m.blocked ? 0.3 : 0.21
  });
  if (wet) {
    const k = 1 - m.heel / 0.43;
    for (let i = 0; i < 3; i++) oval16(g2, 290 + (-16 + i * 22) * k, foot2 - 6 - (i === 1 ? 26 : 14) * sin14(PI13 * k), 3.2 * (1 - k), 5 * (1 - k), "#a3f3e9", 1.2, "#437482");
  }
  if (street2 && !behind) passer(g2, m, stages[0]);
  if (m.blocked || risk > 0.64) blips(g2, 314, foot2 - h + 8);
  if (m.timber) drop2(g2, m, stages[1]);
  g2.restore();
}

// park12.js
var { sin: sin15, cos: cos12, PI: PI14, abs: abs13, min: min15, max: max15 } = Math;
var clamp19 = (n, a = 0, b = 1) => max15(a, min15(b, n));
var smooth5 = (x) => clamp19(x) ** 2 * (3 - 2 * clamp19(x));
var finish = 2460;
var pace2 = 235;
var anchor = 253;
var middle = 408;
var shrub = 1365;
var ballY = 345;
function trail(d, team) {
  const curve2 = smooth5((d - 180) / 580) - smooth5((d - 1280) / 760);
  return middle + (team ? -52 : 47) * curve2;
}
var shade4 = "#52372742";
var outline = "#3e2d2b";
function oval17(g2, x, y, w, h, c, edge = 0, a = 0) {
  g2.beginPath();
  g2.ellipse(x, y, w, h, a, 0, 2 * PI14);
  g2.fillStyle = c;
  g2.fill();
  if (edge) {
    g2.lineWidth = edge;
    g2.strokeStyle = outline;
    g2.stroke();
  }
}
var cache3 = /* @__PURE__ */ new Map();
function cel5(g2, s, c, w = 1.6, ink19 = outline) {
  let p2 = cache3.get(s);
  if (!p2) {
    p2 = new Path2D(s);
    cache3.set(s, p2);
  }
  if (c) {
    g2.fillStyle = c;
    g2.fill(p2);
  }
  if (w) {
    g2.lineWidth = w;
    g2.strokeStyle = ink19;
    g2.stroke(p2);
  }
}
function pathMark(g2, x, y, team, side, lit) {
  g2.save();
  g2.translate(x, y + side * 6);
  g2.rotate(-0.24 * side);
  const color2 = lit ? team ? "#286991" : "#964426" : "#a8794650";
  if (team) {
    cel5(g2, "M-5 -5Q9 -9 14 -1Q16 8 -4 6Z M-8 -4L-8 5Q-18 7 -17 0Q-17 -6 -8 -4Z", color2, 1.4, "#fff3cc");
  } else {
    cel5(g2, "M-6 -2C-8 -7 -5 -11 0 -7Q7 0 0 7Q-7 11 -6 2Z", color2, 1.2, "#fff3cc");
    for (let i = -1; i <= 1; i++) oval17(g2, 10 - abs13(i) * 4, i * 7, 3.8, 2.7, color2, 0, i * 0.42);
  }
  g2.restore();
}
function flags(g2, x, y, team) {
  g2.save();
  g2.translate(x, y);
  oval17(g2, 0, 1, 20, 4, shade4);
  cel5(g2, "M-3 0L-2 -100L2 -100L3 0Z", "#fff5de");
  oval17(g2, 0, -103, 5, 5, "#ffc135", 1.4);
  cel5(g2, "M2 -99Q15 -105 34 -95L60 -92L39 -78Q20 -83 2 -75Z", team ? "#4588c1" : "#e06441");
  cel5(g2, "M9 -95L15 -86L8 -80M19 -96L25 -88L19 -83", null, 3, "#fff8d5");
  g2.restore();
}
function planeTree(g2, x) {
  g2.save();
  g2.translate(x, 0);
  cel5(g2, "M-43 292Q-25 264 -23 225L-25 148L-81 93L-68 76L-17 114L-18 45L14 51L13 141L70 84L84 100L22 175L22 246L40 291Z", "#82613e", 2.1, "#433b2c");
  cel5(g2, "M-36 290L-17 252L-21 143L-66 100L-13 133L-13 57L-2 47L1 108L-11 148L-8 172L4 184L5 274L20 290Z", "#654931", 0);
  cel5(g2, "M-8 254L-11 188M5 227L6 175L49 123M11 269L8 246", null, 1.8, "#977c52");
  for (const [u, v, hue] of [[8, 85, "#236e42"], [-49, 68, "#439745"], [55, 28, "#488e3e"], [3, 3, "#7bc049"]]) {
    g2.save();
    g2.translate(u, v);
    cel5(g2, "M-42 31Q-61 42 -67 25Q-86 11 -70 -3Q-73 -30 -47 -24Q-45 -55 -12 -42Q0 -61 22 -42Q50 -52 54 -21Q79 -12 68 4Q76 22 50 21Q28 50 7 35Q-17 50 -42 31Z", hue, 1.5, "#25552e");
    cel5(g2, "M-43 24Q-39 11 -32 21M-18 -14Q-23 -23 -33 -18M19 15Q29 10 35 13M-4 0L-9 -7", null, 4, "#20563870");
    g2.restore();
  }
  g2.restore();
}
function background2(g2, assets2, d) {
  const img = assets2.park, { width: w, height: h } = img;
  const offset = d * 0.177;
  const parallax = [img, assets2.lane || img, assets2.estate || img, img, assets2.lane || img];
  for (let i = 0; i < parallax.length; i++) {
    const x = i * 960 - offset;
    if (x > 960 || x < -960) continue;
    const tile = parallax[i];
    g2.save();
    g2.translate(x, 0);
    g2.drawImage(tile, -0.5, 0, 961, 540);
    if (tile !== img) {
      g2.fillStyle = "#e9c689";
      g2.fillRect(0, 286, 960, 16);
      g2.fillStyle = "#50807928";
      g2.fillRect(0, 185, 960, 100);
      g2.beginPath();
      for (let j = 0; j < 1040; j += 18) {
        g2.moveTo(j - 62, 185);
        g2.lineTo(j, 286);
        g2.moveTo(j, 185);
        g2.lineTo(j - 62, 286);
      }
      g2.strokeStyle = "#263237a0";
      g2.lineWidth = 0.9;
      g2.stroke();
      for (let j = 0; j < 960; j += 160) {
        g2.save();
        g2.translate(j, 0);
        cel5(g2, "M-3 292L-3 180L3 180L3 292Z", "#47605d", 1.25);
        cel5(g2, "M0 182H160M0 286H160", null, 4, "#343e40");
        cel5(g2, "M1 183H160", null, 1, "#708081");
        g2.restore();
      }
    }
    g2.restore();
  }
  for (let i = 1; i < 5; i++) {
    const x = i * 960 - offset;
    if (x > -128 && x < 1088) planeTree(g2, x);
  }
  const v = d % 960;
  for (let i = 0; i < 2; i++) {
    g2.drawImage(img, 0, h * 302 / 540, w, h * 238 / 540, i * 960 - v - 0.7, 302, 961.4, 238);
  }
  for (let i = 0; i < 12; i++) {
    let k = Math.floor(d / 91) + i, x = k * 91 - d;
    oval17(g2, x, 320 + k * 67 % 203, 3 + k % 9, 1.4, "#b488494f", 0, 0.08);
    oval17(g2, x + 10, 321 + k * 67 % 203, 2, 1.4, "#b488496d");
  }
}
function bush(g2, x, t, shake) {
  g2.save();
  g2.translate(x, ballY - 12);
  oval17(g2, 0, 0, 75, 9, shade4);
  g2.rotate(shake ? 0.055 * sin15(t * 33) : 0.013 * sin15(t * 3));
  cel5(g2, "M-65 0Q-84 -26 -56 -35Q-61 -63 -28 -60Q-6 -91 22 -63Q58 -74 57 -42Q87 -23 61 1Z", "#56974d", 1.7, "#2f593c");
  cel5(g2, "M-58 -32Q-49 -54 -34 -48Q-13 -70 0 -50Q22 -62 40 -44L44 -52Q22 -64 20 -57Q-7 -86 -25 -55Q-56 -59 -58 -32Z", "#91c85e", 0);
  cel5(g2, "M-30 -16Q-26 -25 -18 -19M13 -24Q19 -34 24 -27M35 -10Q44 -19 52 -14", null, 3, "#387342");
  if (shake) cel5(g2, "M-39 -72L-55 -87M-18 -80L-17 -102M5 -76L16 -92", null, 4, "#fff6cf");
  g2.restore();
}
function picture2(g2, m, r) {
  const { d, t, team, y, a } = m, dx = anchor - d, roles = [];
  const add = (z, fn) => roles.push([z, fn]);
  const mark2 = (x) => trail(x, team);
  g2.lineCap = "round";
  g2.lineJoin = "round";
  background2(g2, r.assets, d);
  for (let k = Math.floor((d - anchor) / 77); k * 77 < d + 760; k++) {
    const x = k * 77;
    if (x >= 0 && x <= finish) pathMark(g2, x + dx, mark2(x), team, k & 1 ? -1 : 1, x > d - 50);
  }
  const end = finish + dx;
  if (end < 1040) {
    flags(g2, end, 313, team);
    g2.beginPath();
    g2.moveTo(end, 316);
    g2.lineTo(end, 507);
    g2.lineWidth = 6;
    g2.strokeStyle = "#fff7d7";
    g2.stroke();
    add(507, () => flags(g2, end, 507, team));
  }
  for (const [x, kind] of [[510, "girl"], [1730, "kazama"], [2190, "lady"]]) {
    if (x + dx < -80 || x + dx > 1040) continue;
    const h2 = kind === "lady" ? 205 : 104;
    add(312, () => {
      oval17(g2, x + dx, 312, h2 * 0.26, 6, shade4);
      neighbour(g2, kind, x + dx, 312, h2, t, { face: x > d ? -1 : 1, react: abs13(x - d) < 249, pumpkin: false });
    });
  }
  const moving = m.velocity > 8;
  if (team) {
    const open2 = smooth5((d - 190) / 530), joined = m.inLine;
    for (let i = 0; i < 3; i++) {
      const rear = i === 2;
      const rel = rear ? 182 - 40 * open2 - 268 * joined : 300 + 114 * i - 85 * open2;
      const w = d + rel, x = anchor + rel;
      const z = rear ? mark2(w) + 40 * open2 - 100 * sin15(PI14 * joined) : mark2(w);
      const h2 = 200 + (z - 360) * 0.16;
      add(z, () => {
        oval17(g2, x, z, h2 * 0.24, 7, shade4);
        const looking = rear && !m.joined && d > 420 && d < 1200;
        neighbour(g2, "runner", x, z, h2, moving ? w / 202 + i * 0.31 : t, {
          walk: moving && !looking,
          face: looking ? -1 : 1,
          react: looking,
          talk: looking && sin15(t * 4) > 0,
          variant: i
        });
      });
    }
    if (!m.joined && d > 360 && d < 1550) {
      g2.save();
      g2.translate(anchor + 79, mark2(d));
      g2.scale(1, 0.36);
      oval17(g2, 0, 0, 36 + 3 * sin15(t * 8), 34, "#fff0ab99");
      g2.lineWidth = 4;
      g2.strokeStyle = "#fffced";
      g2.stroke();
      g2.restore();
    }
  } else {
    const ballX = shrub + dx, q = m.fetch;
    const approach2 = smooth5(q / 0.73), back2 = smooth5((q - 0.8) / 0.77);
    const blend = approach2 - back2;
    const lead = 175 + 22 * sin15(d / 96), base3 = anchor + lead;
    const dogX = base3 + (ballX - 33 - base3) * blend;
    const dogY = mark2(d + lead) + (ballY + 14 - mark2(d + lead)) * blend;
    const facing = m.waiting && q <= 0 && t % 2 < 1 ? -1 : 1;
    const sniff = sin15(PI14 * clamp19((q - 0.57) / 0.44));
    const retrieving = q > 0 && q < 1.58;
    const h2 = 78 - 6 * blend;
    const ballLift = m.waiting && q <= 0 ? 10 * max15(0, sin15(t * 5)) : 0;
    bush(g2, ballX, t, m.waiting && q <= 0 || sniff > 0.28);
    if (!m.found) {
      oval17(g2, ballX, ballY, 22, 5, shade4);
      prop(g2, "ball", ballX, ballY - ballLift, 40, 0.09 * ballLift);
    }
    add(dogY, () => {
      oval17(g2, dogX, dogY, 47, 7, shade4);
      neighbour(g2, "dog", dogX, dogY, h2, t, { walk: moving || retrieving, face: facing, react: m.waiting || m.found, talk: m.waiting && !m.found });
      if (m.found) {
        const lift2 = moving || retrieving ? 1.8 * abs13(sin15(t * 13.4)) : 0;
        prop(g2, "ball", dogX + 45, dogY - h2 * 0.44 + 19 - lift2, 39, q * 0.3);
      }
    });
  }
  const h = m.height;
  add(y, () => {
    oval17(g2, anchor, y, h * 0.34, 9, shade4);
    if (m.velocity > 204) {
      for (let j = 0; j < 3; j++) {
        const q = (d / 140 + j * 0.33) % 1;
        oval17(g2, anchor - 24 - 84 * q, y + 4 - 13 * q, 2 + 9 * q, 1 + 5 * q, "rgba(255,245,205," + 0.7 * (1 - q) + ")");
      }
    }
    drawKid(g2, { x: anchor, y }, a, h, t, {
      rush: 0.7 * m.velocity / pace2,
      steady: 0.18,
      speaking: m.sub ? 0.45 : 0,
      shoes: true,
      carry: "full",
      slosh: m.slosh,
      mood: m.waiting ? "wow" : m.found || m.joined ? "smile" : "impish",
      tilt: m.slosh * 0.09,
      look: 1
    });
  });
  for (const [, fn] of roles.sort((a2, b) => a2[0] - b[0])) fn();
}
function park(r, saved) {
  const team = r.flags.park === "team";
  const valid2 = saved?.team === team && Number.isFinite(saved.d) && Number.isFinite(saved.y);
  const start2 = valid2 ? finish * clamp19(saved.d / (saved.version === 15 ? finish : 17e3)) : 0;
  const restored = valid2 && saved.version === 15;
  const m = {
    d: start2,
    y: valid2 ? clamp19(saved.y, 327, 491) : middle,
    velocity: 0,
    t: 0,
    team,
    goal: null,
    a: new Acting(1),
    vy: 0,
    slosh: 0,
    stumble: 0,
    help: 0,
    lastFoot: 0,
    blocked: false,
    info: "",
    speech: 0,
    auto: false,
    pause: 0,
    fetch: restored && saved.found ? 2 : 0,
    found: !!(restored && saved.found),
    joined: !!(restored && saved.joined),
    inLine: restored && saved.joined ? 1 : 0,
    get progress() {
      return this.d / finish;
    },
    get h() {
      return this.height;
    },
    get screenX() {
      return anchor;
    },
    get screenY() {
      return this.y;
    },
    get height() {
      return 143 + (this.y - 360) * 0.16;
    },
    get stage() {
      return this.d > 1770 ? 7 : this.d > 615 ? 1 : 0;
    },
    get waiting() {
      return !team && !this.fetch && this.d > 655 && this.d < 1130;
    },
    get label() {
      if (this.waiting) return "等小白";
      if (team && this.d < 1460 && !this.joined && !this.auto) return "跟隊";
      if (this.auto) return "停步";
      return this.d > 1700 ? "返屋企" : team ? "跟隊" : "跟小白";
    },
    get task() {
      if (this.waiting) return "停一步讓小白拾球，或繼續走";
      if (this.fetch > 0 && !this.found) return "小白向草叢跑去了！";
      if (team && this.d > 345 && this.d < 1460 && !this.joined) return "靠近藍色鞋印入隊，也可沿旁邊走";
      if (this.d > 1700) return "向右穿過白線就到家了";
      if (this.joined) return "留意跑步隊的腳步，跟着轉彎";
      return team ? "向右推或點跑步隊跟上" : "向右推或點小白跟上";
    },
    get sub() {
      return this.t < this.speech ? this.info : "";
    },
    say(s, duration2 = 1.78) {
      this.info = s;
      this.speech = this.t + duration2;
    },
    save() {
      return { version: 15, d: this.d, y: this.y, team, found: this.found, joined: this.joined };
    },
    lineAt(d) {
      return trail(d, team);
    },
    tap(x, y) {
      if (!Number.isFinite(x + y)) return;
      if (this.waiting && x > anchor + 72 && y > 209 && y < 483) {
        this.auto = false;
        this.goal = null;
        this.retrieve();
        return;
      }
      this.auto = x > anchor + 36;
      this.goal = this.auto && y > 421 ? clamp19(y, 327, 491) : null;
    },
    drag(x, y) {
      if (!Number.isFinite(x + y)) return;
      this.auto = x > anchor + 36;
      this.goal = this.auto ? clamp19(y, 327, 491) : null;
    },
    answer() {
      if (this.waiting) {
        this.auto = false;
        this.retrieve();
      } else this.auto = this.label !== "停步";
      this.goal = null;
    },
    retrieve() {
      if (!this.waiting) return;
      this.fetch = 1e-3;
      r.sound("swish");
      this.say("吓？今晚加餸呀？", 1.04);
    },
    tick(dt, x = 0, y = 0) {
      if (this.d >= finish) return true;
      if (!(dt > 0)) return false;
      this.t += dt;
      const old = this.d, oldY = this.y, stick = abs13(x) > 0.12 || abs13(y) > 0.12;
      if (stick) {
        this.auto = false;
        this.goal = null;
      }
      const guide3 = trail(old + 42, team);
      const forward = this.auto ? 1 : x > 0.12 ? clamp19(x * 1.14) : 0;
      const sy = this.auto ? clamp19(((this.goal ?? guide3) - this.y) / 18, -1, 1) : y;
      this.vy += (sy * 172 - this.vy) * (1 - Math.exp(-dt * 19));
      this.y = clamp19(this.y + this.vy * dt, 327, 491);
      this.velocity += (forward * pace2 - this.velocity) * (1 - Math.exp(-dt * (forward ? 14 : 30)));
      if (this.velocity < 0.15) this.velocity = 0;
      this.d = min15(finish, old + this.velocity * dt);
      const dx = this.d - old, dy = this.y - oldY;
      const travel2 = Math.hypot(dx, dy / 0.55);
      const p2 = { x: this.d, y: this.y, speed: travel2 / dt, vx: dx / dt, vy: dy / dt, drive: pace2 };
      if (this.a.update(dt, p2, travel2, this.height, 1) && this.t > this.lastFoot + 0.2) {
        this.lastFoot = this.t;
        r.sound("step");
      }
      if (old === 0 && dx > 0) this.say(team ? "借問聲，隊尾喺邊呀？" : "小白，帶路呀！");
      if (team) {
        if (!this.joined && this.d > 575 && this.d < 1460 && abs13(this.y - guide3) < 24) {
          this.joined = true;
          this.say("我係……豆腐隊代表！");
          r.sound("swish");
        }
        if (this.joined) this.inLine = min15(1, this.inLine + dt * 0.86);
      } else {
        if (this.waiting && this.velocity < 18) {
          this.pause += dt;
          if (this.pause > 0.32) this.retrieve();
        } else this.pause = 0;
        if (this.fetch > 0) {
          this.fetch = min15(2, this.fetch + dt);
          if (this.fetch >= 0.74 && !this.found) {
            this.found = true;
            r.sound("bounce");
            this.say("嘩，小白，你隻嘴咁方便嘅！");
          }
        }
      }
      if (old < 1850 && this.d >= 1850) this.say(team ? this.joined ? "全隊，向屋企跑！" : "我行呢邊仲快！" : this.found ? "一個捧豆腐，一個擔住個波。" : "媽媽，我哋返嚟喇！");
      const wobble = clamp19(p2.vy * 27e-4 + 0.23 * sin15(this.d / 41) * this.velocity / pace2, -1, 1);
      this.slosh += (wobble - this.slosh) * (1 - Math.exp(-dt * 14));
      return this.d >= finish;
    },
    render(g2) {
      picture2(g2, this, r);
    }
  };
  return m;
}

// feature.js
var games = { wander: (r, s) => neighbourhood(r, "wander", s), doorstep, toys, run: chase, vendor: vendor2, map: mapWalk, market, cafe, bridge: bridgeRun, park };
var arrival = {
  sprint: "run",
  next: "vendor",
  pay: "vendor",
  take: "vendor",
  turn: "map",
  dodge: "market",
  through: "market",
  sitting: "cafe",
  around: "bridge",
  plank: "bridge",
  path: "park",
  team: "park"
};
var leadIn = { run: "chase", market: "pumpkin", bridge: "works", park: "park" };
var nextShot = {
  comic: "errand",
  ask: "errand",
  leave: "chase",
  sprint: "stop",
  join: "queue",
  next: "lost",
  pay: "lost",
  take: "lost",
  turn: "kazama",
  market: "kazama",
  cafe: "works",
  sitting: "works",
  rested: "works",
  works: "works",
  around: "park",
  plank: "park",
  passed: "park",
  park: "park",
  team: "home",
  path: "home",
  gate: "home",
  indoor: "home",
  deliver: "grab",
  placed: "grab",
  decide: "grab"
};
var baseCues = { errand: "errand", stop: "call", queue: "line", take: "take", lost: "lost", kazama: "kazama", cafe: "couple", home: "home", proud: "proud", grab: "grab" };
var activityNames = { wander: "自由散步", doorstep: "小白的皮球", toys: "小車入庫", run: "追上單車", vendor: "豆腐小幫手", map: "迷路了", market: "南瓜大逃亡", cafe: "隔籬枱的秘密", bridge: "道路工程", park: "公園衝刺", home: "客廳大作戰" };
var Feature = class extends Episode {
  constructor(assets2, audio2, save2 = null, movie = null) {
    super(assets2, audio2, save2);
    this.films = movie;
    this.music = new ActionMusic(audio2);
    this.mini = null;
    this.reel = null;
    this.eventId = "";
    this.wired = true;
    this.flags.plays ??= {};
    this.flags.stageTimes ??= {};
    this.dailyNext = this.t + 0.6;
    this.dailyPart = 0;
    if (!save2) {
      this.watch("horn", () => {
        this.enter("comic", true);
        this.callAt = this.t;
        this.audio.say(1);
      });
    } else {
      const old = this.flags.play?.id;
      if (old === "wander" && !this.flags.trial && !["placed", "decide", "photo"].includes(this.step)) this.beginActivity("wander", this.flags.play.state);
      else if (old === "toys" && ["comic", "ask"].includes(this.step)) this.beginActivity("toys", this.flags.play.state);
      else {
        if (old && old !== this.arrivalId) {
          delete this.flags.play;
          this.save();
        }
        if (this.step === "rested" && this.flags.seat === "pass") this.spawn(754, 419);
        this.onArrival(true);
      }
    }
  }
  get arrivalId() {
    return (this.flags.trial || this.flags.play?.id === "doorstep") && this.step === "gate" ? "doorstep" : arrival[this.step];
  }
  get name() {
    return this.mini ? activityNames[this.eventId] : this.step === "free" ? "午後的客廳" : super.name;
  }
  get who() {
    if (this.callAt != null && this.step === "comic" && this.t - this.callAt < (this.audio.language === "zh" ? 4.255 : 4.137))
      return [1, this.t - this.callAt];
    return super.who;
  }
  stopLine() {
    this.callAt = null;
    super.stopLine();
  }
  speaking(kind) {
    return kind === "mom" && this.who?.[0] === 1 ? this.audio.mouth || 0 : super.speaking(kind);
  }
  get nearest() {
    if (!this.reel && !this.mini && this.step === "gate" && this.p.x < 238 && !this.flags.plays.doorstep) return ["", "傳波"];
    return this.mini ? ["", this.mini.label] : this.reel ? ["", "接手"] : super.nearest;
  }
  get task() {
    return this.mini?.task || super.task;
  }
  get hint() {
    if (this.reel) return this.films?.prompt || "";
    if (!this.mini && this.step === "gate" && !this.flags.plays.doorstep && this.still > 2.7) return "點門口回家，或點小白玩傳球";
    return this.mini ? this.mini.task : super.hint;
  }
  get text() {
    if (this.reel) {
      const s = shots[this.reel.id];
      return s.sub.find(([a, b]) => this.reel.t >= a && this.reel.t < b)?.[2] || "";
    }
    if (this.mini) return this.mini.sub || "";
    if (this.who && this.step === "comic" && !(this.bubbleEnd > this.t))
      return this.t - this.callAt < (this.audio.language === "zh" ? 2.85 : 2.58) ? "小新，幫我買嚿豆腐呀！" : "媽媽騰唔出手呀！";
    return super.text;
  }
  get shot() {
    return this.reel || !this.mini && super.shot;
  }
  get plate() {
    return this.mini ? activityNames[this.eventId] : super.plate;
  }
  prime(step) {
    const key2 = this.flags.trial && step === "next" ? "home" : nextShot[step];
    if (key2 && !this.reel) this.films?.prime(key2, this.audio.language);
  }
  watch(id, after, fallback) {
    this.stopLine();
    this.audio.stopMusic();
    this.music.clear();
    this.audio.environment?.("film");
    this.dailyNext = this.t + 2;
    this.reel = { id, after, fallback, t: 0 };
    this.films?.show(id, this.audio.language);
  }
  finishFilm(failed = false) {
    const q = this.reel;
    if (!q) return;
    this.films?.stop();
    this.reel = null;
    this.audio.environment?.(this.place);
    this.dailyNext = this.t + 0.8;
    this.axisBlock = this.axisHeld;
    if (failed && q.fallback) {
      q.fallback();
      return;
    }
    q.after();
  }
  beginActivity(id, prior) {
    this.stopLine();
    this.audio.stopMusic();
    this.music.clear();
    this.eventId = id;
    this.miniAge = 0;
    this.lastSave = -1;
    this.audio.environment?.(id === "vendor" || id === "map" ? id : this.place);
    this.axisBlock = this.axisHeld;
    this.p.stop();
    this.selected = null;
    this.mini = games[id](this, id === "wander" ? prior || { zone: this.place } : prior);
    this.dailyNext = this.t + 0.9;
    this.save();
    this.prime(this.step);
  }
  save() {
    if (this.mini && this.step === "free") {
      this.lastSave = this.miniAge;
      return;
    }
    if (this.mini) {
      const state = this.mini.save?.() || {};
      this.flags.play = { id: this.eventId, state };
      this.lastSave = this.miniAge;
    }
    super.save();
  }
  complete() {
    const id = this.eventId;
    this.flags.plays[id] = true;
    delete this.flags.play;
    this.mini = null;
    this.eventId = "";
    this.axisBlock = this.axisHeld;
    this.stopLine();
    this.audio.stopMusic();
    this.music.clear();
    this.audio.environment?.(this.place);
    this.age = 0;
    this.still = 0;
    this.fadeAt = this.t;
    switch (id) {
      case "wander":
        if (this.step === "free") {
          this.enter("free", true);
          return;
        }
        this.message("回到剛才的差事");
        this.save();
        return;
      case "vendor":
        this.flags.steps = 3;
        this.enter(this.flags.trial ? "gate" : "lost", true);
        return;
      case "doorstep":
        this.cue("door");
        this.enter("indoor", true);
        return;
      case "map":
        this.enter("backstreet", true);
        this.line("認得喇！頭先就係喺呢度轉彎。");
        return;
      case "market":
        this.enter("cafe", true);
        return;
      case "cafe":
        this.flags.chat = 1;
        this.enter("rested", true);
        return;
      case "bridge":
        this.enter("passed", true);
        return;
      case "park":
        this.enter("gate", true);
        return;
      case "run":
        this.bikeX = 719;
        this.spawn(507, 433);
        this.hornTime = 2.4;
        this.cue("wheel");
        break;
      case "toys":
        this.line("泊好車，輪到我出發喇！");
        break;
    }
    this.save();
    this.prime(this.step);
  }
  enter(step, force = false, resumed = false) {
    if (step === "works" && this.step === "cafe") this.flags.seat = "pass";
    if (step === "rested") force = true;
    if (step === "photo") this.flags.finishTime ??= Math.floor(this.elapsed);
    super.enter(step, force, resumed);
    if (step === "rested" && this.flags.seat === "pass") this.spawn(754, 419);
    if (this.wired) this.onArrival(resumed);
  }
  onArrival(resumed = false) {
    const eventId = this.arrivalId;
    if (eventId && !this.flags.plays[eventId]) {
      const prev2 = this.flags.play?.id === eventId ? this.flags.play.state : null;
      const start2 = () => this.beginActivity(eventId, prev2);
      const film = leadIn[eventId];
      if (film && !resumed) this.watch(film, start2);
      else start2();
      return;
    }
    if (!resumed && this.step === "deliver") {
      this.watch("home", () => {
        this.reply = true;
        this.cue("reply");
        this.prime("deliver");
      }, () => this.cue("home"));
      return;
    }
    if (!resumed && this.step === "lost") {
      this.watch("lost", () => this.prime("turn"), () => super.cue("lost"));
      return;
    }
    if (this.step === "splash") {
      this.watch("grab", () => this.enter("photo"), () => this.cue("grab"));
      return;
    }
    this.prime(this.step);
  }
  moment(id, duration2, after) {
    let film = { coin: "errand", stop: "stop", queue: "queue", first: "take" }[id];
    if (id === "friend" && this.flags.market === "hello") film = "kazama";
    if (!film) return super.moment(id, duration2, after);
    this.p.stop();
    this.selected = null;
    this.circle = null;
    this.watch(film, after, () => {
      this.cue(baseCues[film]);
      super.moment(id, duration2, after);
    });
  }
  cue(id, offset = 0, pan = 0) {
    if (this.wired && id === "lost" && this.step === "lost" && this.flags.steps === 3) return;
    return super.cue(id, offset, pan);
  }
  act(id) {
    if (this.mini || this.reel) return;
    if (id === "passBall" && this.step === "gate" && !this.flags.plays.doorstep) {
      this.beginActivity("doorstep");
      return;
    }
    if (id === "wander" && this.step === "free" && !this.flags.trial) {
      this.beginActivity("wander");
      return;
    }
    if (id === "toy") {
      this.room.endCookie?.("toy");
      this.flags.book = true;
      this.beginActivity("toys");
      return;
    }
    if (id === "listen" && this.flags.plays.cafe) {
      this.line("我想知豆腐加蛋黃醬得唔得喎。");
      this.sound("chuckle");
      return;
    }
    super.act(id);
  }
  noteAim() {
    if (!this.mini) super.noteAim();
  }
  release(cancelled = false) {
    this.mini?.release?.(cancelled);
  }
  answer() {
    if (this.reel) return this.finishFilm();
    if (this.mini) {
      this.mini.answer();
      return;
    }
    if (this.step === "gate" && this.p.x < 238 && !this.flags.plays.doorstep) {
      this.act("passBall");
      return;
    }
    super.answer();
  }
  tap(x, y) {
    if (this.reel) return this.finishFilm();
    if (!this.mini && this.step === "gate" && !this.flags.plays.doorstep && Math.hypot(x - 149 - 26 * Math.sin(this.t * 1.8), y - 299) < 85) {
      this.act("passBall");
      return;
    }
    if (this.mini) {
      if (this.eventId === "toys" && x >= 759 && x <= 952 && y >= 77 && y <= 146) {
        this.complete();
        this.line("啲積木留返陣間先砌。");
        return;
      }
      this.mini.tap(x, y);
      return;
    }
    super.tap(x, y);
  }
  tick(dt, x = 0, y = 0) {
    const before2 = this.elapsed, chapter = this.chapter;
    this.advanceMission(dt, x, y);
    if (!this.flags.trial && this.elapsed > before2) {
      this.flags.stageTimes ??= {};
      this.flags.stageTimes[chapter] = (this.flags.stageTimes[chapter] || 0) + (this.elapsed - before2);
    }
    const dedicated = ["run", "market", "cafe", "park", "wander"].includes(this.eventId);
    if (!this.reel && !this.cut && !this.choice && !dedicated && !["opening", "placed", "decide", "splash", "hug", "photo"].includes(this.step) && this.t >= this.dailyNext) {
      const parts2 = [["second", 8.2], ["third", 11.67], ["retort", 1.07], ["cafe", 12.78]];
      const [part2, len2] = parts2[this.dailyPart++ % parts2.length];
      this.audio.phrase?.(part2);
      this.dailyNext = this.t + len2 + 2;
    }
  }
  advanceMission(dt, x = 0, y = 0) {
    if (!this.mini && !this.reel) return super.tick(dt, x, y);
    if (this.step !== "free") this.elapsed += dt;
    this.t += dt;
    const held2 = Math.hypot(x, y) > 0.12, fresh = held2 && !this.axisHeld;
    this.axisHeld = held2;
    if (!held2) this.axisBlock = false;
    if (this.reel) {
      if (fresh) {
        this.finishFilm();
        return;
      }
      const m = this.reel;
      if (this.films) {
        const state = this.films.update(dt);
        m.t = this.films.time;
        if (state) this.finishFilm(state < 0);
      } else {
        m.t += dt;
        if (m.t >= shots[m.id].duration) this.finishFilm();
      }
      return;
    }
    if (this.axisBlock) x = y = 0;
    const a = this.mini;
    this.miniAge += dt;
    if (a.tick(dt, x, y)) {
      this.complete();
      return;
    }
    if (this.miniAge - this.lastSave >= 1.25) this.save();
    if (!a.isOuting) this.music.activity(dt, this.eventId, a);
  }
  render(g2) {
    if (this.reel && this.films?.render(g2)) return;
    if (!this.mini) {
      super.render(g2);
      return;
    }
    g2.save();
    g2.lineCap = "round";
    g2.lineJoin = "round";
    this.mini.render(g2);
    if (this.eventId === "toys") {
      g2.fillStyle = "#34271de8";
      g2.beginPath();
      g2.roundRect(778, 88, 158, 46, 10);
      g2.fill();
      g2.fillStyle = "#fff8dd";
      g2.font = "bold 22px sans-serif";
      g2.textAlign = "center";
      g2.textBaseline = "middle";
      g2.fillText("返回客廳", 857, 112);
    }
    g2.restore();
  }
};

// reel12.js
function makeReel() {
  const v = document.createElement("video");
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("webkit-playsinline", "");
  v.preload = "auto";
  v.disablePictureInPicture = true;
  v.controls = false;
  v.setAttribute("aria-hidden", "true");
  v.tabIndex = -1;
  Object.assign(v.style, { position: "fixed", width: "2px", height: "2px", left: "0px", top: "0px", opacity: ".001", pointerEvents: "none" });
  document.body.prepend(v);
  let generation = 0, playing = false, held2 = false, audible = true, blocked2 = false, failed = false;
  let at5 = -1, stall = 0, ever = false, id = "", language = "ja", source = "";
  const supported = !!v.canPlayType("video/mp4");
  function setSource(path6) {
    if (path6 === source) return;
    source = path6;
    v.src = path6;
    v.load();
  }
  function prime(key2, lang) {
    if (!playing && supported && shots[key2]) setSource(shots[key2][lang]);
  }
  function start2() {
    if (!playing || held2 || failed) return;
    const token = generation;
    v.muted = !audible;
    v.play()?.catch(() => {
      if (generation !== token || held2 || !playing) return;
      blocked2 = audible;
      v.muted = true;
      v.play()?.catch(() => {
        if (token === generation && !held2) failed = true;
      });
    });
  }
  function show(key2, lang, offset = 0) {
    const spec = shots[key2];
    generation++;
    playing = true;
    id = key2;
    language = lang;
    blocked2 = false;
    failed = !supported;
    at5 = -1;
    ever = false;
    stall = 0;
    if (failed) return;
    v.pause();
    setSource(spec[lang]);
    try {
      v.currentTime = offset;
    } catch {
    }
    start2();
  }
  function stop2() {
    generation++;
    playing = false;
    v.pause();
  }
  return {
    show,
    prime,
    stop: stop2,
    freeze(pause2) {
      held2 = pause2;
      if (!playing) return;
      if (pause2) v.pause();
      else start2();
    },
    sound(on) {
      audible = on;
      v.muted = !on;
      if (on && blocked2) {
        blocked2 = false;
        start2();
      }
    },
    dub(lang) {
      if (playing && lang !== language) show(id, lang, v.currentTime || 0);
    },
    update(dt) {
      if (failed || v.error) return -1;
      if (held2) return 0;
      if (v.ended) return 1;
      if (v.readyState >= 2 && v.currentTime > at5) {
        at5 = v.currentTime;
        ever = true;
        stall = 0;
      } else stall += dt;
      if (stall > (ever ? 2.6 : 3.8)) return -1;
      return 0;
    },
    get time() {
      return Math.max(0, at5);
    },
    get blocked() {
      return blocked2;
    },
    get prompt() {
      return blocked2 ? "這段暫時靜音，點喇叭重開聲音" : stall > 0.55 ? "正在載入動畫⋯⋯" : "";
    },
    render(g2) {
      if (!ever || v.readyState < 2) return false;
      g2.fillStyle = "#141517";
      g2.fillRect(0, 0, 960, 540);
      g2.drawImage(v, 120, 0, 720, 540);
      return true;
    }
  };
}

// v17/tofu.js
var clamp20 = (n, a, b) => Math.min(b, Math.max(a, n));
var Journey = class extends Feature {
  save() {
    this.savedAt = this.t;
    if (this.mini) {
      this.flags.play = { id: this.eventId, state: this.mini.save?.() || {} };
      this.lastSave = this.miniAge;
    }
  }
};
var ch = ["", "媽媽的差事", "追上單車", "一百日圓", "遇見風間", "公園的近路", "回到家了"];
function createTofu(a, save2, assets2, audio2, prefs2) {
  const film = makeReel(), decoder = document.body.firstElementChild;
  film.sound(prefs2.on);
  const r = new Journey(assets2, audio2, save2?.core || null, film);
  r.albumKey = "kasukabe.v171.album";
  let extra = save2?.extra || null, end = false, visit = save2?.visit || {}, last = r.step;
  let pose3 = new Acting(1), t = 0, goal = null, water = new Water(), busy = false, flash2 = 0;
  let dailyLeft = 0, zone = -1;
  function bowlTune() {
    if (!visit.tune) {
      visit.tune = true;
      dailyLeft = 12.7;
      audio2.daily();
    }
  }
  function newFact(k) {
    visit.facts ??= {};
    if (!visit.facts[k]) {
      visit.facts[k] = true;
      a.progress();
    }
  }
  function start2(id) {
    extra = { id, x: id === 1 ? 310 : 118, y: 410, dir: 1, coin: false, bowl: false, bag: 0, route: "", caught: false, acted: false };
    goal = null;
    t = 0;
    pose3 = new Acting(1);
    water.reset();
    r.stopLine();
    audio2.environment(id === 1 ? "room" : "alley");
    id === 1 ? audio2.stopMusic(0.18) : audio2.phrase("third");
    if (id === 1 && visit.early) {
      goal = exits().find((z) => z[3] === visit.early);
      delete visit.early;
    }
    a.say(id === 1 ? "買豆腐要帶個盆，同埋一百日圓呀！" : "今次唔可以跑，豆腐會跌出嚟㗎！", 2.8);
    a.progress();
  }
  function exits() {
    const s = extra;
    if (s.id === 1) return [
      ...!s.coin ? [[171, 423, s.bag ? "拾硬幣" : "翻坐墊", "money"]] : [],
      ...!s.bowl ? [[490, 361, "藍盆", "bowl"]] : [],
      [724, 378, "問媽媽", "ask"],
      [799, 393, "找小白", "dog"],
      [358, 317, "去玄關", "leave"]
    ];
    return [[203, 336, "問路", "ask"], ...!s.yield ? [[470, 327, "借過", "yield"]] : [], [742, 332, "經菜檔", "street"], [741, 448, "去工地", "path"]];
  }
  function nearest() {
    return exits().sort((u, v) => Math.hypot(u[0] - extra.x, u[1] - extra.y) - Math.hypot(v[0] - extra.x, v[1] - extra.y))[0];
  }
  function arrival2(id) {
    const s = extra;
    if (!s || !id) return;
    if (id === "ask" || id === "dog" || id === "yield") newFact("act" + s.id + id);
    if (id === "ask") {
      s.dir = -s.dir;
      if (s.id === 1) a.say(!s.coin ? "一百日圓呀！好似壓咗喺坐墊下面。" : !s.bowl ? "攞埋枱上個盆呀！" : "好喇，唔好倒瀉呀。", 3, "美冴");
      else {
        visit.told = true;
        a.say("過咗人群，上面通菜檔，下面嗰條路直達工地。", 4, "街坊");
      }
    }
    if (id === "dog") {
      visit.dog = true;
      a.fx("bark");
      a.say(s.bowl ? "呢個唔係你個飯兜呀！" : "小白，幫我搵硬幣呀！");
      if (!s.coin) {
        s.bag = 1;
        goal = exits().find((q) => q[3] === "money");
      }
    }
    if (id === "money") {
      if (s.bag || s.bowl) {
        s.bag = 1;
        a.progress();
        s.coin = true;
        a.fx("coin");
        a.say(s.bowl ? "哎呀，冇手添！夾住先。" : "收好，唔可以用嚟買餅乾。");
      } else {
        s.bag = 1;
        a.progress();
        a.fx("cloth");
        a.say("有嘢閃閃吓喎！再點一下拾起。");
      }
    }
    if (id === "bowl") {
      s.bowl = true;
      visit.bowlFirst = !s.coin;
      s.chime = 0.52;
      a.progress();
      bowlTune();
      a.fx("ting");
      a.say(s.coin ? "個盆好輕咋。" : "戴住先，咁就有手搵錢。");
    }
    if (id === "leave") {
      if (!s.coin || !s.bowl) {
        a.say(!s.coin ? "一百日圓喺邊呢？問吓媽媽。" : "冇個盆，點裝豆腐呀？");
        return;
      }
      visit.packed = true;
      extra = null;
      dailyLeft = 0;
      audio2.stopMusic(0.25);
      r.act("door");
      a.save();
      a.progress();
    }
    if (id === "yield") {
      s.yield = 5;
      s.sweep = 1;
      a.say("唔該借一借，呢位係豆腐先生！");
      a.fx("bell");
    }
    if (id === "street" || id === "path") {
      visit.square = true;
      visit.road = id;
      extra = null;
      audio2.stopMusic(0.25);
      if (id === "path") {
        r.act("short");
        a.say("前面就係工程，唔使兜去菜檔。");
      } else {
        r.flags.steps = 3;
        r.enter("way", true);
        a.say(visit.told ? "照街坊講，睇住個路口。" : "我記得呢度！");
      }
      a.save();
    }
  }
  function runner2(i) {
    const s = extra, u = t * 1.45 + i * 2.38, j = s.yield > 0 ? Math.min(1, (5 - s.yield) * 3.9) : 0;
    return [377 + 104 * i + Math.cos(u) * 16 * (1 - j), (1 - j) * (403 + 63 * Math.sin(u)) + j * (i === 1 ? 323 : 336)];
  }
  function advance(dt, u, v) {
    t += dt;
    const s = extra;
    if (s.chime > 0) {
      s.chime -= dt;
      if (s.chime <= 0) a.fx("drip");
    }
    if (dailyLeft > 0) {
      dailyLeft -= dt;
      if (dailyLeft <= 0) audio2.stopMusic(0.25);
    }
    s.yield = Math.max(0, (s.yield || 0) - dt);
    flash2 = Math.max(0, flash2 - dt);
    if (u || v) goal = null;
    if (goal) {
      const dx2 = goal[0] - s.x, dy2 = goal[1] - s.y, l = Math.hypot(dx2, dy2);
      if (l < 5) {
        let id = goal[3];
        goal = null;
        arrival2(id);
        return;
      }
      u = dx2 / l;
      v = dy2 / l;
    }
    let speed = s.id === 1 ? 240 : 212, X3 = clamp20(s.x + dt * u * speed, 75, 895), Y3 = clamp20(s.y + dt * v * speed, 318, 485);
    if (s.id === 2 && s.x > 624) newFact("clear");
    if (s.id === 2) for (let i = 0; i < 3; i++) {
      const [px, py] = runner2(i);
      if (Math.abs(X3 - px) < 47 && Math.abs(Y3 - py) < 40 && Math.abs(X3 - px) < Math.abs(s.x - px) && !s.yield) {
        if (flash2 <= 0) {
          a.say("讓一讓，或按「借過」叫住佢。", 2);
          a.fx("drip");
          water.impulse(5);
          flash2 = 1.7;
        }
        X3 = s.x;
        goal = null;
      }
    }
    let dx = X3 - s.x, dy = Y3 - s.y, d = Math.hypot(dx, dy / 0.55);
    if (dx) s.dir = Math.sign(dx);
    Object.assign(s, { x: X3, y: Y3, vx: dx / dt, vy: dy / dt, speed: d / dt, drive: 245 });
    if (pose3.update(dt, s, d, s.id === 1 ? 147 : 131, s.dir)) a.fx(s.id === 1 ? "sock" : "step");
    if (s.id === 2) {
      const slip = water.tick(dt, s);
      if (slip) {
        a.fx(slip);
        if (slip === "spill") {
          visit.splash = true;
          a.say("好彩，救得返！下一個彎行慢少少。");
        }
      }
    }
  }
  function action() {
    const s = extra;
    if (!s) return r.answer();
    if (s.id === 2 && s.x > 296 && s.x < 630 && !s.yield) return arrival2("yield");
    let z = nearest();
    if (Math.hypot(s.x - z[0], s.y - z[1]) < 92) arrival2(z[3]);
    else goal = z;
  }
  function paint4(g2) {
    const s = extra, h = s.id === 1 ? 147 : 131;
    a.bg(g2, s.id === 1 ? "tatami" : "alley");
    const actor2 = () => {
      shadow(g2, s.x, s.y, h * 0.35);
      drawKid(g2, s, pose3, h, t, { shoes: s.id === 2, mood: s.id === 1 ? s.coin ? "grin" : "smile" : flash2 ? "wow" : "idle", carry: s.id === 2 ? "full" : s.bowl && s.coin ? "empty" : s.coin ? "coin" : "", slosh: water.level, curd: water.curd, danger: water.danger });
      if (s.id === 1 && s.bowl && s.chime > 0) {
        const f = 1 - s.chime / 0.52;
        for (const sign2 of [-1, 1]) oval5(g2, s.x + sign2 * (42 + 11 * f), s.y - h + 11 - 14 * Math.sin(f * Math.PI), 3, 5, "#9ce0e5", 1.2);
      }
      if (s.id === 1 && s.bowl && !s.coin) {
        g2.save();
        g2.translate(s.x, s.y - h + 14);
        g2.rotate(Math.PI + 0.15);
        drawBasin(g2, 0, 0, 114);
        g2.restore();
      }
    };
    if (s.id === 1) {
      drawRug(g2, t, true);
      drawRug(g2, t, false, { withoutSnack: true, lift: s.bag });
      if (!s.coin && s.bag) {
        oval5(g2, 173, 447, 12, 8, "#e3e6d6", 1.8);
        txt(g2, "100", 173, 450, 8);
        if (t % 1 < 0.53) txt(g2, "✦", 192, 438, 20, "#fffce7");
      }
      a.mom(g2, 710, 380, 231, -1, s.coin && s.bowl ? "smile" : "idle");
      baby(g2, 655, 405, 82, t, { reach: 0.65, joy: true });
      neighbour(g2, "dog", 799, 397, 75, t, { face: -1, react: visit.dog });
      if (s.y < 403) actor2();
      drawTable(g2, t, { withoutPaper: true, withoutOrange: true, withoutTea: true });
      if (!s.bowl) {
        drawBasin(g2, 493, 355 + 2 * Math.sin(t * 4), 100);
        if (t < 7) txt(g2, "✦", 536, 321 + 3 * Math.sin(t * 5), 21, "#fff1a0");
      }
      if (s.y >= 403) actor2();
    } else {
      neighbour(g2, "aunt", 183, 348, 187, t, { face: 1 });
      for (let i = 0; i < 3; i++) {
        const [x, y] = runner2(i);
        shadow(g2, x, y, 36);
        neighbour(g2, ["lady", "girl", "man"][i], x, y, i === 1 ? 121 : 196, t, { walk: !s.yield, face: i === 2 ? 1 : -1 });
      }
      prop(g2, "pot", 817, 384, 55);
      actor2();
      if (s.yield > 0) a.marker(g2, 500, 130, "請先過！", false);
    }
    const near = nearest();
    for (const z of exits()) {
      if (s.id === 1 && (z[3] === "dog" && s.x < 655 || z[3] === "ask" && s.x < 536 || z[3] === "leave" && !(s.coin && s.bowl))) continue;
      if (s.id === 2 && z[3] === "ask" && s.x > 373) continue;
      a.marker(g2, z[0], z[1] - ({ ask: 218, dog: 97, money: 64, leave: 96, bowl: 83, yield: 212 }[z[3]] || 64), z[2], z[3] === near[3]);
    }
  }
  function pickTap(x, y) {
    if (!extra) {
      if (!r.mini && !r.reel && !r.cut && ["comic", "ask"].includes(r.step) && y > 310 && y < 410 && x > 404 && x < 531) {
        visit.early = "bowl";
        r.act("mother");
        return;
      }
      r.tap(x, y);
      return;
    }
    if (extra.id === 2 && !extra.yield && x > 320 && x < 618 && y < 322) {
      arrival2("yield");
      return;
    }
    const list = exits().map((z) => [z, Math.hypot(x - z[0], y - z[1] + ({ ask: 218, dog: 97, money: 64, leave: 96, bowl: 83, yield: 212 }[z[3]] || 64)), Math.hypot(x - z[0], y - z[1] + 14)]);
    let hit2 = list.sort((a2, b) => Math.min(a2[1], a2[2]) - Math.min(b[1], b[2]))[0];
    if (extra.id === 1 && x > 625 && x < 766 && y > 168 && y < 333) hit2 = [exits().find((q) => q[3] === "ask"), 0, 0];
    if (hit2[0][3] === "yield" && Math.min(hit2[1], hit2[2]) < 68) {
      arrival2("yield");
      return;
    }
    goal = Math.min(hit2[1], hit2[2]) < 68 ? hit2[0] : [clamp20(x, 75, 895), clamp20(y, 318, 485)];
  }
  const comic = () => !r.mini && !r.reel && !r.cut && (r.step === "comic" || r.step === "ask") && !r.room.cookieAction;
  const mainTask = () => comic() ? "點媽媽，聽她說要買甚麼" : r.step === "sprint" && !r.mini ? r.window ? "現在叫住小販！" : r.hornOn ? "先跟上單車，等小販放下喇叭" : "走近小販，留意他的手勢" : r.task;
  function guide3() {
    if (extra) {
      const s = extra;
      const target = s.id === 1 ? !s.bowl ? "bowl" : !s.coin ? "money" : "leave" : s.x < 628 && !s.yield ? "yield" : "street";
      const item = exits().find((v) => v[3] === target);
      if (item) return { x: item[0], y: item[1] - 12, label: item[2], labelAlready: true };
    }
    if (r.reel || r.cut) return;
    if (!r.mini) {
      const point3 = r.focus;
      if (point3) return { x: point3.x, y: point3.y + (comic() ? 68 : 0), label: comic() ? "聽媽媽說" : point3.label };
    } else {
      const m = r.mini;
      if (r.eventId === "vendor" && Array.isArray(m.target)) return { x: m.target[0], y: m.target[1], label: m.label };
      if (r.eventId === "market" && m.goal) return { ...m.goal, label: m.label };
      if (r.eventId === "run" && !m.fork) return { x: 490, y: m.target, label: "追上去" };
    }
  }
  if (extra?.id === 1 && extra.bowl) {
    dailyLeft = 7;
    audio2.daily();
  }
  const scenes = () => extra?.id === 1 ? 1 : extra ? 3 : r.step === "gate" ? 6 : [1, 1, 2, 3, 4, 4, 5, 5, 6][r.chapter];
  return {
    guide: guide3,
    get filmBlocked() {
      return !!(film.blocked && r.reel);
    },
    get scene() {
      return scenes();
    },
    get title() {
      return extra ? extra.id === 1 ? "錢放在哪裏？" : "人來人往" : r.mini ? r.name : ch[scenes()];
    },
    get task() {
      return extra ? extra.id === 1 ? extra.coin && extra.bowl ? "點後面的趟門去穿鞋" : extra.coin ? "拿取桌上藍盆" : extra.bowl ? "找一百日圓，或請小白幫手" : "拿藍盆及一百日圓去買豆腐" : "捧穩豆腐，穿過人群選一條路" : mainTask();
    },
    get hint() {
      return extra ? extra.id === 1 ? "翻開坐墊，拾起硬幣。拿了盆再到趟門。" : "點「借過」讓街坊停步，再向右邊選路。" : comic() ? "媽媽抱着小葵，點她就可以接差事。" : r.hint || r.task;
    },
    get action() {
      return extra ? extra.id === 2 && extra.x > 296 && extra.x < 630 && !extra.yield ? "借過" : nearest()[2] : comic() && r.focus?.id === "mother" ? "聽媽媽說" : r.step === "sprint" && !r.mini && r.window ? "叫住佢" : r.nearest[1];
    },
    get cinema() {
      return !extra && !!(r.cut || r.reel || ["placed", "splash", "hug"].includes(r.step));
    },
    get sub() {
      return extra ? "" : r.mini?.sub || !r.mini && r.text || (!r.mini && !comic() && r.hint !== r.task ? r.hint : "");
    },
    get byPad() {
      return !extra && r.p?.y > 387 && (r.p.x < 165 || r.p.x > 795);
    },
    get roam() {
      return !extra && !r.mini && !this.cinema && !r.choice && !r.ended && r.step !== "deliver" ? () => r.beginActivity("wander") : null;
    },
    get inputOwner() {
      return r.mini || extra || r.step;
    },
    get exploring() {
      return ["wander", "toys", "doorstep"].includes(r.eventId);
    },
    navigate(k) {
      return !!r.mini?.navigate?.(k);
    },
    tick(dt, u, v) {
      if (end) return;
      if (extra) {
        advance(dt, u, v);
        return;
      }
      const before2 = r.step, mid3 = r.eventId;
      r.tick(dt, u, v);
      if (before2 !== r.step || mid3 !== r.eventId) {
        a.progress();
        zone = -1;
      }
      if (r.mini && Number.isFinite(r.mini.progress)) {
        const mark2 = Math.floor(r.mini.progress * 5);
        if (mark2 > zone) {
          if (zone >= 0) a.progress();
          zone = mark2;
        }
      }
      if (!r.mini && !r.reel && r.step === "sprint" && r.window && r.hornTime - dt < 2.28) a.say("賣豆腐！等埋我呀！", 1.1);
      if (before2 !== "placed" && r.step === "placed") a.say("豆腐完完整整，辛苦晒！", 2.2, "美冴");
      if (r.choice) {
        const k = r.choice;
        a.choose(r.task, decisions[k].map((x) => x.slice(1)), (i) => r.pick(i));
        return;
      }
      if (!r.reel && !r.mini && !r.cut) {
        if (r.step === "leave" && !visit.packed) start2(1);
        if (r.step === "lost" && !visit.square) start2(2);
        if (r.step === "gate" && last !== "gate" && visit.dog) a.say("喂小白，我個盆今次真係有嘢食！");
        if (r.ended) {
          end = true;
          a.finish(r.branch === "hug" ? "兩隻手都忙着" : "飛來的豆腐", "豆腐完整送到家了！" + (visit.splash ? "雖然沿途弄濕了衣袖…" : "") + (r.branch === "hug" ? "妹妹也安全了。" : "最後一刻，媽媽就慘了。"));
        }
      }
      last = r.step;
    },
    act: action,
    tap: pickTap,
    help() {
      if (!extra) r.noteAim();
    },
    skip() {
      if (r.reel) r.finishFilm();
      else r.skip();
    },
    release(c) {
      if (!extra) r.release(c);
    },
    drag(x, y) {
      r.mini?.drag?.(x, y);
    },
    pause(v) {
      film.freeze(v);
    },
    sound(p2) {
      film.sound(p2.on);
      film.dub(p2.lang);
    },
    dispose() {
      film.stop();
      if (decoder?.tagName === "VIDEO") {
        decoder.removeAttribute("src");
        decoder.load();
        decoder.remove();
      }
    },
    draw(g2) {
      if (extra) paint4(g2);
      else {
        r.render(g2);
        if (r.step === "sprint" && !r.mini && !r.reel && !r.cut) {
          if (r.window) a.marker(g2, r.bikeX, 129, "叫住佢！", true);
          else if (r.hornOn) {
            g2.save();
            g2.translate(r.bikeX - 62, 175);
            g2.scale(1 + 0.13 * Math.sin(r.t * 13), 1);
            path3(g2, "M0 0l-15 -12M-5 12h-22M-4 23l-17 12", null, 4, "#fff1a0");
            g2.restore();
          }
        }
      }
    },
    snapshot() {
      r.save();
      const step = r.step === "opening" ? "comic" : ["photo", "splash", "hug", "decide"].includes(r.step) ? "placed" : r.step;
      return structuredClone({ core: { v: 2, step, flags: r.flags, time: r.elapsed }, extra, visit });
    },
    get story() {
      return r;
    }
  };
}

// v17/game.js
var $ = (s) => document.querySelector(s);
var canvas = $("#game");
var g = canvas.getContext("2d", { alpha: false });
var ui = $("#paper");
var dialog = $("#modal");
var clamp21 = (n, a, b) => Math.min(b, Math.max(n, a));
var held = /* @__PURE__ */ new Set();
var root = "kasukabe.v171.";
var assets = {};
var records = [];
var modules = [null, create, create4, create2, create3];
var blocked = false;
function read(key2, d) {
  try {
    return JSON.parse(localStorage.getItem(root + key2) ?? localStorage.getItem("kasukabe.v17." + key2)) ?? d;
  } catch {
    return d;
  }
}
function write(key2, data) {
  try {
    localStorage.setItem(root + key2, JSON.stringify(data));
  } catch {
    blocked = true;
  }
}
for (let i = 0; i < 5; i++) records.push(read(i, {}));
var prefs = { on: true, music: true, lang: "ja", gentle: false, auto: true, ...read("sound", {}) };
var guide2 = makeGuide();
var lastGame = read("last", records.findIndex((r) => r.state));
var answers = "";
var alertSound = false;
var healthAt = 0;
var helpEnd = 0;
var decisionTime = 0;
var elapsedTime = 0;
var readTime = 0;
var firstMove = null;
var dailyTime = 0;
var ducked = false;
var test = $("#test");
function progress2() {
  guide2.progress();
  if (helpEnd && time < helpEnd && helpEnd === sayEnd) sayEnd = 0;
  helpEnd = 0;
  if (play2 && index >= 0 && index < 5) {
    pendingSave = true;
    if (firstMove === null && elapsedTime > 0.15) firstMove = elapsedTime;
  }
}
function sayHelp(text2, n) {
  if (!text2) return;
  say(text2, n);
  helpEnd = sayEnd;
}
function listen2(fromMenu = false) {
  if (locked) return;
  save();
  hearing({ audio, prefs, panel, ui, el, close: close2, sounds, settings, focus: highlight, fromMenu, report(value) {
    answers = value;
    alertSound = false;
    healthAt = 0;
  } });
}
test.onclick = () => listen2();
function checkAudio() {
  if (performance.now() < healthAt) return;
  healthAt = performance.now() + 700;
  const d = audio.diagnostics();
  alertSound = !!play2 && time > 1 && prefs.on && (d.state === "blocked" || d.stalled || d.clip === "missing" || play2?.filmBlocked || d.daily === "missing" && mood === "daily" && prefs.music);
}
var audio = createAudio({ language: prefs.lang });
var index = -1;
var play2 = null;
var time = 0;
var part = 0;
var since = 0;
var clock = [];
var pick2 = 0;
var modal = "";
var pendingSave = false;
var sayText = "";
var sayEnd = 0;
var locked = false;
var pressed = null;
var pid = null;
var X2 = 0;
var Y2 = 0;
var focus = 0;
var prev = 0;
var lapse = 0;
var fade4 = 0;
var reel = null;
var watchTime = 0;
var extraTime = 0;
var travel = false;
var kidState = null;
var mood = "";
var track = 0;
var scheduled = 0;
var tag2 = $("#goal small");
var caption2 = $("#goal strong");
var objective = $("#goal span");
var sub = $("#sub");
var act = $("#act");
var pad = $("#pad");
var music2 = { calm: ["second", "cafe", "third"], chase: ["first", "runners", "lastDash"], mystery: ["train", "pumpkin", "retort"], joke: ["retort", "winLap", "errand"], warm: ["cafe", "third", "second"] };
var effects = { grass: "sock", wood: "wooden", leaf: "paper", rustle: "swish", whoosh: "swish", crate: "thud", pencil: "paper", knock: "double", squeak: "bounce", bark: "bop", snap: "click" };
var cues2 = { bell: "bell", key: "clink", horn: "horn", whistle: "whistle", ting: "glint", wheel: "wheel", coin: "coin", crash: "crash", drip: "drip", spill: "spill" };
var icons2 = { pause: "M8 5V19M16 5V19", menu: "M4 6H20M4 12H20M4 18H20", on: "M2 9H6L12 4V20L6 15H2ZM15 9Q18 12 15 15M18 5Q25 12 18 19", off: "M2 9H6L12 4V20L6 15H2ZM16 9L22 15M16 15L22 9" };
function icon2(name) {
  return '<svg viewBox="0 0 24 24"><path d="' + icons2[name] + '"/></svg>';
}
function sounds() {
  audio.mute(!prefs.on);
  audio.musicEnabled(prefs.music);
  audio.setLanguage(prefs.lang);
  play2?.sound?.(prefs);
  $("#sound").innerHTML = icon2(prefs.on ? "on" : "off");
  $("#sound").setAttribute("aria-label", prefs.on ? "靜音" : "開啟聲音");
  write("sound", prefs);
}
function fx(id) {
  if (cues2[id]) audio.cue("fxC_" + cues2[id]);
  else audio.fx(effects[id] || id);
}
function score(id) {
  if (index === 0) return;
  if (!id || !music2[id] && id !== "daily") id = "quiet";
  if (mood === id) return;
  mood = id;
  scheduled = time + 0.13;
  track = 0;
  audio.stopMusic(0.19);
  if (id === "daily") {
    dailyTime = time;
    audio.daily();
  }
}
function spin() {
  const under = time < sayEnd || !!play2?.sub;
  if (under !== ducked) {
    ducked = under;
    audio.duckMusic(under);
  }
  if (mood === "daily" && time - dailyTime >= 19.79) score("quiet");
  if (travel || index === 0 || !prefs.music || !music2[mood] || time < scheduled || !prefs.on) return;
  const list = music2[mood], name = list[track++ % list.length], p2 = parts[name];
  audio.phrase(name);
  scheduled = time + p2[2] - p2[1] + (mood === "mystery" ? 9 : mood === "joke" ? 6 : 3.8);
}
function say(s, seconds = 2.8, who = "") {
  sayText = who ? who + "　" + s : s;
  sayEnd = time + seconds;
}
function marker(g2, x, y, label, active = false) {
  g2.save();
  g2.font = 'bold 17px system-ui,"Noto Sans CJK HK",sans-serif';
  let w = g2.measureText(label).width + 23;
  x = clamp21(x, w / 2 + 4, 956 - w / 2);
  y = clamp21(y, 78, 503);
  g2.translate(x, y + (active ? Math.sin(time * 5) * 2 : 0));
  const color2 = active ? "#ffe275" : "#fff9e8";
  rect(g2, -w / 2, -16, w, 32, 11, color2, 1.9);
  path3(g2, "M-6 15L0 22L6 15", color2, 1.9);
  txt(g2, label, 0, 6, 17);
  g2.restore();
}
function kid(g2, x, y, h, dir2 = 1, walk = 0, emotion = "idle") {
  const sign2 = dir2 < 0 ? -1 : 1;
  if (!kidState || time - kidState.t > 0.18 || Math.hypot(x - kidState.x, y - kidState.y) > 47)
    kidState = { a: new Acting(sign2), x, y, t: time };
  let { a } = kidState, delta = clamp21(time - kidState.t, 1e-3, 0.08), dx = x - kidState.x, dy = y - kidState.y;
  const distance2 = Math.hypot(dx, dy / 0.55), w = { x, y, drive: 285, vx: dx / delta, vy: dy / delta, speed: distance2 / delta };
  if (!walk || distance2 < 0.01) {
    w.vx = 0;
    w.vy = 0;
  }
  const contact2 = a.update(delta, w, walk ? distance2 : 0, h, sign2);
  if (contact2 && index !== -1 && time - lapse > 0.11) {
    fx(index === 3 ? "grass" : index === 2 || index === 5 ? "sock" : "step");
    lapse = time;
  }
  Object.assign(kidState, { x, y, t: time });
  shadow(g2, x, y, h * 0.32);
  drawKid(g2, w, a, h, time, { shoes: [3, 4, -1].includes(index), mood: { surprise: "wow", worry: "sheepish", happy: "smile" }[emotion] || emotion, gesture: index === -1 ? "spread" : "" });
}
var api = {
  progress: progress2,
  gentle: () => prefs.gentle,
  fx,
  music: score,
  say,
  marker,
  kid,
  save() {
    pendingSave = true;
  },
  finish: finish2,
  choose,
  bg(g2, n) {
    g2.drawImage(assets[n] || assets.tatami, 0, 0, 960, 540);
  },
  mom(g2, x, y, h, dir2 = -1, emotion = "idle") {
    drawMom(g2, x, y, h, time, { look: dir2, emotion });
  }
};
function clear() {
  if (pressed) play2?.release?.(true);
  held.clear();
  pressed = null;
  pid = null;
  X2 = Y2 = 0;
  pad.firstElementChild.style.transform = "";
}
function save() {
  if (travel && play2?.story?.mini) write("street", play2.story.mini.save());
  if (!play2 || index < 0 || index > 4 || modal === "end" || modal === "choice" || !play2.snapshot) return;
  const state = play2.snapshot();
  if (!state) return;
  const r = records[index];
  r.state = state;
  r.scene = play2.scene;
  r.clock = clock.slice();
  r.watch = watchTime;
  r.extra = extraTime;
  r.decisions = decisionTime;
  r.elapsed = elapsedTime;
  r.reading = readTime;
  r.first = firstMove;
  r.hints = guide2.s.seen.slice(-40);
  r.lastTask = play2.task;
  lastGame = index;
  write("last", index);
  r.marks ??= {};
  if (!r.marks[r.scene]) r.marks[r.scene] = structuredClone(state);
  write(index, r);
  pendingSave = false;
  since = 0;
}
function times() {
  return "本次遊玩 " + duration(elapsedTime) + (extraTime > 1 ? "　其中自由活動 " + duration(extraTime) : "");
}
function results() {
  return { sceneSeconds: clock.slice(), cinema: watchTime, explore: extraTime, decisions: decisionTime, reading: readTime, total: elapsedTime, firstChange: firstMove, hints: guide2.s.seen.slice(), answer: answers };
}
function details() {
  const x = results(), label = x.sceneSeconds.map((n, i) => "第" + (i + 1) + "場 " + Math.round(n) + " 秒").join("   ");
  const paragraph = "操作 " + duration(stamp3()) + "　選擇及閱讀 " + duration(decisionTime + readTime) + "\n演出 " + duration(watchTime) + "　自由活動 " + duration(extraTime) + "\n" + label + "\n等待、暫停和離開頁面的時間另計。";
  panel("details", "試玩紀錄", times(), paragraph, [[["返回", () => records[index].state ? pause() : finishPanel()]]]);
}
function stamp3() {
  return Math.round(clock.reduce((a, b) => a + b, 0));
}
function duration(n) {
  n = Math.round(n);
  return Math.floor(n / 60) + " 分 " + String(n % 60).padStart(2, "0") + " 秒";
}
var buttons = () => [...ui.querySelectorAll("button")].filter((b) => !b.disabled && !b.closest("[hidden]"));
function highlight(n) {
  let b = buttons();
  if (!b.length) return;
  focus = (n + b.length) % b.length;
  b.forEach((el2, i) => el2.classList.toggle("active", i === focus));
}
function close2() {
  clear();
  if (modal === "listen") audio.mute(!prefs.on);
  dialog.hidden = true;
  modal = "";
  ui.replaceChildren();
  audio.pause(false);
  audio.unlock();
  play2?.pause?.(false);
  healthAt = performance.now() + 1050;
  alertSound = false;
  prev = performance.now();
}
function el(type, s, parent = ui) {
  const e2 = document.createElement(type);
  e2.textContent = s;
  parent.append(e2);
  return e2;
}
function panel(type, tag3, title, line8, rows2) {
  clear();
  if (modal === "listen") audio.mute(!prefs.on);
  audio.pause(true);
  play2?.pause?.(true);
  modal = type;
  dialog.hidden = false;
  ui.replaceChildren();
  ui.dataset.mode = type;
  if (tag3) el("p", tag3).className = "tag";
  el("h2", title);
  if (line8) el("p", line8);
  rows2.forEach((list) => {
    const row = el("div", "");
    row.className = list.length > 2 ? "row small" : "row";
    list.forEach(([label, cb, note]) => {
      const btn2 = el("button", label, row);
      if (note) el("small", note, btn2);
      let armed = false;
      btn2.onpointerdown = () => {
        armed = true;
      };
      btn2.onpointercancel = () => {
        armed = false;
      };
      btn2.onclick = (e2) => {
        if (locked || e2.isTrusted && (e2.detail || e2.pointerType) && !armed) return;
        armed = false;
        cb();
      };
    });
  });
  ui.scrollTop = 0;
  highlight(0);
}
function choose(title, opts, fn) {
  if (modal) return;
  const all = opts.map((opt, i) => [typeof opt === "string" ? opt : opt[0], () => {
    close2();
    fx("select");
    fn(i);
    save();
  }, typeof opt === "string" ? "" : opt[1]]);
  panel("choice", short[index], title, "", all.length > 2 ? [all.slice(0, 2), all.slice(2)] : [all]);
}
function confirm(n) {
  if (!records[n].state) return begin(n, true);
  panel("reset", names[n], "重新開始這一篇？", "目前的進度將會重設，已看過的結局仍會保留。", [[["保留進度", pause], ["重新開始", () => begin(n, true)]]]);
}
function replay() {
  const marks3 = records[index].marks || {}, ops = Object.keys(marks3).map((i) => ["第 " + i + " 場", () => begin(index, false, Number(i))]);
  const groups2 = [];
  while (ops.length) groups2.push(ops.splice(0, 3));
  panel("replay", names[index], "從哪一場重玩？", "返回已到過的場景將取代當前進度。", [...groups2, [["返回", () => records[index].state ? pause() : finishPanel()]]]);
}
function settings() {
  function toggle(key2) {
    prefs[key2] = !prefs[key2];
    scheduled = time;
    sounds();
    if (prefs.on) audio.recover();
    settings();
  }
  panel(
    "settings",
    "春日部的午後   ·   V17.1",
    "操作與聲音",
    "點地面走動，直接點人或物件互動。也可推控制桿，靠近後按右下角。點左上角看提示。\n方向鍵或 WASD 移動，空白鍵互動，H 提示，Esc 暫停。" + (blocked ? "\n瀏覽器未能儲存進度。" : ""),
    [
      [["試聽兩聲", () => listen2(true)], ["聲音 " + (prefs.on ? "開" : "關"), () => toggle("on")], ["配樂 " + (prefs.music ? "開" : "關"), () => toggle("music")]],
      [["自動提示 " + (prefs.auto ? "開" : "關"), () => {
        toggle("auto");
        guide2.progress();
      }], ["突然近鏡 " + (prefs.gentle ? "柔和" : "原版"), () => toggle("gentle")]],
      [["豆腐篇 " + (prefs.lang === "ja" ? "日語" : "國語"), () => {
        prefs.lang = prefs.lang === "ja" ? "zh" : "ja";
        sounds();
        settings();
      }], ["返回", () => play2 ? pause() : close2()]]
    ]
  );
  if (!window.__packed171) {
    const old = el("a", "打開原有 V17");
    old.href = "https://samtong0425.github.io/kasukabe-play/?v=17";
  }
}
function pause() {
  if (!play2) return settings();
  save();
  const rows2 = [[["繼續玩", close2], ["查看提示", () => {
    close2();
    giveHint();
  }]]];
  if (index < 5) {
    const repeat = () => confirm(index);
    rows2.push([["重選場次", replay], ["本篇重來", repeat], ["操作與聲音", settings]]);
    rows2.push([["試玩紀錄", details], ...play2.roam ? [["去街上走走", () => {
      close2();
      play2.roam();
    }]] : []]);
  } else rows2.push([[travel ? "回到客廳" : "出街散步", travel ? lobby : stroll], ["操作與聲音", settings]]);
  rows2.push([["回到選篇", () => menu()], ...index === 5 ? [] : [["去客廳", () => lobby()]]]);
  panel("pause", index === 5 ? travel ? "自由散步" : "野原家" : times(), "休息一下", play2.task, rows2);
}
function finish2(label, detail) {
  if (modal === "end" || !play2) return;
  const r = records[index];
  r.clock = clock.slice();
  r.summary = results();
  const point3 = play2.replayState?.();
  if (point3) {
    r.marks ??= {};
    r.marks[index === 4 ? 5 : 4] = point3;
  }
  r.done = true;
  r.ends = [.../* @__PURE__ */ new Set([...r.ends || [], label])];
  r.last = [label, detail, times()];
  r.state = null;
  write(index, r);
  lastGame = records.findIndex((v) => v.state);
  write("last", lastGame);
  finishPanel();
}
function finishPanel() {
  const r = records[index], [name, desc, tm] = r.last;
  panel(
    "end",
    "第 " + (index + 1) + " 篇完   ·   " + tm,
    name,
    desc,
    [
      [[index === 4 ? "回到客廳" : "下一篇  ·  " + short[index + 1], () => index === 4 ? lobby() : open(index + 1)]],
      [["重選場次", replay], ["再玩一次", () => begin(index, true)], ["回到選篇", () => menu()]],
      [...r.marks?.[[6, 2, 4, 2, 5][index]] ? [[["換個反應", "換位置救援", "改一筆地圖", "換一位隊友", "換個角度看"][index], () => begin(index, false, [6, 2, 4, 2, 5][index])]] : [], ["試玩紀錄", details]]
    ]
  );
}
function giveHint() {
  if (!play2 || play2.cinema) return;
  play2.help?.();
  guide2.request();
  sayHelp(play2.hint || play2.task || "", 5.8);
}
function stop() {
  travel = false;
  clear();
  play2?.dispose?.();
  play2 = null;
  reel = null;
  time = 0;
  since = 0;
  kidState = null;
  part = 0;
  lapse = -1;
  fade4 = 0.25;
  pendingSave = false;
  guide2.start();
  sayEnd = helpEnd = 0;
  alertSound = false;
  audio.reset();
  ducked = false;
  audio.duckMusic(false);
  mood = "";
  close2();
}
function menu() {
  stop();
  index = -1;
  audio.environment("room");
  score("calm");
}
function lobby() {
  const back2 = travel;
  stop();
  index = 5;
  play2 = room(api, open, records, stroll, back2);
  audio.environment("room");
  score("warm");
  say(back2 ? "返到屋企喇！" : "先看看物件，再點一次才進入故事。");
}
function stroll() {
  stop();
  index = 5;
  travel = true;
  audio.warmC();
  const start2 = { core: { step: "free", flags: { play: { id: "wander", state: read("street", { zone: "gate" }) } } } };
  play2 = createTofu(api, start2, assets, audio, prefs);
  say("點「街區地圖」看看附近，或到公園找小白。", 3);
}
function open(n) {
  if (locked) return;
  pick2 = n;
  const r = records[n];
  if (!r.state) {
    if (!r.done || !r.last || !Object.keys(r.marks || {}).length) return begin(n, true);
    const route2 = Object.keys(r.marks).map(Number).filter((s) => s > 1);
    const at5 = route2.includes([6, 2, 4, 2, 5][n]) ? [6, 2, 4, 2, 5][n] : route2.at(-1);
    const actions2 = [["再玩一次", () => begin(n, true)]];
    if (at5) actions2.push([["換個反應", "換位置救援", "改一筆地圖", "換一位隊友", "換個角度看"][n], () => begin(n, false, at5), "由第 " + at5 + " 場開始"]);
    return panel("card", names[n], "上次的結局", r.ends.join("　／　"), [actions2, [["返回", () => play2 && index < 5 && !records[index]?.state ? finishPanel() : close2()]]]);
  }
  panel("card", "第 " + (n + 1) + " 篇", names[n], "第 " + r.scene + " 場　" + (r.lastTask || "由上次的位置繼續"), [[["繼續故事", () => begin(n)], ["重新開始", () => begin(n, true)]], [["返回", () => modal === "card" && play2 && index < 5 && records[index]?.last && !records[index]?.state ? finishPanel() : close2()]]]);
}
async function begin(n, fresh = false, scene = 0) {
  if (locked) return;
  locked = true;
  try {
    const r = records[n];
    let state = scene ? r.marks[scene] : fresh ? null : r.state;
    audio.unlock();
    $("#load").hidden = false;
    const mod = modules[n];
    stop();
    index = pick2 = n;
    watchTime = scene || fresh ? 0 : r.watch || 0;
    extraTime = scene || fresh ? 0 : r.extra || 0;
    clock = !scene && !fresh && r.clock ? r.clock.slice() : Array(6).fill(0);
    const resume = !(scene || fresh);
    decisionTime = resume ? r.decisions || 0 : 0;
    readTime = resume ? r.reading || 0 : 0;
    elapsedTime = resume ? r.elapsed ?? stamp3() + extraTime + watchTime : 0;
    firstMove = resume ? r.first ?? null : null;
    guide2.s.seen = resume ? (r.hints || []).slice() : [];
    audio.warmC();
    audio.environment(["room", "gate", "room", "park", "entry"][n]);
    score("calm");
    if (fresh) {
      r.marks = {};
      r.state = null;
    }
    if (scene) {
      for (let s of Object.keys(r.marks)) if (+s > scene) delete r.marks[s];
    }
    play2 = n ? mod(api, state ? structuredClone(state) : null) : createTofu(api, state ? structuredClone(state) : null, assets, audio, prefs);
    part = play2.scene;
    save();
    if (n && !sayEnd && !play2.sub) say(resume ? "接着上次的故事……" : ["", "小白，快看看！小葵在伸手拿甚麼？", "小葵又來拿玩具了，這次要藏好！", "他們說，林裏有一隻長了三隻眼的狗。", "星期日一早，誰把整車紙箱送到我家？"][n], 3.7);
    prev = performance.now();
  } catch (e2) {
    console.error(e2);
    menu();
    panel("error", "載入中斷", "未能開啟這一篇", "請檢查連線後重試。", [[["再試一次", () => begin(n, fresh, scene)], ["選篇", close2]]]);
  } finally {
    $("#load").hidden = true;
    locked = false;
  }
}
function point2(e2) {
  const b = canvas.getBoundingClientRect();
  return [(e2.clientX - b.left) * 960 / b.width, (e2.clientY - b.top) * 540 / b.height];
}
function coverHit(x, y, go) {
  if (y > 349 && y < 520 && x > 23 && x < 937) {
    pick2 = clamp21(Math.floor((x - 20) / 184), 0, 4);
    if (go) open(pick2);
  } else if (go && y >= 208 && y <= 294 && x >= 38 && x < 331) {
    if (records[lastGame]?.state) begin(lastGame);
    else open(0);
  } else if (go && (y >= 208 && y <= 294 && x >= 331 && x < 518 || x > 525 && y > 78 && y < 350)) lobby();
}
function interact() {
  if (!play2) open(pick2);
  else play2.act();
}
function movePad(e2) {
  const b = pad.getBoundingClientRect();
  X2 = (e2.clientX - b.left - b.width / 2) / (b.width * 0.38);
  Y2 = (e2.clientY - b.top - b.height / 2) / (b.height * 0.38);
  const l = Math.hypot(X2, Y2);
  if (l < 0.14) X2 = Y2 = 0;
  else {
    X2 /= Math.max(1, l);
    Y2 /= Math.max(1, l);
  }
  pad.firstElementChild.style.transform = "translate(" + X2 * 73 + "%," + Y2 * 73 + "%)";
}
function hold(el2, e2) {
  el2.setPointerCapture(e2.pointerId);
  e2.preventDefault();
  audio.unlock();
}
pad.onpointerdown = (e2) => {
  if (modal || pid !== null) return;
  hold(pad, e2);
  pid = e2.pointerId;
  movePad(e2);
};
pad.onpointermove = (e2) => {
  if (e2.pointerId === pid) movePad(e2);
};
pad.onlostpointercapture = () => {
  pid = null;
  X2 = Y2 = 0;
  pad.firstElementChild.style.transform = "";
};
function release2(e2) {
  if (e2.pointerId === pressed?.id) {
    if (pressed.owner === play2 && pressed.mini === play2?.inputOwner) play2?.release?.(e2.type === "pointercancel");
    pressed = null;
  }
}
act.onpointerdown = (e2) => {
  if (modal || !play2) return;
  hold(act, e2);
  pressed = { id: e2.pointerId, owner: play2, mini: play2.inputOwner };
  interact();
};
act.onpointerup = act.onpointercancel = act.onlostpointercapture = release2;
canvas.onpointerdown = (e2) => {
  if (modal || locked || pressed) return;
  const [x, y] = point2(e2);
  hold(canvas, e2);
  if (!play2) {
    coverHit(x, y, true);
    return;
  }
  pressed = { id: e2.pointerId, owner: play2, mini: play2.inputOwner };
  play2.tap(x, y);
};
canvas.onpointermove = (e2) => {
  if (modal) return;
  if (!play2 && e2.pointerType === "mouse") coverHit(...point2(e2), false);
  if (play2 && pressed?.id === e2.pointerId && pressed.mini === play2.inputOwner) play2.drag?.(...point2(e2));
};
canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = release2;
$("#goal").onclick = () => {
  if (!modal) giveHint();
};
$("#skip").onclick = () => {
  play2?.skip?.();
};
$("#pause").onclick = pause;
$("#sound").onclick = () => {
  prefs.on = !prefs.on;
  sounds();
  audio.unlock();
  if (prefs.on) {
    audio.recover();
    scheduled = time;
    fx("select");
  }
  healthAt = performance.now() + 1050;
  alertSound = false;
};
window.addEventListener("keydown", (e2) => {
  const k = e2.code;
  if (!/^(Key[WASDHPQFX]|Arrow.+|Space|Enter|Escape|Digit[1-5])$/.test(k) || e2.metaKey || e2.ctrlKey || e2.altKey || locked) return;
  e2.preventDefault();
  if (e2.repeat) return;
  audio.unlock();
  const n = k.startsWith("Digit") ? Number(k.slice(5)) - 1 : -1;
  if (modal) {
    if (n >= 0) buttons()[n]?.click();
    else if (k === "Escape" && modal !== "choice") modal === "end" || play2 && index < 5 && !records[index]?.state && records[index]?.last ? menu() : close2();
    else if (k === "Enter" || k === "Space") buttons()[focus]?.click();
    else if (k.startsWith("Arrow")) highlight(focus + (["ArrowLeft", "ArrowUp"].includes(k) ? -1 : 1));
    return;
  }
  if (["Escape", "KeyP"].includes(k)) {
    pause();
    return;
  }
  if (!play2) {
    if (n >= 0) open(n);
    else if (k === "Space" || k === "Enter") open(pick2);
    else if (k === "KeyH" || k === "ArrowUp") lobby();
    else if (k.startsWith("Arrow")) pick2 = (pick2 + (k === "ArrowLeft" ? -1 : 1) + 5) % 5;
    return;
  }
  if (k === "KeyH") {
    giveHint();
    return;
  }
  if (play2.navigate?.(k)) return;
  if (k === "Enter" || k === "Space") {
    pressed = { id: k, owner: play2, mini: play2.inputOwner };
    interact();
  } else held.add(k);
});
window.addEventListener("keyup", (e2) => {
  held.delete(e2.code);
  release2({ pointerId: e2.code });
});
var suspend = () => {
  prev = 0;
  if (!modal && !locked && play2) pause();
  else clear();
};
window.addEventListener("blur", suspend);
window.addEventListener("pagehide", suspend);
document.addEventListener("visibilitychange", () => {
  prev = 0;
  if (document.hidden) suspend();
});
document.oncontextmenu = (e2) => e2.preventDefault();
function assign(el2, v) {
  v = v || "";
  if (el2.textContent !== v) el2.textContent = v;
}
var navMode;
function paint3() {
  const hide = !!modal;
  if (!hide) checkAudio();
  test.hidden = hide || !!play2 && !alertSound;
  test.classList.toggle("alert", alertSound);
  assign(test, alertSound ? "點此試聲" : "試聲");
  $("#stage").classList.toggle("soundAlert", alertSound);
  if (navMode !== !!play2) {
    navMode = !!play2;
    $("#pause").innerHTML = icon2(play2 ? "pause" : "menu");
    $("#pause").setAttribute("aria-label", play2 ? "暫停及選篇" : "設定");
  }
  $("#nav").hidden = hide;
  $("#top").hidden = !play2 || hide;
  $("#controls").hidden = !play2 || hide || !!play2?.cinema;
  if (play2) {
    const cine = play2.cinema;
    $("#goal").hidden = !!cine;
    $("#skip").hidden = !cine;
    assign(tag2, index === 5 ? travel ? "散步" : "客廳" : short[index] + "  " + play2.scene + "/6");
    assign(caption2, play2.title);
    assign(objective, play2.task);
    $("#goal").classList.toggle("hasCue", guide2.s.level > 0 && prefs.auto);
    $("#goal").setAttribute("aria-label", (play2.task || "") + "。點按查看提示");
    assign(act, play2.action || "互動");
    act.classList.toggle("long", (play2.action || "").length >= 4);
    $("#controls").classList.toggle("faded", !!play2.byPad);
  }
  const message = time < sayEnd ? sayText : play2?.sub || "";
  sub.classList.toggle("help", time < helpEnd && helpEnd === sayEnd);
  sub.hidden = hide || !message;
  sub.style.bottom = play2?.story?.eventId === "wander" ? "21%" : "";
  assign(sub, message);
  g.save();
  g.setTransform(canvas.width / 960, 0, 0, canvas.height / 540, 0, 0);
  g.lineCap = "round";
  g.lineJoin = "round";
  if (play2) {
    play2.draw(g);
    if (!hide) guide2.draw(g, play2, time, prefs.auto);
  } else cover(g, api, time, pick2, records, lastGame);
  if (fade4 > 0) {
    g.fillStyle = "rgba(255,248,218," + Math.min(0.5, fade4 * 2) + ")";
    g.fillRect(0, 0, 960, 540);
  }
  g.restore();
}
var dir = (a, b) => +(held.has("Arrow" + a) || held.has("Key" + b));
function frame(now) {
  const wall = Math.max(0, (now - (prev || now)) / 1e3), dt = clamp21(wall, 0, 0.1);
  prev = now;
  if (!document.hidden && !locked) {
    if (modal === "choice" && play2 && index < 5) {
      decisionTime += wall;
      elapsedTime += wall;
    }
    if (!modal) {
      time += dt;
      fade4 = Math.max(0, fade4 - dt);
      spin();
      if (play2) {
        let u = X2 + dir("Right", "D") - dir("Left", "A"), v = Y2 + dir("Down", "S") - dir("Up", "W");
        if (index > 0) {
          if (Math.abs(u) >= Math.abs(v)) v = 0;
          else u = 0;
        }
        const l = Math.max(1, Math.hypot(u, v));
        u /= l;
        v /= l;
        if (index < 5) {
          elapsedTime += wall;
          if (play2.cinema) watchTime += wall;
          else if (play2.exploring) extraTime += wall;
          else if (play2.reading) readTime += wall;
          else clock[play2.scene - 1] = (clock[play2.scene - 1] || 0) + wall;
          if (play2.environment) audio.environment(play2.environment);
        }
        const n = Math.max(1, Math.ceil(dt * 90)), active = play2;
        for (let j = 0; j < n && active === play2 && !modal && !locked; j++) play2.tick(dt / n, u, v);
        if (travel && play2 && !play2.exploring) {
          write("street", { zone: "gate" });
          lobby();
        }
        if (play2 && play2 === active && !modal) {
          if (part !== play2.scene) {
            part = play2.scene;
            progress2();
            pendingSave = true;
          }
          since += dt;
          if (pendingSave || since > 2.4) {
            if (travel) {
              write("street", play2.story.mini.save());
              since = 0;
            } else save();
          }
          if (index !== 5) guide2.tick(dt, play2, prefs.auto, sayHelp);
        }
      }
    }
    paint3();
  }
  requestAnimationFrame(frame);
}
async function decode(src) {
  const im = new Image();
  im.src = src;
  await im.decode();
  return im;
}
try {
  const keys = ["tatami", "partition", "run12", "dash12", "gate", "entry", "lane", "estate", "works", "market", "alley", "park", "cafe", "turn12", "street12"];
  await Promise.all([loadMom(), loadProps(), loadViews(), ...keys.map(async (k, i) => assets[k] = await decode((i < 4 ? "" : "places/") + k + ".webp"))]);
  assets.bg = assets.tatami;
  assets.waitForScene = () => true;
  sounds();
  $("#load").hidden = true;
  score("calm");
  audio.environment("room");
  requestAnimationFrame(frame);
  if (location.hostname === "127.0.0.1" || location.hostname === "localhost") window.inspectGame = () => ({ play: play2, records, open, begin, menu, index, modal, audio, part, clock, assist: guide2.s, results: results(), prefs, mood, save });
} catch (e2) {
  console.error(e2);
  $("#load").textContent = "畫面載入中斷。點此重試";
  $("#load").onclick = () => location.reload();
}
