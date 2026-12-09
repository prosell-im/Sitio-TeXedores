<div class="preprints-page preprints-page">
  <section class="preprints-hero">
    <p class="preprints-eyebrow">Repositorio académico</p>
    <h1>Publicaciones oficiales</h1>
    <p class="preprints-lead">Consulta el catálogo de publicaciones del Instituto de Matemáticas.</p>
    <p class="preprints-description">Explora las obras, consulta sus fichas y visualiza los PDF disponibles.</p>
  </section>
  <section class="preprints-list">
    <div class="preprints-list-header"><div>
      <p class="preprints-section-label">Catálogo general</p>
      <h2>Explora nuestras publicaciones</h2>
    </div></div>
    <div class="preprints-search">
      <label for="preprints-search-input" class="preprints-search-label">Buscar publicaciones</label>
      <div class="preprints-search-box">
        <input type="search" id="preprints-search-input" placeholder="Buscar por título, autor, serie o identificador..." autocomplete="off">
      </div>
      <p id="oficiales-results-count" class="preprints-results-count" role="status" aria-live="polite"></p>
    </div>
    <div id="oficiales-no-results" class="preprints-no-results" hidden>
      <strong>No se encontraron publicaciones.</strong>
      <span>Prueba con otro título, autor, serie o identificador.</span>
    </div>
    
<article class="preprint-card oficial-card" data-coleccion="Papirhos">
  <div class="preprint-card-layout">
    <div class="preprint-cover"><img src="../portadas_oficiales/pap-tex-1.png" alt="Portada de Grupos I" loading="lazy"></div>
    <div class="preprint-card-main">
      <div class="preprint-card-top">
        <span class="preprint-id">pap-tex-1</span>
        <span class="preprint-date">Papirhos · Textos</span>
      </div>
      <div class="preprint-card-content">
        <h3 class="preprint-title"><a href="../publicaciones/pap-tex-1/">Grupos I</a></h3>
        <p class="preprint-authors">Diana Avella · Octavio Mendoza · Edith Corina Sáenz · María José Souto</p>
        <div class="preprint-summary-wrapper">
          <p class="preprint-summary preprint-summary-collapsed">Grupos I es el primero de dos libros dedicados a uno de los hitos que revolucionaron el pensamiento matemático de su época, y que hasta nuestros días juega un papel esencial en el estudio sistemático de las ciencias: la Teoría de Grupos.<br>En este tomo, los autores se dirigen al público en general al explicar de manera accesible algunos de los resultados clásicos de dicha teoría. Con años de experiencia docente, introducen también a los lectores en la abstracción y el arte de las demostraciones rigurosas. Además, el texto contiene una gran cantidad de notas históricas, ejemplos trabajados y ejercicios: inicia al revisar el conjunto de los números enteros que forman un grupo con la suma usual y, de manera paulatina, desarrolla una travesía por este apasionante tema.<br>El presente volumen abarca la aritmética en el conjunto de los números enteros, por ejemplo, la divisibilidad, el algoritmo de la división y el de Euclides, las congruencias y la función φ de Euler. Asimismo, se analizan los grupos de permutaciones, los cíclicos, los normales y el grupo cociente. Finalmente, se introduce el concepto de homomorfismo de grupos y se demuestran los —tan usados en matemáticas— teoremas de isomorfismo.</p>
          <button type="button" class="preprint-summary-toggle" aria-expanded="false">Ver más</button>
        </div>
      </div>
      <div class="preprint-card-footer">
        <div class="tex-disponibilidad" aria-label="Disponibilidad"><span class="tex-disponibilidad__badge">PDF disponible</span><span class="tex-disponibilidad__badge">Impreso disponible</span><span class="tex-disponibilidad__badge tex-disponibilidad__badge--preprint">Preprint disponible</span></div>
        <div class="preprint-actions">
          <a href="../publicaciones/pap-tex-1/" class="md-button md-button--primary">Ver ficha</a>
          <a href="../archivos_oficiales/pap-tex-1.pdf" target="_blank" rel="noopener" class="md-button preprint-secondary-button">Ver PDF</a>
          <a href="../htmls/pap-tex-1/" class="md-button md-button--primary">Ver html</a>
        </div>
      </div>
    </div>
  </div>
