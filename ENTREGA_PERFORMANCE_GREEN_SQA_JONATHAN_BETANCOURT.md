# Examen de Performance GreenSQA

## Ecommerce TodoAquí

**Jonathan Betancourt**

---

## 1. Respuestas de la primera parte

### Pregunta 1

**¿Qué sucede cuando el sistema de pruebas de desempeño no es equivalente al entorno de producción?**

**Respuesta:** Opción a. Las proyecciones son menos confiables y el riesgo incrementa debido a que los resultados no son representativos.

**Justificación:** Los resultados son menos confiables porque el ambiente no representa correctamente producción. Por esta razón, las proyecciones pueden ser incorrectas y el riesgo aumenta.

### Pregunta 2

**En una búsqueda de e-commerce, la primera consulta tarda 5 segundos y las siguientes con la misma data tardan 0.01 segundos. ¿Qué debe hacerse durante la grabación de scripts?**

**Respuesta:** Opción c. Debe asegurarse que la cache se borre porque los resultados de la consulta probablemente están siendo almacenados en caché.

**Justificación:** Probablemente los resultados están siendo almacenados en caché. Por eso se debe controlar o limpiar la caché para evitar resultados no representativos durante la prueba.

### Pregunta 3

**¿Qué ambientes tienen mayor riesgo de rendimiento por pérdidas de memoria?**

**Respuesta:** Opción b. 2, 3, 4, 5.

**Justificación:** Los ambientes cloud o dinámicos, cliente-servidor/browser, mobile y embedded pueden presentar mayor riesgo por consumo progresivo de memoria, manejo de sesiones, recursos limitados o servicios de larga ejecución.

### Pregunta 4

**¿Cuál es un principio importante en pruebas de desempeño?**

**Respuesta:** Opción b. El resultado debe ser reproducible cuando el sistema bajo pruebas no tiene cambios.

**Justificación:** Los resultados deben ser reproducibles cuando el sistema bajo prueba no cambia, porque la reproducibilidad permite comparar ejecuciones, analizar tendencias y validar mejoras.

---

## 2. Plan de pruebas no funcionales resumido

### Objetivo

Validar el comportamiento, estabilidad y capacidad del portal Ecommerce TodoAquí ante el lanzamiento con pautas masivas, considerando el acceso concurrente esperado, el crecimiento de usuarios y la necesidad de identificar el punto de inflexión del sistema.

### Alcance

El alcance incluye la evaluación de flujos críticos del portal bajo condiciones controladas de carga, concurrencia, capacidad y estrés. Se recomienda incluir acceso al portal, inicio de sesión si aplica, búsqueda o navegación de productos, consulta de detalle de producto y flujo de compra o transacciones críticas.

### Tipos de pruebas recomendadas

- **Carga:** validar que el sistema soporte la demanda esperada, especialmente el objetivo mínimo de 1000 usuarios concurrentes.
- **Estrés:** incrementar carga de forma controlada por encima de lo esperado para observar degradación, errores y límites operativos.
- **Capacidad:** ejecutar incrementos progresivos para identificar el punto de inflexión.
- **Concurrencia:** verificar que múltiples usuarios ejecuten operaciones críticas simultáneamente sin bloqueos, errores funcionales o degradación excesiva.

### Qué se debe medir

- Tiempo de respuesta.
- Throughput.
- Porcentaje de error.
- Transacciones esperadas, lanzadas y completadas.
- CPU.
- Memoria.
- Red.
- Disco.

### Escenarios propuestos

- **Smoke test pequeño:** prueba corta y de baja concurrencia para validar scripts, datos, ambiente, monitoreo y conectividad.
- **Carga esperada con 1000 usuarios concurrentes:** simulación del volumen mínimo requerido por el cliente durante el lanzamiento.
- **Capacidad progresiva:** incremento gradual de usuarios para encontrar el punto de inflexión.
- **Estrés controlado:** carga superior a la esperada, de forma gradual y monitoreada, para conocer el comportamiento ante condiciones exigentes.

### Criterios de aceptación sugeridos

- Tiempo de respuesta p95 menor o igual a 5 segundos para operaciones críticas.
- Error rate menor al 1%.
- Sistema estable durante la duración de la prueba.
- Sin saturación crítica sostenida de CPU, memoria, red o disco.

### Precondiciones

- Ambiente de pruebas disponible y lo más equivalente posible a producción.
- Flujos críticos definidos y aprobados por el cliente.
- Datos de prueba preparados y representativos.
- Herramienta de pruebas configurada.
- Monitoreo de infraestructura y aplicación habilitado.
- Ventana de ejecución aprobada.
- Criterios de aceptación acordados con los interesados.

### Riesgos

