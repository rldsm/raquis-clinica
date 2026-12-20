// Ejecutar node render.cjs tras editar raquis-clinica.js y guardar ambos archivos.
const fs = require('node:fs');
const Raquis = require('./raquis-clinica.js');
const landing = new Raquis();
landing.getAttribute = () => null;
const markup = landing.markup().replace('<main class="page">', '<main class="page" data-prerendered>');
fs.writeFileSync('index.html', `<!doctype html>
<html lang="es-CL">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Quiropráctica en Providencia y Santiago Centro | Raquis</title>
  <meta name="description" content="Agenda tu primera sesión de quiropráctica en Clínica Raquis. Revisa valores para particular y Fonasa, qué incluye la evaluación y cómo llegar a cada sede.">
  <link rel="canonical" href="https://raquischile.cl/conoce-clinica-raquis/">
  <script src="./raquis-clinica.js" defer></script>
</head>
<body style="margin:0">
  <raquis-clinica>${markup}</raquis-clinica>
</body>
</html>
`);