</article>
  </section>
</div>

<script>
(() => {
  const pagina = document.querySelector(".preprints-page");
  if (!pagina) return;
  const input = pagina.querySelector("#preprints-search-input");
  const tarjetas = Array.from(pagina.querySelectorAll(".oficial-card"));
  const contador = pagina.querySelector("#preprints-results-count");
  const vacio = pagina.querySelector("#preprints-no-results");

  function normalizar(valor) {
    return String(valor).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").trim();
  }
  // Una misma página de catálogo sirve para todas las colecciones.
  // Ejemplo: catalogo/?coleccion=papirhos
  // Solo se consideran fichas OFICIALES: los oficiales sin edición
  // oficial nunca se asignan aquí a una colección.
  const colecciones = {
    aportaciones: {
      nombre: "Aportaciones Matemáticas",
      valores: ["aportaciones matematicas"]
    },
    bachillerato: {
      nombre: "Temas de Matemáticas para el Bachillerato",
      valores: ["temas de matematicas para el bachillerato", "temas para el bachillerato"]
    },
    olimpiadas: {
      nombre: "Cuadernos de Olimpiadas de Matemáticas",
      valores: ["cuadernos de olimpiadas de matematicas", "cuadernos de olimpiadas"]
    },
    papirhos: {
      nombre: "Papirhos",
      valores: ["papirhos"]
    }
  };

  const parametro = new URLSearchParams(window.location.search).get("coleccion");
  const coleccionActiva = parametro && Object.prototype.hasOwnProperty.call(colecciones, parametro)
    ? colecciones[parametro] : null;

  const perteneceColeccion = tarjeta => !coleccionActiva ||
    coleccionActiva.valores.includes(normalizar(tarjeta.dataset.coleccion));

  if (coleccionActiva) {
    pagina.querySelector(".preprints-hero h1").textContent = coleccionActiva.nombre;
    pagina.querySelector(".preprints-eyebrow").textContent = "Colección · Publicaciones oficiales";
    pagina.querySelector(".preprints-lead").textContent =
      `Consulta las publicaciones oficiales de la colección ${coleccionActiva.nombre}.`;
    pagina.querySelector(".preprints-description").textContent =
      "Explora sus libros, consulta las fichas bibliográficas y los PDF disponibles.";
    pagina.querySelector(".preprints-section-label").textContent = "Catálogo por colección";
    pagina.querySelector(".preprints-list-header h2").textContent = "Publicaciones de esta colección";

    const volver = document.createElement("a");
    volver.className = "coleccion-catalogo__volver";
    volver.href = window.location.pathname;
    volver.textContent = "← Ver todas las publicaciones oficiales";
    pagina.querySelector(".preprints-hero").appendChild(volver);
  }

  const obrasEnColeccion = tarjetas.filter(perteneceColeccion).length;

  function filtrar() {
    const consulta = normalizar(input.value);
    let visibles = 0;
    tarjetas.forEach(tarjeta => {
      const encontrado = perteneceColeccion(tarjeta) &&
        normalizar(tarjeta.textContent).includes(consulta);
      tarjeta.hidden = !encontrado;
      if (encontrado) visibles++;
    });
    contador.textContent = visibles === 1 ?
      "1 publicación encontrada" : `${visibles} publicaciones encontradas`;
    vacio.hidden = visibles !== 0;

    if (!visibles && coleccionActiva && !obrasEnColeccion) {
      vacio.querySelector("strong").textContent =
        "Todavía no hay publicaciones oficiales en esta colección.";
      vacio.querySelector("span").textContent =
        "Puedes regresar al catálogo general para explorar otras colecciones.";
    }
  }
  pagina.querySelectorAll(".preprint-summary-toggle").forEach(boton => {
    boton.addEventListener("click", () => {
      const resumen = boton.parentElement.querySelector(".preprint-summary");
      const cerrado = resumen.classList.toggle("preprint-summary-collapsed");
      boton.textContent = cerrado ? "Ver más" : "Ver menos";
      boton.setAttribute("aria-expanded", String(!cerrado));
    });
  });
  input.addEventListener("input", filtrar);
  filtrar();
})();
</script>

