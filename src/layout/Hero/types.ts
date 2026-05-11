export interface HeroItem {
	id: number;
	bg: string;
	title: string;
	description: string;
}

export interface HeroProps {
	data: HeroItem[];
}
