import { Link } from 'react-router-dom'; import { ArrowUpRight } from 'lucide-react'; import styles from './styles.module.css';
export default function CategoryCard({category}){return <Link to={`/category/${category.id}`} className={styles.card}><img src={category.image} alt={category.name}/><span className={styles.overlay}/><strong>{category.name}</strong><i><ArrowUpRight size={16}/></i></Link>}
