import { Route, RootRoute } from '@tanstack/react-router';
import { Root } from './components/Root';
import { Home } from './pages/Home';
import { CarDetails } from './pages/CarDetails';

const rootRoute = new RootRoute({
  component: Root,
});

const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const carDetailsRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/car/$carId',
  component: CarDetails,
});

export const routeTree = rootRoute.addChildren([indexRoute, carDetailsRoute]);