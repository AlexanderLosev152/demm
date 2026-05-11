import { MainHeader } from '../../components/MainHeader/MainHeader';
import { Nav } from '../../components/Nav/Nav';
import { TopHeader } from '../../components/TopHeader/TopHeader';
import styles from './style.module.scss';

export const Header = () => {
	return (
		<header className={styles.header}>
			<TopHeader />
			<MainHeader />
			<Nav />
		</header>
	);
};
