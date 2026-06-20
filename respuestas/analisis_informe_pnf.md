# Análisis Informe PNF

## Ecommerce TodoAquí

## 1. Resumen ejecutivo

De acuerdo con los resultados analizados para los escenarios de carga y capacidad, el portal Ecommerce TodoAquí no cumple los criterios de aceptación definidos. Se evidencian altos tiempos de respuesta, pérdida transaccional, porcentajes de error superiores a lo esperado y señales de saturación durante la ejecución.

El escenario de carga asociado a `TransaccionesTarjetaCredito` presentó un porcentaje de error del 45.43% y un tiempo promedio de respuesta de 32.984 segundos frente a un objetivo esperado de 5 segundos. El escenario de capacidad asociado a `ProductosPersonalizados` también falló, con un porcentaje de error del 5.39%, un tiempo promedio de 29.28 segundos frente a un objetivo de 9 segundos y un tiempo máximo extremadamente alto de 2500.163 segundos.

La conclusión principal es que el portal no se encuentra en condiciones óptimas para soportar la demanda evaluada. Se recomienda optimizar aplicación, servicios, base de datos e infraestructura antes de ejecutar una nueva prueba de carga o capacidad.

## 2. Análisis del escenario de carga

**Escenario:** Prueba de Carga - `TransaccionesTarjetaCredito`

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

El escenario presenta una degradación significativa frente al comportamiento esperado. Aunque se esperaban 23400 transacciones, solo se lanzaron 5122 y se completaron 2795, lo que indica una limitación importante en la capacidad de procesamiento del flujo evaluado.

El porcentaje de error de 45.43% es crítico y supera ampliamente un umbral aceptable para una operación transaccional. Además, el tiempo promedio obtenido fue más de seis veces superior al tiempo esperado, lo que afecta directamente la experiencia del usuario y la confiabilidad del proceso de pago con tarjeta de crédito.

## 3. Análisis del escenario de capacidad

**Escenario:** Prueba de Capacidad - `ProductosPersonalizados`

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

El escenario de capacidad muestra que el sistema logra procesar un mayor número de transacciones que el escenario de carga, pero aun así no cumple los criterios esperados. El porcentaje de error de 5.39% supera el valor recomendado de error menor al 1%.

El tiempo promedio de 29.28 segundos se encuentra muy por encima del objetivo de 9 segundos. Adicionalmente, el tiempo máximo de 2500.163 segundos evidencia eventos severos de degradación o bloqueo. La desconexión entre la herramienta de carga y el sistema por saturación confirma que la plataforma alcanzó un límite operativo durante la prueba.

## 4. Análisis de transaccionalidad

En ambos escenarios se observa pérdida transaccional relevante entre las transacciones esperadas, lanzadas y completadas.

En `TransaccionesTarjetaCredito`, de 23400 transacciones esperadas solo se lanzaron 5122 y se completaron 2795. Esto representa una brecha crítica entre la demanda objetivo y la capacidad real observada. Además, 2327 transacciones fallidas indican una afectación directa sobre un flujo sensible para el negocio.

En `ProductosPersonalizados`, de 58500 transacciones esperadas se lanzaron 20375 y se completaron 19276. Aunque el volumen completado es mayor, todavía existe una diferencia importante frente al volumen esperado. Las 1099 transacciones fallidas y la saturación reportada muestran que el sistema no mantiene estabilidad bajo la carga evaluada.

## 5. Análisis de tiempos de respuesta

Los tiempos de respuesta superan ampliamente los objetivos definidos.

Para `TransaccionesTarjetaCredito`, el tiempo esperado era de 5 segundos, pero el promedio obtenido fue de 32.984 segundos y el máximo alcanzó 202.681 segundos. Esto implica una experiencia de usuario deficiente y un alto riesgo de abandono, especialmente en una operación crítica como el pago.

Para `ProductosPersonalizados`, el tiempo esperado era de 9 segundos, pero el promedio obtenido fue de 29.28 segundos y el máximo llegó a 2500.163 segundos. Este valor máximo sugiere bloqueos, colas extensas, timeouts o saturación severa en alguno de los componentes de la solución.

