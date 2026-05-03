import styles from './style.module.scss';

import { Link } from 'react-router-dom';
import { BasketIcon } from '../icon/BasketIcon';

export const Basket = () => {
	return (
		<Link className={styles.basket} to='/basket'>
			<div className={styles.wrapper}>
				<BasketIcon />
				<span className={styles.number}>0</span>
			</div>

			<span className={styles.title}>Корзина</span>
		</Link>
	);
};
