# SIstema de Gestión de Inventario Básico

*Requerimentos:*
- CRUD de Productos (nombre, descripción, categoría, precio, stock actual).
- CRUD de Categorías.
- Registro de movimientos de stock (entrada/salida).
- Tabla de productos con filtros, paginación y búsqueda.
- Dashboard simple con métricas.

  - Productos con bajo stock.
  - Total de categorías.


***
*Requerimentos Técnicos:*


**FRONTED**
- Angular 15+.
- Angular Material.
- Uso obligatorio de:

  - Routing.
  - Servicios para comunicación HTTP.
  - Formularios Reactivos.
  - Tablas con paginación, ordenamiento y filtros.
  - Componenetes Organizados por módulos.
- Manejo básico de errores.
- Interfaz consistente con Angular Material. 

<br>

**BACKEND**

 - Spring Web
 - Spring Data JPA
 - Spring Validation 
 - MySQL
 - Swagger (OpenAPI)

<br>

**FUNCIONALIDADES**

- CRUD completo en los módulos principales
- Validaciones de backend y fronted
- Listados con: 

   - Filtrado
   - Ordenamiento
   - Paginación

- Ventanas de confirmación para acciones destructivas. 
- Documentación Swagger clara, organizada y completa. 

<br> 

***

<br> <br>

## Arquitectura del Sistema

Se crearon 3 carpetas principales, una para el backend, una para el fronted, conectadas para trabajar mutuamente. Y otra con la documentación del Proyecto. 

<br>


**ESTRUCTURA DEL BACKEND**

![Descripcion](./imagenes/est_backend.png)

<br>

### Función de los archivos del Backend

#### *InventaroApplication.java*
Es el archivo principal que inicia toda la aplicación del backend.

####  *config/SwaggerConfig.java*
Este archivo sirve para que la documentación automática de la API.Todos los endpoints que se pusieron se pueden probar en cualquier navegador.

#### *controllers*
Los controladores reciben las peticiones del frontend y deciden qué hacer.

- *CategoriaController.java:* Maneja las peticiones de categorias como listar, crear, editar o eliminar dichas categorias. <br>

- *ProductoController.java:* Maneja las peticiones de categorias como listar, crear, editar o eliminar dichos productos.<br>
- *StockController.java:* Maneja los movimientos de stock (compras y ventas)<br>

#### *entity/*
Son las clases que representan las tablas de la base de datos.

#### *repository/*
Se encargan de comunicarse con la base de datos MySQL.



#### *services/*
Contienen la lógica de negocio de la aplicación.

- *CategoriaServices.java:* Lógica para procesar categorías <br> 

- *ProductoServices.java:* Lógica para procesar productos
- *StockServices.java:* Lógica para procesar stock (actualiza automáticamente el stock del producto)




***
<br>

**ESTRUCTURA DEL FRONTED**

![Descripcion](./imagenes/est_fronted.png)

<br> 

### Función de los Archivos del Fronted

#### *index.html*
Es la página HTML base donde se carga toda la aplicación Angular.

#### *main.ts*
Es el archivo que arranca la aplicación Angular. 

#### *styles.css*
Son los estilos globales de diseño que se le aplican a toda la aplicación. 

#### *app/app.component.*
Es el componente principal que contiene:
- *app.component.html:* La barra de navegación superior
- *app.component.css:* Estilos de la barra de navegación
- *app.component.ts:* Lógica del componente principal

#### *app/app.config.ts*
Configuración global de la aplicación como las rutas, el HTTP y las animaciones

#### *app/app.routes.ts*
Define todas las rutas de navegación:
- /dashboard -----> Muestra el dashboard. 
- /categoria ------> Muestra las categorías
- /productos -----> Muestra los productos
- /stock ----------> Muestra los movimientos del stock

### Features o Funcionalidades

#### *features/categoria/*
Aquí esta todo lo relacionado con categorias para el fronted.

- *categoria-list.component.* 
  Muestra la tabla de categorías con paginación
  
- *categoria-form.component.ts*  
  Formulario para crear/editar categorías
  
- *categoria.service.ts*  
  Se comunica con el backend para obtener/guardar categorías

#### *features/producto/*
En estos archivos se encuentra todo lo relacionado a productos para el fronted. 

- *producto-list.component.***  
  Muestra la tabla de productos con filtros y paginación
  
- *producto-form.component.ts* 
  Formulario para crear o editar productos
  
- *producto.service.ts*
  Se comunica con el backend para obtener/guardar productos

#### *features/stock/*
Todo lo relacionado con movimientos de stock:

- *stock-list.component.*
  Muestra la tabla de movimientos con paginación
  
- *stock-form.component.ts* 
  Este es el formmulario para registrar compras o ventas de algún prodcuto
  
- *stock.service.ts*
  Se comunica con el backend para registrar movimientos

#### *features/dashboard/*
Pantalla principal: 

- *dashboard.component.*
  Muestra los apartados de Totales, productos, con bajo stock y un calendario.

#### *shared/models/*
Modelos de datos compartidos que definen la estructura de la información:

- *categoria.model.ts:*Estructura de una categoría. 
- *producto.model.ts:* Estructura de un producto
- *stock.model.ts:* Estructura de un movimiento

<br>

***
<br> 

## FUNCIONAMIENTO EN CONJUTO DEL BACKEND Y FRONTED
<br> 
<br>


***EJEMPLO : ¿Como se hace para ver la lista de productos?***

1. El usuario entra a la página `/producto`<br>

2. Angular carga `producto-list.component`
3. El componente llama a `producto.service.ts`
4. El servicio hace una petición HTTP GET a `http://localhost:8080/producto`
5. El backend recibe la petición en `ProductoController`
6. El controller llama a `ProductoServices`
7. El servicio usa `ProductoRepository` para consultar la base de datos
8. Los datos regresan por el mismo camino hasta el frontend
9. Angular muestra los productos en la tabla

<br>

***EJEMPLO 2 : ¿Cómo se crea un prodcuto Nuevo?***


1. El usuario hace clic en "Nuevo Producto"<br>

2. Se abre el formulario (`producto-form.component`)
3. El usuario llena los datos y presiona "Guardar"
4. El servicio hace una petición HTTP POST con los datos
5. El backend recibe los datos en `ProductoController`
6. Valida y guarda en la base de datos usando `ProductoServices`
7. Devuelve el producto creado
8. El frontend cierra el formulario y recarga la lista

<br>

***EJEMPLO 3: ¿Cómo se registra una venta?***


1. El usuario abre el formulario de stock<br>

2. Selecciona un producto, tipo "VENTA" y cantidad
3. El servicio envía los datos al backend
4. `StockServices` guarda el movimiento
5. **Automáticamente** actualiza el stock del producto (resta la cantidad)
6. Devuelve la confirmación
7. El frontend actualiza la lista de movimientos

<br>

***

<br>


**METÓDOS HTTPS USADOS**

- **GET** - Obtener datos (listar, buscar)
- **POST** - Crear nuevos registros
- **PUT** - Editar los registros que ya se tienen
- **DELETE** - Eliminar registros

<br><br><br>

***

## Características Principales Implementadas

### CRUD Completo
- Crear, Leer, Actualizar y Eliminar en todos los módulos

### Paginación
- Categorías: 5, 10, 25 o 50 elementos por página
- Productos: 5, 10, 25 o 50 elementos por página
- Stock: 5, 10, 25 o 50 elementos por página

### Filtros en Productos
- Búsqueda por texto (nombre, descripción, categoría)
- Filtro por categoría
- Filtro por rango de precio (mínimo y máximo)
- Filtro de productos con stock bajo

### Dashboard con Métricas
- Total de productos
- Total de categorías
- Productos con stock bajo (menos de 10 unidades)
- Calendario mensual
- Lista de productos que requieren atención

### Actualización Automática de Stock
- Al registrar una COMPRA se actualiza el stock del producto que cambiaste
- Al registrar una VENTA se resta del stock del producto que se vendio.

### Documentación Swagger
- Documentación automática de la API
- Pruebas de endpoints desde el navegador.

<br><br>

***

## Permisos en MySQL

Hice la creación de un usuario en específico para este proyecto llamado "Leonardo", el cual solo el tiene acceso a la base de datos del Inventario 

***


## Tecnologías Usadas

### Backend
- **Spring Boot 3.4.12** - Framework principal
- **Spring Data JPA** - Manejo de base de datos
- **MySQL** - Base de datos relacional
- **Swagger/OpenAPI** - Documentación de API
- **Maven** - Gestor de dependencias

### Frontend
- **Angular 20** - Framework de frontend
- **Angular Material** - Componentes de UI
- **RxJS** - Manejo de peticiones asíncronas
- **TypeScript** - Lenguaje de programación

<br> <br> 

*** 

## RESULTADOS
<br>

**DASHBOARD**

*URL: http://localhost:4200/dashboard*
<br>

![Menu principal, aquí es el resultado del Dashboard](./imagenes/menu.png)

<br>

**MENÚ DE CATEGORÍAS**

*URL: http://localhost:4200/categoria*
 <br>

![Menú de categorias](./imagenes/mn_categorias.png)

<br>

**MENÚ DE PRODUCTOS**

*URL: http://localhost:4200/producto*

![Menú de productos](./Imagenes/mn_productos.png)
<br>


**MENÚ DE STOCK**

*URL: http://localhost:4200/stock*

![Menú de stock](./Imagenes/mn_stock.png)

<br><br>

*TODAS LOS RESULTADOS DE LAS OPERACIONES CRUD SE VISUALIZAN EN MYSQL*

**Tabla Categorias en MySQL:**

![Mysql-Categorías](./Imagenes/sql_categorias.png)

<br>

**Tabla "productos" en MySQL:** 

![MySQL-Productos](./Imagenes/sql_productos.png)

<br>

**Tabla "stock" en MySQL:**

![MySQL-stock](./Imagenes/sql_stock.png)

























