## 6. Análisis de errores

El porcentaje de error se encuentra por encima del criterio recomendado en ambos escenarios.

En el escenario de carga, el 45.43% de error es crítico. Este comportamiento indica que el sistema no solo se degrada en tiempo de respuesta, sino que también deja de completar una proporción significativa de las transacciones.

En el escenario de capacidad, el 5.39% de error también es superior al umbral recomendado. Aunque es menor que en el escenario de carga, sigue representando un riesgo para la continuidad del servicio y para la experiencia de los usuarios durante eventos de alta demanda.

## 7. Análisis de desempeño de infraestructura

### CPU

Se deben revisar los niveles de utilización de CPU durante los picos de carga, especialmente en servidores de aplicación, servicios transaccionales y componentes de base de datos. Si la CPU presenta uso alto y sostenido, puede estar limitando la capacidad de procesamiento y aumentando los tiempos de respuesta.

### Memoria

Es necesario validar consumo de memoria, crecimiento progresivo, uso de heap, recolección de basura y posibles fugas de memoria. La degradación de tiempos y la saturación reportada pueden estar asociadas a presión de memoria o a manejo ineficiente de recursos.

### Red

Se recomienda analizar latencia, errores de conexión, timeouts, ancho de banda y comunicación entre componentes. La desconexión entre la herramienta de carga y el sistema puede estar relacionada con saturación de red, límites de conexión o indisponibilidad temporal de servicios.

### Disco

Debe revisarse el uso de disco, tiempos de lectura y escritura, colas de I/O y comportamiento de logs o persistencia. Una alta latencia de disco puede afectar consultas, transacciones y procesos que dependan de almacenamiento.

## 8. Conclusiones generales

- El portal no cumple los criterios de aceptación definidos.
- Los tiempos de respuesta promedio y máximos están por encima de los objetivos esperados.
- Existe pérdida transaccional relevante en ambos escenarios.
- El porcentaje de error supera el umbral recomendado, especialmente en `TransaccionesTarjetaCredito`.
- La desconexión por saturación en el escenario de capacidad evidencia un límite operativo del sistema.
- Se requiere optimización antes de considerar una ejecución de mayor escala o un lanzamiento con alta concurrencia.

## 9. Recomendaciones técnicas

- Analizar logs de aplicación, servicios y base de datos durante los periodos de mayor degradación.
- Identificar cuellos de botella en consultas, transacciones, integraciones y servicios externos.
- Optimizar consultas de base de datos, índices, planes de ejecución y tiempos de bloqueo.
- Revisar configuración de pools de conexión, timeouts, colas y límites de concurrencia.
- Evaluar escalamiento horizontal o vertical de componentes críticos.
- Implementar o ajustar mecanismos de caché donde aplique, sin afectar la consistencia transaccional.
- Fortalecer monitoreo de CPU, memoria, red, disco, errores y tiempos por componente.
- Repetir pruebas después de cada ajuste para validar mejoras con evidencia.

## 10. Recomendaciones para el proyecto

- No avanzar a una prueba de mayor carga sin corregir primero los hallazgos críticos.
- Priorizar el flujo de pago con tarjeta de crédito por su alto impacto en negocio y porcentaje de error.
- Definir criterios de aceptación por transacción crítica antes de nuevas ejecuciones.
- Asegurar un ambiente de pruebas representativo frente a producción.
- Coordinar ventanas de prueba con monitoreo activo de infraestructura, aplicación y base de datos.
- Documentar hallazgos, acciones correctivas y resultados comparativos por iteración.

## 11. Sugerencia de nueva iteración

Se recomienda realizar una nueva iteración después de aplicar optimizaciones sobre aplicación, servicios, base de datos e infraestructura.

La nueva iteración debería iniciar con un smoke test pequeño para validar estabilidad básica. Posteriormente, se debe ejecutar una prueba de carga controlada con incremento gradual, monitoreo completo y criterios de parada definidos. Si los resultados son estables, se puede avanzar a una prueba de capacidad progresiva para identificar nuevamente el punto de inflexión bajo condiciones optimizadas.
