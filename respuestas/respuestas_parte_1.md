# Respuestas Parte 1

## Examen de Performance GreenSQA

Este documento contiene las preguntas teóricas de la primera parte y espacios para registrar las respuestas.

## Pregunta 1

**¿Qué sucede cuando el Sistema de pruebas de desempeño no es equivalente al entorno de producción?**

Opciones:

- Las proyecciones son menos confiables y el riesgo incrementa debido a que los resultados no son representativos.
- Las pruebas tenderán a correr más rápido porque el sistema no está agobiado con toda la data de producción.
- Los resultados van a ser más fáciles de entender porque el sistema puede estar configurado para una prueba en particular.
- Los proyectos se vuelven más confiables debido al enfoque específico y esto resulta en la reducción del riesgo.

**Respuesta:**

Opción a: Las proyecciones son menos confiables y el riesgo incrementa debido a que los resultados no son representativos.

**Justificación:**

Los resultados son menos confiables porque el ambiente no representa correctamente producción. Por esta razón, las proyecciones pueden ser incorrectas y el riesgo aumenta.

## Pregunta 2

**Usted está probando una aplicación de ventas para un sistema de e-commerce, y está particularmente interesado en el tiempo de respuesta para cuando un usuario ingresa un texto para ser utilizado en la búsqueda de un producto en la base de datos. Usted ha notado que la primera vez que corre la prueba ella toma 5.00 segundos en responder, pero las consultas que le siguen con la misma data están respondiendo en 0.01 segundos. ¿Qué debe hacer durante la grabación de los scripts para prevenir este inconveniente?**

Opciones:

- No hay inconveniente, el Sistema solo está siendo cada vez más rápido.
- Debe iniciar sesión cada vez para asegurarse que la transacción se realiza de nuevo.
- Debe asegurarse que la cache se borre por que los resultados de la consulta probablemente están siendo almacenados en caché.
- Necesita utilizar un usuario diferente para cada prueba para evitar que la información del usuario está siendo reutilizada sin ser restaurada.

**Respuesta:**

Opción c: Debe asegurarse que la cache se borre por que los resultados de la consulta probablemente están siendo almacenados en caché.

**Justificación:**

Probablemente los resultados están siendo almacenados en caché. Por eso se debe controlar o limpiar la caché para evitar resultados no representativos durante la prueba.

## Pregunta 3

**Considere los siguientes ambientes técnicos:**

1. Virtualized
2. Dynamic/Cloud-based
3. Client/Server and Browser-based
4. Mobile
5. Embedded
6. Mainframe

**¿Cuál de estos es más probable que tenga un riesgo de rendimiento debido a pérdidas de memoria?**

Opciones:

- 1, 2, 3, 6
- 2, 3, 4, 5
- 1, 2, 4, 6
- 1, 3, 4, 5

**Respuesta:**

Opción b: 2, 3, 4, 5.

**Justificación:**

Los ambientes cloud o dinámicos, cliente-servidor/browser, mobile y embedded pueden presentar mayor riesgo por consumo progresivo de memoria, manejo de sesiones, recursos limitados o servicios de larga ejecución.

## Pregunta 4

**¿De los siguiente, cual es un principio importante en las pruebas de desempeño?**

Opciones:

- Las pruebas deben ser fáciles de crear y entender.
- El resultado debe ser reproducible cuando el Sistema bajo pruebas no tiene cambios.
- Las pruebas deben ser ejecutadas en el ambiente de producción para proveer resultados más precisos.
- Los resultados de la prueba deben coincidir con las expectativas, sobre desempeño del sistema, de los interesados.

**Respuesta:**

Opción b: El resultado debe ser reproducible cuando el Sistema bajo pruebas no tiene cambios.

**Justificación:**

Los resultados deben ser reproducibles cuando el sistema bajo prueba no cambia, porque la reproducibilidad permite comparar ejecuciones, analizar tendencias y validar mejoras.
