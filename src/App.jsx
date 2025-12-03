import Header from "./components/master/Header";
import Footer from "./components/master/Footer";
import { createBrowserRouter, NavLink, RouterProvider, Outlet, BrowserRouter } from "react-router";

const App = () => {
	return (
		<div>
			<Header/>
			<Footer/>
		</div>
	);
};

export default App;
