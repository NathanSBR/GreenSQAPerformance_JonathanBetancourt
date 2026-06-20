# Plan de Pruebas No Funcionales Resumido

## Ecommerce TodoAquí

## 1. Objetivo

Validar el comportamiento, estabilidad y capacidad del portal Ecommerce TodoAquí ante el lanzamiento con pautas masivas, considerando el acceso concurrente esperado, el crecimiento de usuarios y la necesidad de identificar el punto de inflexión del sistema.

## 2. Alcance

El alcance incluye la evaluación de los flujos críticos del portal bajo condiciones controladas de carga, concurrencia, capacidad y estrés. Las pruebas deben permitir conocer el desempeño de la aplicación y el comportamiento de la infraestructura durante la ejecución.

Se recomienda incluir como mínimo:

- Acceso al portal.
- Inicio de sesión o ingreso de usuarios, si aplica.
- Búsqueda o navegación de productos.
- Consulta de detalle de producto.
- Flujo de compra o transacciones críticas definidas por el negocio.

## 3. Tipos de pruebas recomendadas

### Carga

Validar que el sistema soporte la carga esperada, especialmente el objetivo mínimo de 1000 usuarios concurrentes.

### Estrés

Incrementar la carga de forma controlada por encima del comportamiento esperado para observar degradación, errores y límites operativos.

### Capacidad

Ejecutar incrementos progresivos de usuarios para identificar el punto de inflexión, es decir, el momento en el que el sistema empieza a degradarse de forma significativa.

### Concurrencia

Verificar que múltiples usuarios puedan ejecutar operaciones críticas simultáneamente sin bloqueos, errores funcionales o degradación excesiva.

## 4. Qué se debe medir

Durante las pruebas se deben recolectar métricas de aplicación, negocio e infraestructura:

- Tiempo de respuesta.
- Throughput.
- Porcentaje de error.
- Transacciones esperadas, lanzadas y completadas.
- CPU.
- Memoria.
- Red.
- Disco.

## 5. Escenarios propuestos

### Smoke test pequeño

Ejecutar una prueba corta y de baja concurrencia para validar que scripts, datos, ambiente, monitoreo y conectividad funcionen correctamente antes de ejecutar pruebas mayores.

### Carga esperada con 1000 usuarios concurrentes

Simular el volumen mínimo requerido por el cliente para validar que el portal soporte el acceso concurrente esperado durante el lanzamiento.

### Capacidad progresiva para encontrar punto de inflexión

Incrementar gradualmente la cantidad de usuarios hasta observar degradación relevante en tiempos de respuesta, errores o consumo de infraestructura.

### Estrés controlado

Ejecutar una carga superior a la esperada, de forma gradual y monitoreada, para conocer el comportamiento del sistema ante condiciones exigentes sin comprometer la estabilidad del ambiente.

## 6. Criterios de aceptación sugeridos

- Tiempo de respuesta p95 menor o igual a 5 segundos para operaciones críticas.
- Error rate menor al 1%.
- Sistema estable durante la duración de la prueba.
- Sin saturación crítica sostenida de CPU, memoria, red o disco.

## 7. Precondiciones

- Ambiente de pruebas disponible y lo más equivalente posible a producción.
- Flujos críticos definidos y aprobados por el cliente.
- Datos de prueba preparados y representativos.
- Herramienta de pruebas configurada.
- Monitoreo de infraestructura y aplicación habilitado.
- Ventana de ejecución aprobada.
- Criterios de aceptación acordados con los interesados.

## 8. Riesgos

- Ambiente de pruebas diferente a producción, lo que puede afectar la confiabilidad de los resultados.
- Datos de prueba insuficientes o poco representativos.
- Falta de monitoreo de infraestructura durante la ejecución.
- Dependencia de servicios externos que puedan afectar los tiempos de respuesta.
- Carga mal dimensionada o ejecución sin control que pueda afectar la estabilidad del ambiente.
- Resultados no concluyentes si no se definen adecuadamente los flujos críticos.

## 9. Responsabilidades

- Equipo de pruebas: diseñar escenarios, preparar scripts, ejecutar pruebas y analizar resultados.
- Equipo de infraestructura: monitorear CPU, memoria, red, disco y disponibilidad de los componentes.
- Equipo de desarrollo: apoyar el análisis de errores, cuellos de botella y ajustes de la aplicación.
- Cliente o negocio: definir flujos críticos, volúmenes esperados y criterios de aceptación.
- Líder del proyecto: coordinar ventanas de ejecución, comunicación de resultados y seguimiento de acciones.

## 10. Recomendaciones iniciales

- Ejecutar primero un smoke test pequeño antes de pruebas de mayor carga.
- Validar que el ambiente de pruebas sea representativo frente a producción.
- Asegurar monitoreo completo antes, durante y después de cada prueba.
- Ejecutar las pruebas de forma gradual para evitar impactos innecesarios.
- Analizar tiempos de respuesta junto con métricas de infraestructura para identificar cuellos de botella.
- Documentar resultados, evidencias, conclusiones y recomendaciones después de cada ejecución.
