import { Route, Routes } from 'react-router-dom';
import './App.scss';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Product } from './pages/Product';
import { NotPages } from './pages/404';
import { Header } from './layout/Header/Header';
import { Footer } from './layout/Footer/Footer';
import { User } from './pages/User';

export const App = () => {
	return (
		<div>
			<Header />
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