- Ambiente de pruebas diferente a producción.
- Datos de prueba insuficientes o poco representativos.
- Falta de monitoreo durante la ejecución.
- Dependencia de servicios externos.
- Carga mal dimensionada o ejecución sin control.
- Resultados no concluyentes por flujos críticos mal definidos.

### Responsabilidades

- **Equipo de pruebas:** diseño de escenarios, scripts, ejecución y análisis.
- **Equipo de infraestructura:** monitoreo de CPU, memoria, red, disco y disponibilidad.
- **Equipo de desarrollo:** apoyo en análisis de errores, cuellos de botella y ajustes.
- **Cliente o negocio:** definición de flujos críticos, volúmenes esperados y criterios de aceptación.
- **Líder del proyecto:** coordinación de ventanas, comunicación de resultados y seguimiento.

### Recomendaciones iniciales

Ejecutar primero un smoke test pequeño, validar que el ambiente sea representativo, asegurar monitoreo completo, incrementar carga de forma gradual y documentar resultados, evidencias, conclusiones y recomendaciones por cada ejecución.

---

## 3. Configuración de escenarios K6

El script utilizado fue `k6/escenarios_k6.js`, configurado contra el endpoint público de pruebas `https://test.k6.io/`.

### Escenario `carga_controlada`

- Executor: `constant-vus`.
- Usuarios virtuales: 10.
- Duración: 30 segundos.
- Objetivo: demostrar una carga estable, corta y controlada.

### Escenario `rampa_pequena`

- Executor: `ramping-vus`.
- Inicio: 0 usuarios virtuales.
- Rampa: subida gradual hasta 10 usuarios.
- Sostenimiento breve en 10 usuarios.
- Bajada gradual hasta 0 usuarios.
- Objetivo: observar el comportamiento de la herramienta ante una variación suave de concurrencia.

### Justificación de configuración

Los escenarios se configuraron con una carga pequeña y controlada para demostrar el funcionamiento de K6 sin ejecutar pruebas agresivas ni afectar sitios reales. El endpoint usado es un sitio público dispuesto para pruebas demostrativas, y la escala máxima se mantuvo en 10 usuarios virtuales.

Los thresholds básicos configurados fueron:

- `http_req_failed` menor a 1%.
- `http_req_duration p(95)` menor a 1000 ms.

---

## 4. Resultado de ejecución K6

La ejecución K6 fue realizada correctamente con el script `k6/escenarios_k6.js`.

Resultados principales:

- `http_req_duration p(95)`: 96.69 ms.
- `http_req_failed`: 0.00%.
- `http_reqs`: 1274.
- `iterations`: 637.
- VUs máximos: 10.
- Resultado general: ejecución exitosa, sin errores HTTP.

### Conclusión de ejecución

La prueba demostrativa fue exitosa. Los thresholds definidos se cumplieron, no se presentaron errores HTTP y el tiempo de respuesta p95 se mantuvo ampliamente por debajo del límite de 1000 ms. La ejecución fue pequeña, segura y adecuada para evidenciar el uso de K6 sin afectar sistemas reales.

---

## 5. Análisis del informe PNF

### Escenario de carga: `TransaccionesTarjetaCredito`

Datos principales:

- Hilos: 780.
- Duración: 30 minutos.
- Transacciones esperadas: 23400.
- Transacciones lanzadas: 5122.
- Transacciones completadas: 2795.
- Transacciones fallidas: 2327.
- Porcentaje de error: 45.43%.
- Tiempo esperado: 5 segundos.
- Tiempo promedio obtenido: 32.984 segundos.
- Tiempo máximo: 202.681 segundos.
- Throughput: 4.33 transacciones por segundo.
- Resultado: Fallido.

El escenario presenta una degradación significativa frente al comportamiento esperado. Solo se completaron 2795 transacciones de 23400 esperadas y el porcentaje de error de 45.43% es crítico para una operación transaccional como pago con tarjeta de crédito. El tiempo promedio obtenido fue más de seis veces superior al tiempo esperado.

### Escenario de capacidad: `ProductosPersonalizados`

Datos principales:

- Hilos: 330.
- Duración: 30 minutos.
- Transacciones esperadas: 58500.
- Transacciones lanzadas: 20375.
- Transacciones completadas: 19276.
- Transacciones fallidas: 1099.
- Porcentaje de error: 5.39%.
- Tiempo esperado: 9 segundos.
- Tiempo promedio obtenido: 29.28 segundos.
- Tiempo máximo: 2500.163 segundos.
- Throughput: 6.32 transacciones por segundo.
- Observación: desconexión entre la herramienta de carga y el sistema por saturación.
- Resultado: Fallido.

