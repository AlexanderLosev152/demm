import classNames from 'classnames';

import { NavLink } from 'react-router-dom';
import { navItems } from '../../data/topHeaderItems';

import styles from './style.module.scss';
import { UserBtn } from '../UserBtn/UserBtn';

export const TopHeader = () => {
	return (
		<div className={styles.topHeader}>
			<div className={classNames(styles.topWrapper, 'container')}>
				<ul>
					{navItems.map(({ id, path, title }) => (
						<li key={id}>
							<NavLink to={path}>{title}</NavLink>
						</li>
					))}
				</ul>
				<UserBtn />
			</div>
		</div>
	);
};
