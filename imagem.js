/* Lacrium - desenvolvido por Adilton Andre (adiltonandre@gmail.com). (c) 2026 Todos os direitos reservados. */
/* Scanner do Lacrium: acha a folha na foto, endireita, limpa as sombras e gera o PDF.
   Tudo acontece no celular; nenhuma foto passa por serviço de terceiros. */
var Imagem = (function () {
  var MAX_FOTO = 2600, MAX_FOLHA = 2100;
  var INTEIRA = [[0, 0], [1, 0], [1, 1], [0, 1]];

  function tela(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function ctx(c) { return c.getContext('2d', { willReadFrequently: true }); }
  function paraBlob(c, q) {
    return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error('Faltou memória para a imagem.')); }, 'image/jpeg', q); });
  }
  function abrir(blob) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(blob), im = new Image();
      im.onload = function () { ok(im); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error('Não consegui abrir esta imagem. Use uma foto JPG ou PNG.')); };
      im.src = u;
    });
  }
  async function paraTela(blob, max) {
    var im = await abrir(blob), k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
    var c = tela(Math.max(1, Math.round(im.naturalWidth * k)), Math.max(1, Math.round(im.naturalHeight * k)));
    var g = ctx(c);
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(im, 0, 0, c.width, c.height);
    return c;
  }

  /* Separa claro de escuro (Otsu), pega a maior mancha clara e usa as 4 pontas dela. */
  function detectar(c) {
    var k = 260 / Math.max(c.width, c.height), w = Math.max(8, Math.round(c.width * k)), h = Math.max(8, Math.round(c.height * k));
    var p = tela(w, h), g = ctx(p);
    g.imageSmoothingQuality = 'high';
    g.drawImage(c, 0, 0, w, h);
    var d = g.getImageData(0, 0, w, h).data, n = w * h, cinza = new Float32Array(n), i, x, y;
    for (i = 0; i < n; i++) cinza[i] = Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) * .5 + (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 6;
    for (var v = 0; v < 2; v++) {
      var s = new Float32Array(n);
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        var soma = 0, q = 0;
        for (var a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++) {
          var yy = y + a, xx = x + b;
          if (yy >= 0 && yy < h && xx >= 0 && xx < w) { soma += cinza[yy * w + xx]; q++; }
        }
        s[y * w + x] = soma / q;
      }
      cinza = s;
    }
    var hist = new Array(256).fill(0), total = 0;
    for (i = 0; i < n; i++) { hist[cinza[i] | 0]++; total += cinza[i] | 0; }
    var wB = 0, sB = 0, melhor = -1, corte = 128;
    for (i = 0; i < 256; i++) {
      wB += hist[i]; if (!wB) continue;
      var wF = n - wB; if (!wF) break;
      sB += i * hist[i];
      var dif = sB / wB - (total - sB) / wF, val = wB * wF * dif * dif;
      if (val > melhor) { melhor = val; corte = i; }
    }
    var visto = new Uint8Array(n), fila = new Int32Array(n), maior = null;
    for (i = 0; i < n; i++) {
      if (visto[i] || cinza[i] <= corte) continue;
      var ini = 0, fim = 0;
      fila[fim++] = i; visto[i] = 1;
      var e = [[1e9], [-1e9], [-1e9], [1e9]];
      while (ini < fim) {
        var o = fila[ini++]; x = o % w; y = (o - x) / w;
        if (x + y < e[0][0]) e[0] = [x + y, x, y];
        if (x - y > e[1][0]) e[1] = [x - y, x, y];
        if (x + y > e[2][0]) e[2] = [x + y, x, y];
        if (x - y < e[3][0]) e[3] = [x - y, x, y];
        if (x > 0 && !visto[o - 1] && cinza[o - 1] > corte) { visto[o - 1] = 1; fila[fim++] = o - 1; }
        if (x < w - 1 && !visto[o + 1] && cinza[o + 1] > corte) { visto[o + 1] = 1; fila[fim++] = o + 1; }
        if (y > 0 && !visto[o - w] && cinza[o - w] > corte) { visto[o - w] = 1; fila[fim++] = o - w; }
        if (y < h - 1 && !visto[o + w] && cinza[o + w] > corte) { visto[o + w] = 1; fila[fim++] = o + w; }
      }
      if (!maior || fim > maior.area) maior = { area: fim, e: e };
    }
    if (!maior) return null;
    var cs = maior.e.map(function (t) { return [t[1], t[2]]; });
    var ar = area(cs), razao = maior.area / (ar || 1);
    if (ar < n * .12 || ar > n * .97 || razao < .75 || razao > 1.25 || !convexo(cs)) return null;
    cs = refinar(cs, cinza, w, h, corte) || cs;
    return cs.map(function (t) { return [Math.min(1, Math.max(0, (t[0] + .5) / w)), Math.min(1, Math.max(0, (t[1] + .5) / h))]; });
  }

  /* Acompanha a borda de cada lado, traça a melhor reta e cruza as retas: cantos bem mais exatos. */
  function refinar(cs, cinza, w, h, corte) {
    var retas = [], i, j;
    function luz(x, y) {
      if (x < 0 || y < 0 || x > w - 1.01 || y > h - 1.01) return 0;
      var x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, o = y0 * w + x0;
      return (cinza[o] * (1 - fx) + cinza[o + 1] * fx) * (1 - fy) + (cinza[o + w] * (1 - fx) + cinza[o + w + 1] * fx) * fy;
    }
    for (i = 0; i < 4; i++) {
      var a = cs[i], b = cs[(i + 1) % 4], L = dist(a, b), dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L, ps = [];
      for (j = 0; j <= 50; j++) {
        var t = L * (.08 + .84 * j / 50), x = a[0] + dx * t, y = a[1] + dy * t;
        for (var s = -8; s < 8; s += .5) {
          var v0 = luz(x - dy * -s, y + dx * -s), v1 = luz(x - dy * -(s + .5), y + dx * -(s + .5));
          if (v0 > corte && v1 <= corte) { ps.push([t, s + .5 * (v0 - corte) / (v0 - v1)]); break; }
        }
      }
      if (ps.length < 20) return null;
      var m, k;
      for (var rodada = 0; rodada < 3; rodada++) {
        var n = ps.length, st = 0, ss = 0, stt = 0, sts = 0;
        ps.forEach(function (q) { st += q[0]; ss += q[1]; stt += q[0] * q[0]; sts += q[0] * q[1]; });
        m = (n * sts - st * ss) / (n * stt - st * st); k = (ss - m * st) / n;
        var erros = ps.map(function (q) { return Math.abs(q[1] - m * q[0] - k); }).sort(function (p, q) { return p - q; });
        var lim = Math.max(.4, erros[n >> 1] * 2.5);
        ps = ps.filter(function (q) { return Math.abs(q[1] - m * q[0] - k) <= lim; });
        if (ps.length < 12) return null;
      }
      function ponto(t) { var s = m * t + k - 1.1; /* um fio para dentro, sem levar o fundo */ return [a[0] + dx * t + dy * s, a[1] + dy * t - dx * s]; }
      retas.push([ponto(0), ponto(L)]);
    }
    var r = [];
    for (i = 0; i < 4; i++) {
      var p = retas[(i + 3) % 4], q = retas[i];
      var d1 = [p[1][0] - p[0][0], p[1][1] - p[0][1]], d2 = [q[1][0] - q[0][0], q[1][1] - q[0][1]], den = d1[0] * d2[1] - d1[1] * d2[0];
      if (Math.abs(den) < 1e-6) return null;
      var z = ((q[0][0] - p[0][0]) * d2[1] - (q[0][1] - p[0][1]) * d2[0]) / den, c = [p[0][0] + d1[0] * z, p[0][1] + d1[1] * z];
      if (dist(c, cs[i]) > 14) return null;
      r.push(c);
    }
    return convexo(r) ? r : null;
  }
  function area(q) {
    var s = 0;
    for (var i = 0; i < 4; i++) { var a = q[i], b = q[(i + 1) % 4]; s += a[0] * b[1] - b[0] * a[1]; }
    return Math.abs(s) / 2;
  }
  function convexo(q) {
    for (var i = 0; i < 4; i++) {
      var a = q[i], b = q[(i + 1) % 4], c = q[(i + 2) % 4];
      if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) <= 0) return false;
    }
    return true;
  }

  /* Transformação que leva o retângulo final (w x h) para os 4 cantos da foto. */
  function homografia(w, h, q) {
    var de = [[0, 0], [w, 0], [w, h], [0, h]], m = [], i, j, k;
    for (i = 0; i < 4; i++) {
      var x = de[i][0], y = de[i][1], u = q[i][0], v = q[i][1];
      m.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
    }
    for (i = 0; i < 8; i++) {
      var p = i;
      for (j = i + 1; j < 8; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j;
      var t = m[i]; m[i] = m[p]; m[p] = t;
      for (j = 0; j < 8; j++) if (j !== i) { var f = m[j][i] / m[i][i]; for (k = i; k < 9; k++) m[j][k] -= f * m[i][k]; }
    }
    return m.map(function (l, r) { return l[8] / l[r]; });
  }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

  function endireitar(foto, cantos) {
    var W = foto.width, H = foto.height, q = cantos.map(function (c) { return [c[0] * W, c[1] * H]; });
    var w = Math.max(dist(q[0], q[1]), dist(q[3], q[2])), h = Math.max(dist(q[0], q[3]), dist(q[1], q[2]));
    var k = Math.min(1, MAX_FOLHA / Math.max(w, h));
    w = Math.max(20, Math.round(w * k)); h = Math.max(20, Math.round(h * k));
    var H8 = homografia(w, h, q), src = ctx(foto).getImageData(0, 0, W, H).data;
    var c = tela(w, h), g = ctx(c), img = g.createImageData(w, h), o = img.data, z = 0;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++, z += 4) {
      var px = x + .5, py = y + .5, dn = H8[6] * px + H8[7] * py + 1;
      var sx = (H8[0] * px + H8[1] * py + H8[2]) / dn - .5, sy = (H8[3] * px + H8[4] * py + H8[5]) / dn - .5;
      sx = sx < 0 ? 0 : sx > W - 1.001 ? W - 1.001 : sx; sy = sy < 0 ? 0 : sy > H - 1.001 ? H - 1.001 : sy;
      var x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, a = (y0 * W + x0) * 4, b = a + W * 4;
      for (var t = 0; t < 3; t++) o[z + t] = (src[a + t] * (1 - fx) + src[a + 4 + t] * fx) * (1 - fy) + (src[b + t] * (1 - fx) + src[b + 4 + t] * fx) * fy;
      o[z + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  /* Estima a cor do papel em cada região e divide por ela: some a sombra, o papel fica branco. */
  function limpar(c, modo) {
    if (modo === 'original') return c;
    var w = c.width, h = c.height, g = ctx(c), img = g.getImageData(0, 0, w, h), d = img.data;
    var lado = Math.max(12, Math.round(Math.max(w, h) / 64)), gw = Math.ceil(w / lado), gh = Math.ceil(h / lado);
    var fundo = [0, 1, 2].map(function () { return new Float32Array(gw * gh); }), x, y, t, i;
    for (var cy = 0; cy < gh; cy++) for (var cx = 0; cx < gw; cx++) for (t = 0; t < 3; t++) {
      var vs = [];
      for (y = cy * lado; y < Math.min(h, (cy + 1) * lado); y += 3) for (x = cx * lado; x < Math.min(w, (cx + 1) * lado); x += 3) vs.push(d[(y * w + x) * 4 + t]);
      vs.sort(function (a, b) { return a - b; });
      fundo[t][cy * gw + cx] = vs[Math.floor(vs.length * .85)] || 0;
    }
    function passa(f, r, junta, fim) {
      var s = new Float32Array(gw * gh);
      for (var yy = 0; yy < gh; yy++) for (var xx = 0; xx < gw; xx++) {
        var ac = 0, q = 0;
        for (var a = Math.max(0, yy - r); a <= Math.min(gh - 1, yy + r); a++) for (var b = Math.max(0, xx - r); b <= Math.min(gw - 1, xx + r); b++) { ac = junta(ac, f[a * gw + b]); q++; }
        s[yy * gw + xx] = fim(ac, q);
      }
      return s;
    }
    fundo = fundo.map(function (f) {
      f = passa(f, 2, Math.max, function (a) { return a; });
      for (var r = 0; r < 2; r++) f = passa(f, 2, function (a, b) { return a + b; }, function (a, q) { return a / q; });
      return f;
    });
    var pb = modo === 'pb', lo = pb ? .42 : .14, hi = pb ? .86 : .94;
    for (y = 0, i = 0; y < h; y++) {
      var fy = Math.min(gh - 1, Math.max(0, (y + .5) / lado - .5)), y0 = fy | 0, y1 = Math.min(gh - 1, y0 + 1), ky = fy - y0;
      for (x = 0; x < w; x++, i += 4) {
        var fx = Math.min(gw - 1, Math.max(0, (x + .5) / lado - .5)), x0 = fx | 0, x1 = Math.min(gw - 1, x0 + 1), kx = fx - x0, sm = 0;
        for (t = 0; t < 3; t++) {
          var f = fundo[t], b0 = (f[y0 * gw + x0] * (1 - kx) + f[y0 * gw + x1] * kx) * (1 - ky) + (f[y1 * gw + x0] * (1 - kx) + f[y1 * gw + x1] * kx) * ky;
          var r = d[i + t] / Math.max(50, b0);
          if (pb) sm += r; else d[i + t] = 255 * (r - lo) / (hi - lo);
        }
        if (pb) d[i] = d[i + 1] = d[i + 2] = 255 * (sm / 3 - lo) / (hi - lo);
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  function reduzir(c, lado) {
    var k = Math.min(1, lado / Math.max(c.width, c.height)), m = tela(Math.max(1, Math.round(c.width * k)), Math.max(1, Math.round(c.height * k))), g = ctx(m);
    g.fillStyle = '#fff'; g.fillRect(0, 0, m.width, m.height);
    g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, m.width, m.height);
    return m;
  }
  function miniatura(c) { return reduzir(c, 210).toDataURL('image/jpeg', .7); }

  async function novaPagina(arquivo) {
    var c = await paraTela(arquivo, MAX_FOTO), achou = detectar(c);
    return { foto: await paraBlob(c, .93), cantos: achou || INTEIRA, achou: !!achou, modo: 'cor' };
  }
  async function processar(p) {
    var c = limpar(endireitar(await paraTela(p.foto, MAX_FOTO), p.cantos), p.modo);
    p.blob = await paraBlob(c, .82); p.w = c.width; p.h = c.height; p.mini = miniatura(c);
    if (p.url) URL.revokeObjectURL(p.url);
    p.url = URL.createObjectURL(p.blob);
    return p;
  }
  async function girar(p) {
    var c = await paraTela(p.foto, MAX_FOTO), r = tela(c.height, c.width), g = ctx(r);
    g.translate(c.height, 0); g.rotate(Math.PI / 2); g.drawImage(c, 0, 0);
    p.foto = await paraBlob(r, .93);
    var n = p.cantos.map(function (a) { return [1 - a[1], a[0]]; });
    p.cantos = [n[3], n[0], n[1], n[2]];
    return p;
  }

  /* PDF mínimo: uma imagem JPEG por página, sem biblioteca externa. */
  async function pdf(paginas) {
    var te = new TextEncoder(), partes = [], pos = 0, onde = [];
    function por(x) { var b = typeof x === 'string' ? te.encode(x) : x; partes.push(b); pos += b.length; }
    function obj(n, t) { onde[n] = pos; por(n + ' 0 obj\n' + t + '\nendobj\n'); }
    por('%PDF-1.4\n'); por(new Uint8Array([37, 226, 227, 207, 211, 10]));
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Count ' + paginas.length + ' /Kids [' + paginas.map(function (p, i) { return (3 + i * 3) + ' 0 R'; }).join(' ') + '] >>');
    for (var i = 0; i < paginas.length; i++) {
      var p = paginas[i], n = 3 + i * 3, L = p.w > p.h ? 842 : 595, A = Math.round(L * p.h / p.w * 100) / 100;
      var cont = 'q ' + L + ' 0 0 ' + A + ' 0 0 cm /I Do Q', b = new Uint8Array(await p.blob.arrayBuffer());
      obj(n, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + L + ' ' + A + '] /Resources << /XObject << /I ' + (n + 2) + ' 0 R >> >> /Contents ' + (n + 1) + ' 0 R >>');
      obj(n + 1, '<< /Length ' + cont.length + ' >>\nstream\n' + cont + '\nendstream');
      onde[n + 2] = pos;
      por((n + 2) + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + b.length + ' >>\nstream\n');
      por(b); por('\nendstream\nendobj\n');
    }
    var ini = pos, qtd = onde.length;
    por('xref\n0 ' + qtd + '\n0000000000 65535 f \n');
    for (i = 1; i < qtd; i++) por(('0000000000' + onde[i]).slice(-10) + ' 00000 n \n');
    por('trailer\n<< /Size ' + qtd + ' /Root 1 0 R >>\nstartxref\n' + ini + '\n%%EOF');
    return new Blob(partes, { type: 'application/pdf' });
  }

  return { novaPagina: novaPagina, processar: processar, girar: girar, pdf: pdf, paraTela: paraTela, detectar: detectar, convexo: convexo, miniatura: miniatura, INTEIRA: INTEIRA };
})();
