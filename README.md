# 🧠 Proyecto Microservicios con Node.js (NestJS)

## 🎯 Objetivo del Proyecto

Implementar una arquitectura de microservicios basada en el documento técnico:

* 2 microservicios:

  * **Clientes / Personas**
  * **Cuentas / Movimientos**
* Comunicación **asíncrona**
* API REST
* Buenas prácticas (Clean Architecture)
* Tests (unitarios + integración)
* Docker

---

# 🏗️ Stack Tecnológico

## Backend

* **Node.js**
* **NestJS** (framework principal)

## Base de Datos

* **PostgreSQL** (a implementar)
* **Prisma ORM** (a implementar)

## Comunicación Asíncrona

* **RabbitMQ** (pendiente)

## Testing

* **Jest**
* **Supertest**

## Infraestructura

* **Docker**
* **Docker Compose**

---

# 🧱 Arquitectura

Se implementa **Clean Architecture**:

```
src/
 ├── domain/
 ├── application/
 ├── infrastructure/
 ├── interfaces/
 └── app.module.ts
```

---

## 🔵 domain/

* Entidades
* Interfaces (repositories)
* Reglas de negocio puras

## 🟢 application/

* Casos de uso

## 🟡 infrastructure/

* Implementaciones (DB, RabbitMQ, etc.)

## 🟠 interfaces/

* Controllers (API REST)

---

# 📦 Estado actual del desarrollo

## ✅ Paso 1 — Proyecto base

* NestJS instalado
* Proyecto creado
* App corriendo correctamente

---

## ✅ Paso 2 — Estructura limpia

* Carpetas:

  * domain
  * application
  * infrastructure
  * interfaces

---

## ✅ Paso 3 — Entidades

### Persona

```ts
export class Persona {
  constructor(
    public nombre: string,
    public genero: string,
    public edad: number,
    public identificacion: string,
    public direccion: string,
    public telefono: string,
  ) {}
}
```

### Cliente (hereda de Persona)

```ts
export class Cliente extends Persona {
  constructor(
    nombre: string,
    genero: string,
    edad: number,
    identificacion: string,
    direccion: string,
    telefono: string,
    public clienteId: string,
    public contrasena: string,
    public estado: boolean,
  ) {
    super(nombre, genero, edad, identificacion, direccion, telefono);
  }
}
```

---

## ✅ Paso 4 — Repository + Use Case

### Repository (interface)

```ts
export interface ClienteRepository {
  create(cliente: Cliente): Promise<Cliente>;
  findById(clienteId: string): Promise<Cliente | null>;
  findAll(): Promise<Cliente[]>;
}
```

---

### Use Case: CreateCliente

```ts
export class CreateClienteUseCase {
  constructor(private readonly clienteRepository: ClienteRepository) {}

  async execute(data: any): Promise<Cliente> {
    const cliente = new Cliente(
      data.nombre,
      data.genero,
      data.edad,
      data.identificacion,
      data.direccion,
      data.telefono,
      data.clienteId,
      data.contrasena,
      data.estado,
    );

    return this.clienteRepository.create(cliente);
  }
}
```

---

## ✅ Paso 5 — Repository en memoria + Controller

### Repository (Mock en memoria)

```ts
export class ClienteRepositoryImpl implements ClienteRepository {
  private clientes: Cliente[] = [];

  async create(cliente: Cliente): Promise<Cliente> {
    this.clientes.push(cliente);
    return cliente;
  }

  async findById(clienteId: string): Promise<Cliente | null> {
    return this.clientes.find(c => c.clienteId === clienteId) || null;
  }

  async findAll(): Promise<Cliente[]> {
    return this.clientes;
  }
}
```

---

### Controller

```ts
@Controller('clientes')
export class ClienteController {
  private createClienteUseCase: CreateClienteUseCase;
  private clienteRepository: ClienteRepositoryImpl;

  constructor() {
    this.clienteRepository = new ClienteRepositoryImpl();
    this.createClienteUseCase = new CreateClienteUseCase(this.clienteRepository);
  }

  @Post()
  async create(@Body() body: any) {
    return this.createClienteUseCase.execute(body);
  }

  @Get()
  async findAll() {
    return this.clienteRepository.findAll();
  }
}
```

---

# 🌐 Endpoints disponibles

## POST /clientes

Crear cliente

```json
{
  "nombre": "Juan",
  "genero": "M",
  "edad": 30,
  "identificacion": "123",
  "direccion": "Quito",
  "telefono": "099999",
  "clienteId": "cli-1",
  "contrasena": "1234",
  "estado": true
}
```

---

## GET /clientes

Listar clientes

---

# 🧠 Conceptos clave aprendidos

## ✅ Clean Architecture

* Separación de capas
* Independencia de frameworks

## ✅ Repository Pattern

* Abstracción de persistencia

## ✅ Use Cases

* Lógica de negocio aislada

## ✅ In-Memory Repository

* Simulación de base de datos
* Sin persistencia real

---

# ⚠️ Limitaciones actuales

* ❌ No hay base de datos real
* ❌ No hay validaciones
* ❌ No hay inyección de dependencias (manual)
* ❌ No hay comunicación asíncrona

---

# 🚀 Próximos pasos

## 🔜 Paso 6

* Prisma + PostgreSQL

## 🔜 Paso 7

* RabbitMQ (comunicación async)

## 🔜 Paso 8

* Tests (unit + integration)

## 🔜 Paso 9

* Docker + Docker Compose

---

# 💡 Nota importante

Actualmente el flujo es:

```
Controller → UseCase → Repository (memoria)
```

Luego será:

```
Controller → UseCase → Repository (Prisma) → PostgreSQL
```

---

# 🎯 Estado actual

✅ API funcional
✅ Arquitectura correcta
✅ Base sólida para escalar

---

# 🧑‍💻 Autor

Proyecto en progreso — migración desde Java/Spring a Node.js/NestJS
