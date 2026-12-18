<p align="right">
  <img height="200" src="./cooking.png" />
</p>

<p>
  Welcome to we♥food <br/>
  WEB: <a href="https://pi-food-sebastianacunam.vercel.app/" target="_blank"> CLICKEA ACÁ!!! </a>
</p>  

<p>💻 Se trata de una SPA (Single Page Aplication) en la cual se pueden visualizar una gran cantidad de recetas con 
sus tipos de dietas!.<p/>

<p>
🚀 Algunas de las cosas que podemos realizar: <br/>
➜Filtros por tipo de dietas y puntaje de saludable,<br/>
➜Ordenamientos por puntaje y alfabéticamente, tanto ascendente como descendente,<br/>
➜Formulario controlado para la creación de nuevas recetas,<br/>
➜Búsqueda por nombre de otras recetas,<br/>
➜Ruta del detalle de cada receta.<br/>
</p>

<p>
🚀 Tecnologías utilizadas: <br/><br/>

📌 Los datos son traidos de una API externa (https://spoonacular.com/food-api) <br/>
📌 Base de datos: #PostgreSQL y #Sequelize <br/>
📌 En el Back End se utilizo #nodejs y #Express<br/>
📌 En el Front End se utilizo #React y #Redux<br/>
</p>

## Publicación

La app se despliega como dos proyectos de Vercel:

1. **API:** importa el repo con `api` como *Root Directory*. Configura `DATABASE_URL` con la URL de PostgreSQL de Neon (preferentemente la URL pooled) y `API_KEY` con tu clave de Spoonacular. La API crea las tablas al recibir la primera petición.
2. **Frontend:** importa el repo con `client` como *Root Directory* y configura `REACT_APP_API` con la URL pública del proyecto de la API, sin `/` al final. Esta variable se incorpora durante el build, así que hay que redeployar el frontend después de cambiarla.

No agregues estas claves al código ni al repo: configúralas en las variables de entorno de cada proyecto. El plan gratuito de cada proveedor puede tener cuotas o límites cambiantes; Neon suspende el cómputo inactivo y lo reactiva con tráfico, mientras Spoonacular puede limitar las consultas según el plan de la API key.
