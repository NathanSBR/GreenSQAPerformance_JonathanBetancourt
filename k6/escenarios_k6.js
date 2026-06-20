import http from 'k6/http';
import { sleep } from 'k6';

const BASE_URL = 'https://test.k6.io/';

export const options = {
  discardResponseBodies: true,
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
  scenarios: {
    carga_controlada: {
      executor: 'constant-vus',
      vus: 10,
      duration: '30s',
      gracefulStop: '10s',
      exec: 'visitarSitioPublico',
    },
    rampa_pequena: {
      executor: 'ramping-vus',
      startTime: '45s',
      startVUs: 0,
      stages: [
        { duration: '20s', target: 10 },
        { duration: '20s', target: 10 },
        { duration: '20s', target: 0 },
      ],
      gracefulRampDown: '10s',
      exec: 'visitarSitioPublico',
    },
  },
};

export function visitarSitioPublico() {
  // Se usa test.k6.io porque es un sitio público dispuesto para pruebas
  // demostrativas de K6, evitando impactos sobre sistemas reales del cliente.
  http.get(BASE_URL);

  // La pausa evita generar solicitudes continuas por cada VU y mantiene la
  // ejecución en una escala pequeña y segura para fines de evidencia.
  sleep(1);
}

/*
  Escenario 1: carga_controlada
  - Mantiene 10 usuarios virtuales durante 30 segundos.
  - Sirve para demostrar una carga estable, corta y controlada.

  Escenario 2: rampa_pequena
  - Sube gradualmente hasta 10 usuarios, sostiene brevemente y baja a 0.
  - Sirve para observar el comportamiento de la herramienta ante una variación
    suave de concurrencia sin ejecutar una prueba agresiva.
*/