El escenario de capacidad tampoco cumple los criterios esperados. El error de 5.39% supera el umbral recomendado y el tiempo máximo de 2500.163 segundos evidencia degradación severa, bloqueos, colas o saturación de componentes.

### Transaccionalidad

En ambos escenarios se observa pérdida transaccional relevante entre transacciones esperadas, lanzadas y completadas. En `TransaccionesTarjetaCredito`, la brecha es crítica y afecta un flujo sensible del negocio. En `ProductosPersonalizados`, aunque se completó un volumen mayor, la diferencia frente a lo esperado y las transacciones fallidas evidencian falta de estabilidad.

### Tiempos de respuesta

Los tiempos de respuesta superan ampliamente los objetivos definidos. En `TransaccionesTarjetaCredito`, el promedio fue 32.984 segundos frente a 5 segundos esperados. En `ProductosPersonalizados`, el promedio fue 29.28 segundos frente a 9 segundos esperados, con un máximo de 2500.163 segundos.

### Errores

El porcentaje de error está por encima del criterio recomendado en ambos escenarios. El 45.43% del escenario de carga es crítico, y el 5.39% del escenario de capacidad también representa riesgo para la continuidad del servicio y la experiencia de usuario.

### Infraestructura

- **CPU:** revisar utilización durante picos, especialmente en servidores de aplicación, servicios transaccionales y base de datos.
- **Memoria:** validar consumo, crecimiento progresivo, uso de heap, recolección de basura y posibles fugas.
- **Red:** analizar latencia, errores de conexión, timeouts, ancho de banda y comunicación entre componentes.
- **Disco:** revisar uso, tiempos de lectura/escritura, colas de I/O y comportamiento de logs o persistencia.

### Conclusiones

El portal no cumple los criterios de aceptación definidos, debido a altos tiempos de respuesta, pérdida transaccional, errores y señales de saturación. Se recomienda optimizar aplicación, servicios, base de datos e infraestructura antes de una nueva ejecución de carga o capacidad.

### Recomendaciones técnicas

- Analizar logs de aplicación, servicios y base de datos durante los periodos de mayor degradación.
- Identificar cuellos de botella en consultas, transacciones, integraciones y servicios externos.
- Optimizar consultas de base de datos, índices, planes de ejecución y tiempos de bloqueo.
- Revisar pools de conexión, timeouts, colas y límites de concurrencia.
- Evaluar escalamiento horizontal o vertical de componentes críticos.
- Implementar o ajustar mecanismos de caché donde aplique.
- Fortalecer monitoreo de CPU, memoria, red, disco, errores y tiempos por componente.

### Recomendaciones de proyecto

- No avanzar a pruebas de mayor carga sin corregir hallazgos críticos.
- Priorizar el flujo de pago con tarjeta de crédito por impacto de negocio.
- Definir criterios de aceptación por transacción crítica.
- Asegurar un ambiente de pruebas representativo frente a producción.
- Coordinar ventanas de prueba con monitoreo activo.
- Documentar hallazgos, acciones correctivas y resultados comparativos por iteración.

### Sugerencia de nueva iteración

Se recomienda una nueva iteración después de aplicar optimizaciones sobre aplicación, servicios, base de datos e infraestructura. La iteración debe iniciar con un smoke test pequeño, continuar con una prueba de carga controlada con incremento gradual y, si los resultados son estables, avanzar a una prueba de capacidad progresiva para identificar nuevamente el punto de inflexión.

---

## 6. Evidencias esperadas

Las evidencias visuales de la ejecución K6 se encuentran en:

```text
evidencias/ejecucion_k6/ejecucion_k6_10_vus_configuracion.png
evidencias/ejecucion_k6/ejecucion_k6_10_vus_resultados.png
```

La captura de configuración muestra los escenarios configurados. La captura de resultados muestra los thresholds, métricas HTTP, iteraciones y VUs.

---

## 7. Estructura de carpetas de la entrega

```text
documentos_originales/
respuestas/
k6/
k6/resultados/
evidencias/
evidencias/configuracion_escenarios/
evidencias/ejecucion_k6/
```

Archivos principales:

- `ENTREGA_PERFORMANCE_GREEN_SQA_JONATHAN_BETANCOURT.md`
- `README.md`
- `respuestas/respuestas_parte_1.md`
- `respuestas/plan_pruebas_no_funcionales_resumen.md`
- `respuestas/analisis_informe_pnf.md`
- `k6/escenarios_k6.js`
- `k6/resultados/resumen_ejecucion_k6.md`

---

## 8. Instrucciones para ejecutar K6

Desde la carpeta raíz del proyecto:

```powershell
k6 run .\k6\escenarios_k6.js
```

La ejecución debe mantenerse pequeña, controlada y segura. No se deben ejecutar pruebas agresivas ni atacar sitios reales.
