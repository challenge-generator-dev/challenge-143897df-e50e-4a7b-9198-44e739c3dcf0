# Exposición de Catálogo de Productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y descripción. Los nombres de los productos deben ser únicos y los precios no pueden ser negativos. El sistema debe manejar errores de validación y proporcionar respuestas adecuadas.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22 con TypeScript 5.7

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de Endpoints

**Objetivo:** Definir los endpoints necesarios para exponer el catálogo de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Convierte la definición de endpoints en código: declara GET /products, GET /products/:id y POST /products en createProductRouter.
- La documentación queda como tabla de rutas comentada en el propio router; no se evalúa un documento aparte.
- Demuestra el contrato con pruebas de aceptación que montan el router con un doble del puerto ProductService.

**Entregable:** Router de Express con los endpoints del catálogo y pruebas de aceptación que ejercitan su contrato, en lugar de un documento de endpoints.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los métodos HTTP adecuados para cada operación.
- Piensa en la estructura de datos que necesitas para representar un producto.

</details>

### Fase 2: Implementación de Validaciones

**Objetivo:** Implementar las validaciones necesarias para los endpoints de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agregar validaciones para asegurar que los nombres de los productos sean únicos y que los precios no sean negativos.
- Manejar los errores de validación y proporcionar respuestas adecuadas al cliente.

**Entregable:** Código que implementa las validaciones y maneja los errores.

<details>
<summary>Pistas de conocimiento</summary>

- Usa middlewares para centralizar las validaciones.
- Considera cómo comunicar los errores al cliente de manera clara y concisa.

</details>

### Fase 3: Manejo Centralizado de Errores

**Objetivo:** Implementar un manejo centralizado de errores para los endpoints de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crear un middleware que capture y maneje los errores de manera centralizada.
- Asegurar que todas las respuestas de error sigan un formato consistente.

**Entregable:** Código que implementa el manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Usa middlewares para capturar y manejar los errores.
- Define un formato consistente para las respuestas de error.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cuál es su propósito en este sistema?
- **paraQueSirve**: ¿Para qué sirven las validaciones en los endpoints de productos?
- **comoSeUsa**: ¿Cómo se implementan las validaciones en los endpoints de productos?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al validar los productos y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica el manejo centralizado de errores en los endpoints de productos?

## Criterios de Evaluacion

- Definición correcta de los endpoints REST.
- Implementación de validaciones para nombres únicos y precios no negativos.
- Manejo adecuado de errores de validación.
- Implementación de un manejo centralizado de errores.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de Endpoints | diseño de contrato REST y enrutamiento Express | `src/infrastructure/http/product.router.ts:createProductRouter` | GET /products responde 200 con la lista de productos del catálogo.; GET /products/:id responde 200 con el producto y 404 cuando no existe.; POST /products responde 201 con el producto creado.; Los fallos del servicio se delegan al manejador de errores sin escribir la respuesta en el router. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | adaptador de persistencia detrás de un puerto | — | GET /products responde 200 con la lista de productos del catálogo.; GET /products/:id responde 200 con el producto y 404 cuando no existe.; POST /products responde 201 con el producto creado.; Los fallos del servicio se delegan al manejador de errores sin escribir la respuesta en el router. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de Validaciones | validación y sanitización de entrada en el núcleo | `src/application/validation/product.validator.ts:ProductValidator` | Una entrada válida produce un objeto sanitizado y la petición continúa sin error.; Un nombre ausente, un precio inválido o un id no numérico producen un ValidationError con el detalle del campo.; El middleware reenvía los errores con next(error) y nunca escribe la respuesta de error. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Validaciones | adaptación de validación al pipeline HTTP | `src/infrastructure/http/product-validation.middleware.ts:productValidationMiddleware` | Una entrada válida produce un objeto sanitizado y la petición continúa sin error.; Un nombre ausente, un precio inválido o un id no numérico producen un ValidationError con el detalle del campo.; El middleware reenvía los errores con next(error) y nunca escribe la respuesta de error. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Manejo Centralizado de Errores | mapeo de errores de dominio a respuestas HTTP | `src/infrastructure/http/http-error.mapper.ts:HttpErrorMapper` | Un ValidationError se responde como 400 con el detalle de campos.; Un cuerpo JSON malformado se responde como 400.; Un error desconocido se responde como 500 sin filtrar su mensaje interno ni el stack.; Si la respuesta ya comenzó, el middleware delega en el manejador por defecto de Express. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Manejo Centralizado de Errores | middleware centralizado de errores Express | — | Un ValidationError se responde como 400 con el detalle de campos.; Un cuerpo JSON malformado se responde como 400.; Un error desconocido se responde como 500 sin filtrar su mensaje interno ni el stack.; Si la respuesta ya comenzó, el middleware delega en el manejador por defecto de Express. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| validacion de entrada | `src/application/validation/product.validator.ts:ProductValidator` | Verificada |
| manejo centralizado de errores | sin ubicar | Verificada |
| Expone endpoints REST con validacion de entrada y manejo centralizado de errores | `src/infrastructure/http/product.router.ts:createProductRouter` | Verificada |

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
