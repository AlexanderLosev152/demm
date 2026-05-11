import { NavLink } from 'react-router-dom';

import { NavItems } from '../../data/navItems';

import classNames from 'classnames';

import styles from './style.module.scss';

export const Nav = () => {
	return (
		<nav className={styles.menu}>
			<ul className={classNames(styles.items, 'container')}>
				{NavItems.map(({ id, path, title }) => (
					<li className={styles.item} key={id}>
						<NavLink to={path}>{title}</NavLink>
					</li>
				))}
			</ul>
		</nav>
	);
};
