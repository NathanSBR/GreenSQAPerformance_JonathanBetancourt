# Entrega Examen de Performance GreenSQA

Esta entrega corresponde al Examen de Performance GreenSQA preparado por Jonathan Betancourt.

El proyecto está organizado para conservar los documentos originales, registrar respuestas, mantener los scripts de K6 y almacenar evidencias de configuración y ejecución.

## Archivo principal de entrega

El documento consolidado principal de la entrega es:

```text
ENTREGA_PERFORMANCE_GREEN_SQA_JONATHAN_BETANCOURT.md
```

## Estructura

```text
documentos_originales/
respuestas/
k6/
k6/resultados/
evidencias/
evidencias/configuracion_escenarios/
evidencias/ejecucion_k6/
```

## Contenido principal

- `documentos_originales/`: archivos base recibidos para el examen.
- `respuestas/respuestas_parte_1.md`: preguntas teóricas de la primera parte con espacio para responder.
- `k6/escenarios_k6.js`: script demostrativo de K6 con escenarios pequeños y seguros.
- `k6/resultados/`: carpeta sugerida para guardar salidas o reportes de ejecución.
- `evidencias/configuracion_escenarios/`: capturas o evidencias de la configuración de escenarios.
- `evidencias/ejecucion_k6/`: capturas o evidencias de una ejecución pequeña en K6.

## Ejecución K6 demostrativa

La prueba K6 está configurada para usar el endpoint público de pruebas `https://test.k6.io/`.

No se deben ejecutar pruebas agresivas ni atacar sitios reales. La ejecución propuesta es pequeña, segura y únicamente demostrativa.

Comando básico:

```bash
k6 run k6/escenarios_k6.js
```

Comando opcional para guardar un resumen JSON:

```bash
k6 run --summary-export k6/resultados/resumen_k6.json k6/escenarios_k6.js
```

## Criterios básicos configurados

- `http_req_failed` menor a 1%.
- `http_req_duration` percentil 95 menor a 1000 ms.

## Resultado de ejecución K6

La ejecución demostrativa de `k6/escenarios_k6.js` fue realizada correctamente con una carga máxima de 10 usuarios virtuales.

Resultados principales:

- Escenario `carga_controlada`: 10 VUs durante 30 segundos.
- Escenario `rampa_pequena`: subida gradual hasta 10 VUs durante 1 minuto.
- `http_req_duration p(95)`: 96.69 ms.
- Threshold `p(95)<1000`: exitoso.
- `http_req_failed`: 0.00%.
- Threshold `rate<0.01`: exitoso.
- `http_reqs`: 1274.
- `iterations`: 637.
- VUs máximos: 10.
- Resultado general: ejecución exitosa, sin errores HTTP.

El resumen detallado de la ejecución se encuentra en `k6/resultados/resumen_ejecucion_k6.md`.

Las evidencias visuales de la ejecución se encuentran en:

```text
evidencias/ejecucion_k6/ejecucion_k6_10_vus_configuracion.png
evidencias/ejecucion_k6/ejecucion_k6_10_vus_resultados.png
```

La captura de configuración muestra los escenarios configurados. La captura de resultados muestra los thresholds, métricas HTTP, iteraciones y VUs.

## Nota

No se deben ejecutar pruebas pesadas ni agresivas. La ejecución documentada fue pequeña, segura y demostrativa.
