import { Link } from 'react-router-dom'; import styles from './styles.module.css';
export default function NotFoundPage(){return <div className="container"><div className={styles.wrap}><strong>404</strong><h1>Страница не найдена</h1><p>Кажется, такой страницы нет. Вернитесь на главную и продолжайте покупки.</p><Link to="/" className="btn">На главную</Link></div></div>}
