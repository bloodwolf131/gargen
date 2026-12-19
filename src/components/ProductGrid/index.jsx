import ProductCard from '../ProductCard'; import styles from './styles.module.css';
export default function ProductGrid({products}){if(!products?.length)return <div className="empty"><p>По вашему запросу ничего не найдено.</p></div>;return <div className={styles.grid}>{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>}
