# Resumen de Ejecución K6

## 1. Qué se ejecutó

Se ejecutó el script `k6/escenarios_k6.js`, configurado con dos escenarios demostrativos contra el endpoint público de pruebas `https://test.k6.io/`.

Escenarios ejecutados:

- `carga_controlada`: 10 usuarios virtuales durante 30 segundos.
- `rampa_pequena`: subida gradual hasta 10 usuarios virtuales durante 1 minuto, con reducción posterior de la carga.

Resultados principales:

- `http_req_duration p(95)`: 96.69 ms.
- Threshold `p(95)<1000`: exitoso.
- `http_req_failed`: 0.00%.
- Threshold `rate<0.01`: exitoso.
- `http_reqs`: 1274.
- `iterations`: 637.
- VUs máximos: 10.
- Resultado general: ejecución exitosa, sin errores HTTP.

## 2. Por qué la prueba fue pequeña y segura

La prueba fue configurada con un máximo de 10 usuarios virtuales para evitar generar una carga agresiva o riesgosa. El objetivo era demostrar el uso de K6, validar la configuración de escenarios y obtener métricas básicas de desempeño, no realizar una prueba de estrés ni intentar encontrar límites de capacidad.

También se utilizó `https://test.k6.io/`, un sitio público dispuesto para pruebas demostrativas de K6. Esto evita impactar sistemas reales del cliente o servicios productivos no autorizados.

## 3. Qué significan las métricas principales

- `http_req_duration p(95)`: indica que el 95% de las solicitudes respondieron en 96.69 ms o menos. Al estar por debajo del threshold de 1000 ms, el criterio de tiempo de respuesta fue exitoso.
- `http_req_failed`: representa el porcentaje de solicitudes HTTP fallidas. El resultado fue 0.00%, por lo que no se presentaron errores HTTP durante la ejecución.
- `http_reqs`: corresponde al total de solicitudes HTTP realizadas durante la prueba. En esta ejecución se realizaron 1274 solicitudes.
- `iterations`: indica cuántas veces los usuarios virtuales completaron el flujo definido en el script. En esta ejecución se completaron 637 iteraciones.
- VUs máximos: muestra el máximo de usuarios virtuales concurrentes alcanzados. La prueba llegó a 10 VUs, como estaba previsto.
- Thresholds: son criterios de aceptación definidos en el script. Ambos thresholds configurados fueron exitosos.

## 4. Conclusión breve de la ejecución

La ejecución fue exitosa y se comportó de acuerdo con la configuración esperada. No se registraron errores HTTP, el percentil 95 del tiempo de respuesta estuvo ampliamente por debajo del límite definido y la carga máxima se mantuvo en 10 usuarios virtuales, cumpliendo el propósito de una prueba pequeña, segura y demostrativa.

## 5. Evidencia visual

Las evidencias visuales de la ejecución se encuentran en las siguientes rutas:

```text
evidencias/ejecucion_k6/ejecucion_k6_10_vus_configuracion.png
evidencias/ejecucion_k6/ejecucion_k6_10_vus_resultados.png
```

La captura de configuración muestra los escenarios configurados. La captura de resultados muestra los thresholds, métricas HTTP, iteraciones y VUs.
