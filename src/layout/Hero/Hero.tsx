import styles from './style.module.scss';

import type { HeroProps } from './types';

export const Hero = ({ data }: HeroProps) => {
	return (
		<section className={styles.hero}>
			{data.map(({ id, bg, title, description }) => (
				<div
					className={styles.wrapper}
					style={{ backgroundImage: `url(${bg})` }}
					key={id}
				>
					<h2>{title}</h2>
					<p>{description}</p>
				</div>
			))}
		</section>
	);
};
