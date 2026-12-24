(() => {
  'use strict';

  const app = document.getElementById('app');
  const MAX = 99;

  /* ---------- Helpers ---------- */
  const producto = (id) => PRODUCTOS.find((p) => p.id === id);
  const plata = (n) => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  const imagen = (id) => `assets/img/${id}.webp`;

  /* ---------- Pedido (persistido en el navegador) ---------- */
  const guardado = {
    leer(clave, porDefecto) {
      try { return JSON.parse(localStorage.getItem(clave)) ?? porDefecto; } catch { return porDefecto; }
    },
    escribir(clave, valor) {
      try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* modo privado: sigue en memoria */ }
    },
  };

  const pedido = {
    items: new Map(),
    ultimoTotal: 0,
    cargar() {
      const datos = guardado.leer('shell-pedido', []);
      this.items = new Map((Array.isArray(datos) ? datos : [])
        .filter((x) => Array.isArray(x) && producto(x[0]) && Number.isInteger(x[1]) && x[1] > 0)
        .map(([id, n]) => [id, Math.min(n, MAX)]));
      this.ultimoTotal = Number(guardado.leer('shell-ultimo-total', 0)) || 0;
    },
    fijar(id, n) {
      if (n <= 0) this.items.delete(id);
      else this.items.set(id, Math.min(n, MAX));
      this.guardar();
    },
    agregar(id, n = 1) { this.fijar(id, (this.items.get(id) || 0) + n); },
    guardar() {
      guardado.escribir('shell-pedido', [...this.items]);
      pintarContador();
    },
    get cantidad() { return [...this.items.values()].reduce((a, n) => a + n, 0); },
    get total() { return [...this.items].reduce((a, [id, n]) => a + producto(id).precio * n, 0); },
    confirmar() {
      this.ultimoTotal = this.total;
      guardado.escribir('shell-ultimo-total', this.ultimoTotal);
      this.items.clear();
      this.guardar();
    },
  };

  function pintarContador() {
    document.querySelectorAll('[data-contador]').forEach((el) => { el.textContent = pedido.cantidad; });
  }

  /* ---------- Componentes ---------- */
  const volver = '<a class="pill" href="#/">← Volver al menú</a>';

  const control = (n, id, nombre) => `
    <div class="cantidad" role="group" aria-label="Cantidad de ${nombre}">
      <button type="button" data-accion="restar" data-id="${id}" aria-label="Restar uno" ${n <= 1 ? 'disabled' : ''}>−</button>
      <output aria-live="polite">${n}</output>
      <button type="button" data-accion="sumar" data-id="${id}" aria-label="Sumar uno" ${n >= MAX ? 'disabled' : ''}>+</button>
    </div>`;

  const card = (p) => `
    <article class="card">
      <img class="card__img" src="${imagen(p.id)}" alt="" loading="lazy">
      <h3><a href="#/producto/${p.id}">${p.nombre}</a></h3>
      <p class="card__desc">${p.corta}</p>
      <p class="card__precio">${plata(p.precio)}</p>
      <button type="button" class="boton" data-accion="comprar" data-id="${p.id}" aria-label="Agregar ${p.nombre} al pedido">
        <span class="solo-desktop">Agregar</span><span class="solo-mobile">Comprar</span>
      </button>
    </article>`;

  const cardRelacionado = (p) => `
    <article class="card card--relacionado">
      <img class="card__img" src="${imagen(p.id)}" alt="" loading="lazy">
      <h3><a href="#/producto/${p.id}">${p.nombre}</a></h3>
      <p class="card__precio">${plata(p.precio)}</p>
      <button type="button" class="boton" data-accion="comprar" data-id="${p.id}" aria-label="Comprar ${p.nombre}">
        <img class="solo-desktop" src="assets/icons/cart.svg" alt="" width="24" height="24">Comprar
      </button>
    </article>`;

  const categoria = (destino, nombre, contenido, activa) => `
    <button type="button" class="categoria" data-accion="ir" data-destino="${destino}" ${activa ? 'aria-current="true"' : ''}>
      <span class="categoria__circulo">${contenido}</span>${nombre}
    </button>`;

  /* ---------- Vistas ---------- */
  function vistaHome() {
    const combo = producto('combo');
    const logo = '<img class="categoria__logo" src="assets/icons/logo.svg" alt="">';
    return `
      <div class="contenido contenido--home">
        <section class="hero">
          <h1>Pedí online,<br>retirá sin filas.</h1>
          <p><span class="solo-desktop">Armá tu pedido y pasá a buscarlo por la estación.</span><span class="solo-mobile">Pasá a buscarlo por la estación.</span></p>
          <button type="button" class="boton" data-accion="ir" data-destino="cafeteria">Ver menú</button>
        </section>

        <nav class="categorias" aria-label="Categorías">
          ${categoria('cafeteria', 'Todos', logo, true)}
          ${categoria('cafeteria', 'Cafeteria', '<img class="categoria__cafe" src="assets/img/cat-cafeteria.webp" alt="">')}
          ${categoria('almuerzo', 'Almuerzo', `<span class="categoria__disco categoria__disco--almuerzo"><img src="${imagen('wrap')}" alt=""></span>`)}
          ${categoria('bebidas', 'Bebidas', `<span class="categoria__disco categoria__disco--bebidas"><img src="${imagen('cola')}" alt=""></span>`)}
          ${categoria('promos', 'Promos', logo)}
        </nav>

        <section class="promo" id="promos">
          <div class="promo__texto">
            <p class="promo__etiqueta">PROMO DEL DÍA</p>
            <h2><a href="#/producto/combo">${combo.nombre}</a></h2>
            <p class="promo__desc"><span class="solo-desktop">${combo.larga}</span><span class="solo-mobile">${combo.corta}</span></p>
            <p class="promo__precio">${plata(combo.precio)}</p>
            <button type="button" class="boton" data-accion="comprar" data-id="combo">Agregar combo</button>
          </div>
          <img class="promo__img" src="${imagen('combo')}" alt="">
        </section>

        ${SECCIONES.map((s) => {
          const lista = PRODUCTOS.filter((p) => p.seccion === s.id);
          return `
          <section class="seccion" id="${s.id}">
            <h2>${s.titulo}</h2>
            <div class="grilla" style="--columnas:${lista.length}">${lista.map(card).join('')}</div>
          </section>`;
        }).join('')}

        <section class="pasos" aria-label="Cómo funciona">
          <div><h3>1. Elegí</h3><p>Sumá tus productos al pedido.</p></div>
          <div><h3>2. Confirmá</h3><p>Revisá el total y confirmá.</p></div>
          <div><h3>3. Retirá</h3><p>Pasá por la estación sin hacer fila.</p></div>
        </section>
      </div>`;
  }

  function vistaProducto(p) {
    const i = PRODUCTOS.indexOf(p);
    const relacionados = [1, 2, 3, 4].map((n) => PRODUCTOS[(i + n) % PRODUCTOS.length]);
    return `
      <div class="contenido">
        <div class="barra">
          ${volver}
          <a class="pill pill--texto-rojo solo-desktop" href="#/pedido">Tu pedido (<span data-contador>0</span>)</a>
        </div>
        <section class="producto">
          <img class="producto__img" src="${imagen(p.id)}" alt="${p.nombre}">
          <div class="producto__detalle">
            <h1>${p.nombre}</h1>
            <p class="producto__desc">${p.larga}</p>
            <p class="producto__precio">${plata(p.precio)}</p>
            <p class="producto__etiqueta solo-desktop">Cantidad</p>
            <div data-control>${control(1, p.id, p.nombre)}</div>
            <button type="button" class="boton" data-accion="agregar" data-id="${p.id}">Agregar al pedido</button>
            <p class="producto__nota solo-desktop">Pedí online y retirá sin filas.</p>
          </div>
        </section>
        <h2 class="subtitulo">También te puede gustar</h2>
        <div class="grilla grilla--relacionados" style="--columnas:4">${relacionados.map(cardRelacionado).join('')}</div>
      </div>`;
  }

  function vistaPedido() {
    const items = [...pedido.items];
    return `
      <div class="contenido">
        <div class="barra">${volver}</div>
        <h1 class="titulo" tabindex="-1">Tu pedido</h1>
        <div class="columnas">
          <div class="items">
            ${items.length ? items.map(([id, n]) => {
              const p = producto(id);
              return `
              <article class="item">
                <img class="item__img" src="${imagen(id)}" alt="">
                <h2>${p.nombre}</h2>
                <p class="item__precio">${plata(p.precio)}</p>
                <button type="button" class="item__eliminar" data-accion="eliminar" data-id="${id}" aria-label="Eliminar ${p.nombre}">Eliminar</button>
                ${control(n, id, p.nombre)}
              </article>`;
            }).join('') : `
              <div class="vacio">
                <h2>Tu pedido está vacío</h2>
                <p>Sumá productos desde el menú.</p>
              </div>`}
          </div>
          <section class="resumen" aria-label="Resumen">
            <h2 class="solo-desktop">Resumen</h2>
            <p class="resumen__fila"><span>Subtotal</span><span>${plata(pedido.total)}</span></p>
            <p class="resumen__fila"><span>Retiro en estación</span><span>Gratis</span></p>
            <hr class="solo-desktop">
            <p class="resumen__total"><span>Total</span><strong>${plata(pedido.total)}</strong></p>
            <button type="button" class="boton" data-accion="confirmar" ${items.length ? '' : 'disabled'}>Confirmar pedido</button>
            <a class="resumen__seguir" href="#/">Seguir comprando</a>
          </section>
        </div>
      </div>`;
  }

  function vistaConfirmado() {
    return `
      <div class="contenido contenido--confirmado">
        <section class="confirmacion">
          <h1>¡Pedido confirmado!</h1>
          <p>Retiralo en la estación sin hacer fila.</p>
          <p class="confirmacion__total">Total: ${plata(pedido.ultimoTotal)}</p>
          <a class="boton" href="#/">Volver al inicio</a>
        </section>
      </div>`;
  }

  /* ---------- Router (hash: funciona en GitHub Pages y abriendo el archivo) ---------- */
  let rutaActual = null;
  let scrollHome = 0;

  function resolver() {
    const [, seccion, id] = location.hash.split('/');
    if (seccion === 'producto' && producto(id)) return { vista: 'producto', titulo: producto(id).nombre, html: () => vistaProducto(producto(id)) };
    if (seccion === 'pedido') return { vista: 'pedido', titulo: 'Tu pedido', html: vistaPedido };
    if (seccion === 'confirmado') return { vista: 'confirmado', titulo: 'Pedido confirmado', html: vistaConfirmado };
    return { vista: 'home', titulo: '', html: vistaHome };
  }

  function navegar() {
    const anterior = rutaActual;
    rutaActual = resolver();
    document.body.dataset.vista = rutaActual.vista;
    document.title = rutaActual.titulo ? `${rutaActual.titulo} · Menu Shell` : 'Menu Shell';
    app.innerHTML = rutaActual.html();
    pintarContador();

    // Al volver de un producto se retoma el menú donde estaba.
    const retomar = rutaActual.vista === 'home' && anterior?.vista === 'producto';
    window.scrollTo({ top: retomar ? scrollHome : 0, behavior: 'instant' });

    if (anterior) {
      app.focus({ preventScroll: true });
      app.classList.remove('entra');
      void app.offsetWidth;
      app.classList.add('entra');
    }
  }

  // Redibuja el pedido sin perder el foco del teclado.
  function refrescarPedido(accion, id) {
    app.innerHTML = vistaPedido();
    const mismo = app.querySelector(`[data-accion="${accion}"][data-id="${id}"]:not(:disabled)`);
    const hermano = app.querySelector(`.cantidad [data-id="${id}"]:not(:disabled)`);
    (mismo || hermano || app.querySelector('.titulo')).focus({ preventScroll: true });
  }

  const acciones = {
    ir({ destino }, boton) {
      if (boton.classList.contains('categoria')) {
        app.querySelector('.categoria[aria-current]')?.removeAttribute('aria-current');
        boton.setAttribute('aria-current', 'true');
      }
      const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(destino).scrollIntoView({ behavior: suave ? 'smooth' : 'auto' });
    },
    comprar({ id }) {
      pedido.agregar(id);
      location.hash = '#/pedido';
    },
    agregar({ id }) {
      pedido.agregar(id, Number(app.querySelector('.producto output').value));
      location.hash = '#/pedido';
    },
    sumar({ id }) { cambiar(id, 1, 'sumar'); },
    restar({ id }) { cambiar(id, -1, 'restar'); },
    eliminar({ id }) {
      pedido.fijar(id, 0);
      refrescarPedido('eliminar', id);
    },
    confirmar() {
      if (!pedido.cantidad) return;
      pedido.confirmar();
      location.replace('#/confirmado');
    },
  };

  function cambiar(id, delta, accion) {
    if (rutaActual.vista === 'pedido') {
      pedido.fijar(id, pedido.items.get(id) + delta);
      refrescarPedido(accion, id);
      return;
    }
    const n = Number(app.querySelector('.producto output').value) + delta;
    app.querySelector('.producto output').value = n;
    app.querySelector('.producto [data-accion="restar"]').disabled = n <= 1;
    app.querySelector('.producto [data-accion="sumar"]').disabled = n >= MAX;
  }

  app.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    if (boton) acciones[boton.dataset.accion](boton.dataset, boton);
  });
  window.addEventListener('scroll', () => {
    if (rutaActual?.vista === 'home' && resolver().vista === 'home') scrollHome = window.scrollY;
  }, { passive: true });
  window.addEventListener('hashchange', navegar);
  // Mantiene sincronizado el pedido entre pestañas.
  window.addEventListener('storage', () => {
    pedido.cargar();
    pintarContador();
    if (rutaActual.vista === 'pedido') app.innerHTML = vistaPedido();
  });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  pedido.cargar();
  navegar();
})();
