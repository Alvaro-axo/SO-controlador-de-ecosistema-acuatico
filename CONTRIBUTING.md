
# Guía de inicio rápido: Git y GitHub para el equipo

¡Bienvenidos! Esta guía está pensada para quienes **nunca han usado Git o GitHub** (o los dos). Sigue los pasos en orden y, si algo falla, avisa en el GRUPO del equipo.

---

## 1. ¿Qué es cada cosa?
* **Git:** Un programa que se instala en tu computadora para guardar el historial de cambios de tu código y permitir trabajar en paralelo con una copia de seguridad del trabajo.
* **GitHub:** Una plataforma en la web donde se aloja el proyecto centralizado y donde revisamos y unimos los cambios de todos mediante **Pull Requests**.
* **Repositorio (`repo`):** La carpeta del proyecto con todo su historial de versiones.
* **Rama (`branch`):** Una copia paralela del código para trabajar en una tarea sin romper la versión principal (`main`).
* **Commit:** Una "foto" o punto de guardado de tus cambios con un mensaje descriptivo.
* **Pull Request (`PR`):** La solicitud para que el equipo revise tus cambios y los fusione a la rama principal.

---

## 2. Preparación inicial (se hace una sola vez)

### Paso 2.1: Crear cuenta en GitHub
1. Entra a [github.com](https://github.com) y crea una cuenta.
2. Confirma tu correo electrónico y comparte tu **nombre de usuario de GitHub**  por el grupo.

### Paso 2.2: Instalar Git
* **Windows:** Descarga e instala [Git for Windows](https://git-scm.com/downloads) (puedes dejar las opciones por defecto).
* **Linux (Ubuntu/Debian/Mint/Pop OS y derivadas):** Ejecuta en terminal:

```bash
  sudo apt update && sudo apt install git
```
+ **Linux (Fedora):** Ejecuta en terminal:

```bash
  sudo dnf install git
```

+ **Linux (Arch):** Ejecuta en terminal:

```bash
  sudo pacman -Syu git
```

### Paso 2.3: Configurar tu identidad en Git

Abre tu terminal (en Windows puedes usar **Git Bash** o la terminal de VS Code) y escribe tu nombre y el correo de tu cuenta de GitHub (también lo puedes hacer desde la terminal de tu Linux):

  

Bash

```shell
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

Verifica que quedó bien guardado:

  

Bash

```shell
git config --list
```

## 3. Descargar el proyecto a tu computadora (`clone`)

1. Ve a la página del repositorio en GitHub.
    
2. Haz clic en el botón verde **`<> Code`** y copia la URL (por ejemplo: `https://github.com/ORGANIZACION/NOMBRE-DEL-REPO.git`).
    
3. En tu terminal, ve a la carpeta donde guardas tus proyectos (por ejemplo, `Documentos` o `Proyectos`):
    
    Bash
    
    ```shell
    cd ~/Documentos
    ```
    
4. Clona el repositorio:
    
    Bash
    
    ```shell
    git clone URL_DEL_REPOSITORIO
    ```
    
5. Entra a la carpeta del proyecto recién descargada:
    
    Bash
    
    ```shell
    cd NOMBRE-DEL-REPOSITORIO
    ```
    

## 4. Flujo diario para subir tus aportaciones

Cada vez que vayas a trabajar en algo nuevo, sigue este ciclo:

  

### Paso 1: Asegúrate de tener la versión más reciente de `main`

Bash

```shell
git checkout main
git pull origin main
```

### Paso 2: Crea tu propia rama de trabajo

No trabajes directamente sobre `main`. Crea una rama con un nombre claro (por ejemplo, `feat/navbar` o `docs/instrucciones`):

  

Bash

```shell
git branch nombre-de-tu-rama
```
Luego

```shell
git switch nombre-de-tu-rama
```
### Paso 3: Haz tus cambios y guarda (`add` + `commit`)

Edita los archivos que necesites. Cuando tengas un avance listo:

1. Revisa qué archivos modificaste:
    
    Bash
    
    ```shell
    git status
    ```
    
2. Prepara los archivos para guardar:
    
    Bash
    
    ```shell
    git add .
    ```
    
    _(Tip: si solo quieres agregar un archivo específico, usa `git add ruta/del/archivo.ext` de preferencia usa esta opción para subir solo lo necesario).
    
3. Crea el _commit_ con un mensaje corto y claro de qué hiciste:
    
    Bash
    
    ```shell
    git commit -m "Agrega formulario de contacto"
    ```
    

### Paso 4: Sube tu rama a GitHub (`push`)

Bash

```shell
git push -u origin nombre-de-tu-rama
```

## 5. Pedir revisión e integrar tus cambios (Pull Request)

1. Entra al repositorio en GitHub desde tu navegador.
    
2. Verás un aviso amarillo o un botón que dice **`Compare & pull request`** junto a tu rama recién subida. Haz clic ahí.
    
3. Escribe un título claro y resume brevemente qué cambiaste y cómo probarlo.
    
4. Haz clic en **`Create pull request`**.
    
5. Espera la revisión de un compañero. Una vez aprobado y fusionado (`merged`), regresa a tu terminal y actualiza tu `main` local:
    
    Bash
    
    ```shell
    git checkout main
    git pull origin main
    ```
    

## 6. Errores comunes y soluciones rápidas

- **Olvidé crear una rama y empecé a editar en `main`:** Crea la rama ahora mismo para mover tu trabajo ahí:
    
    Bash
    (Esto crea la rama y te nueve a ella de manera automática, es otra opción a las dos lineas que coloque antes)
    ```shell
    git checkout -b mi-nueva-rama
    ```
    

- **No sé en qué rama estoy o qué archivos cambié:**
    
    Bash
    
    ```shell
    git status
    ```

También puedes usar:

```shell
    git log
```
    
Esto te permite ver el historial de commits. 

- **Quiero empezar de cero con mi rama porque algo salió mal:**
    
    Bash
    
```shell
    git checkout main
    git branch -D nombre-de-tu-rama
```

## Si necesitan mas información pueden consultar

El manual de git con el comando **man git** o un poco menos información con **git --help**

## Si quieren conocer mas del tema pueden consultar estos vídeos 

[Video para aprender Git y GitHub](https://youtu.be/3GymExBkKjE)
[Video para aprender git](https://youtu.be/9ZJ-K-zk_Go)

