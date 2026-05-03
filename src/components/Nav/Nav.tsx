import { NavLink } from 'react-router-dom';

import { NavItems } from '../../data/navItems';

import styles from './style.module.scss';

export const Nav = () => {
	return (
		<nav className={styles.menu}>
			<ul>
				{NavItems.map(({ id, path, title }) => (
					<li key={id}>
						<NavLink to={path}>{title}</NavLink>
					</li>
				))}
			</ul>
		</nav>
	);
};
