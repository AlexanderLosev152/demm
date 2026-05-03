import { Link } from 'react-router-dom';
import classNames from 'classnames';

import LOGO from '/images/logo.png';

import styles from './style.module.scss';
import { Search } from '../icon/Search';
import { UserBtn } from '../UserBtn/UserBtn';
import { Basket } from '../Basket/Basket';

export const MainHeader = () => {
	return (
		<div className={classNames(styles.mainHeader, 'container')}>
			<div className={styles.logo}>
				<Link to='/'>
					<img src={LOGO} alt='logo' />
				</Link>
			</div>

			<div>
				<form className={styles.searchForm}>
					<input type='text' placeholder='Поиск по сайту...' />
					<button>
						<Search />
					</button>
				</form>
			</div>

			<div className={styles.phone}>
				<a href='tel:+79999999999'>+7 999 999-99-99</a>
				<span>Звоните с 8:10 до 18:10</span>
			</div>

			<button className={styles.btnModal}>Заказать звонок</button>

			<div className={styles.userBtn}>
				<UserBtn />
			</div>

			<div className={styles.mainHeaderBasket}>
				<Basket />
			</div>
		</div>
	);
};
