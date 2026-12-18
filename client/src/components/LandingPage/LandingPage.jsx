// import react from 'react'; 
import { Link } from 'react-router-dom';
import style from './LandingPage.module.css'


export default function LandingPage(){
    return (
        <main className={style.background}>
            <div className={style.container}>
                <span className={style.eyebrow}>RECETAS PARA DISFRUTAR</span>
                <h1 className={style.welcome}>
                    Comer rico,
                    <span> vivir mejor.</span>
                </h1>
                <p className={style.description}>
                    Encontrá inspiración para tu próxima comida y descubrí sabores nuevos.
                </p>
                <Link to='/home' className={style.btn}>
                    Explorar recetas <span aria-hidden="true">→</span>
                </Link>
                <div className={style.signature}>we<span aria-hidden="true">♥</span>food</div>
            </div>
        </main>
    )
}