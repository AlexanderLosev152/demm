import { Route, Routes } from 'react-router-dom';

import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Product } from './pages/Product';
import { NotPages } from './pages/404';
import { Header } from './layout/Header/Header';
import { Footer } from './layout/Footer/Footer';
import { User } from './pages/User';
import { Hero } from './layout/Hero/Hero';

import { heroItems } from '../src/data/heroItems';

import './App.scss';

export const App = () => {
	return (
		<div>
			<Header />
			<Hero data={heroItems} />
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/catalog' element={<Catalog />} />
				<Route path='/product' element={<Product />} />
				<Route path='*' element={<NotPages />} />
				<Route path='/user' element={<User />} />
			</Routes>
			<Footer />
		</div>
	);
};
