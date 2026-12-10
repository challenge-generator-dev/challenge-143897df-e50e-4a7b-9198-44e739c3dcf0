# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición de Catálogo de Productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera con núcleo de aplicación, puertos y adaptadores HTTP/persistencia; composición de dependencias en src/app.ts |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- supertest 7.3.2
- tsx 4.23.15
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de Endpoints**: Router de Express con los endpoints del catálogo y pruebas de aceptación que ejercitan su contrato, en lugar de un documento de endpoints.
- **Fase 2 — Implementación de Validaciones**: Código que implementa las validaciones y maneja los errores.
- **Fase 3 — Manejo Centralizado de Errores**: Código que implementa el manejo centralizado de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/http/product.router.ts` — La pieza p1 (diseño de contrato REST y enrutamiento Express, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/in-memory-product.repository.ts` — La pieza p2 (adaptador de persistencia detrás de un puerto, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/validation/product.validator.ts` — La pieza p3 (validación y sanitización de entrada en el núcleo, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/product-validation.middleware.ts` — La pieza p4 (adaptación de validación al pipeline HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/http-error.mapper.ts` — La pieza p5 (mapeo de errores de dominio a respuestas HTTP, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/error-handler.middleware.ts` — La pieza p6 (middleware centralizado de errores Express, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/async-handler.ts` — absorbida: fuga de la pieza p4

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| validacion de entrada | `src/application/validation/product.validator.ts:ProductValidator` | Verificada |
| manejo centralizado de errores | sin ubicar | Verificada |
| Expone endpoints REST con validacion de entrada y manejo centralizado de errores | `src/infrastructure/http/product.router.ts:createProductRouter` | Verificada |

## Lo que falta y tenes que completar

### 1. Referencias colgando (2)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/acceptance/f1.test.ts` — `Response.setHeader`
      Se invoca `setHeader` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/acceptance/f1.test.ts` — `Response.status`
      Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (28)

- `package.json`
- `tsconfig.json`
- `src/domain/errors/validation-error.ts`
- `src/domain/errors/product-input-exceptions.ts`
- `src/domain/product.ts`
- `src/application/dto/product-input.dto.ts`
- `src/application/ports/product-repository.port.ts`
- `src/application/ports/product-service.port.ts`
- `src/infrastructure/http/product.router.ts`
- `src/infrastructure/persistence/in-memory-product.repository.ts`
- `src/application/validation/product.validator.ts`
- `src/infrastructure/http/product-validation.middleware.ts`
- `src/infrastructure/http/http-error.mapper.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/application/ports/input-validator.port.ts`
- `src/infrastructure/validation/input-validator.adapter.ts`
- `src/application/ports/error-mapper.port.ts`
- `src/infrastructure/http/error-mapper.adapter.ts`
- `src/application/services/catalog-product.service.ts`
- `src/infrastructure/http/error-handler.middleware.ts`
- `src/infrastructure/http/not-found.handler.ts`
- `src/infrastructure/http/async-handler.ts`
- `src/infrastructure/http/product-maintenance.router.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain` (presente)
- `src/domain/errors` (presente)
- `src/application` (presente)
- `src/application/dto` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/application/validation` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/persistence` (presente)
- `src/docs` (ausente)
- `src/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal ligera con núcleo de aplicación, puertos y adaptadores HTTP/persistencia; composición de dependencias en src/app.ts**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
