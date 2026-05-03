import { Link } from 'react-router-dom';
import { User } from '../icon/User';

import styles from './style.module.scss';

export const UserBtn = () => {
	return (
		<Link className={styles.user} to='/user'>
			<User />
			<span>Личный кабинет</span>
		</Link>
	);
};
