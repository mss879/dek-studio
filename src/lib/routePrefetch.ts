type RouteImporter = () => Promise<unknown>;

const ROUTE_IMPORTERS: Record<string, RouteImporter> = {
  '/about': () => import('../pages/AboutUs'),
  '/gallery': () => import('../pages/Gallery'),
  '/projects': () => import('../pages/Projects'),
  '/services': () => import('../pages/Services'),
  '/careers': () => import('../pages/Careers'),
  '/contact': () => import('../pages/Contact'),
};

const normalizePath = (path: string): string => {
  const withoutHash = path.split('#')[0] ?? path;
  const withoutQuery = (withoutHash.split('?')[0] ?? withoutHash).trim();
  if (!withoutQuery.startsWith('/')) return `/${withoutQuery}`;
  return withoutQuery;
};

export const prefetchRoute = (to: string): void => {
  const path = normalizePath(to);
  const importer = ROUTE_IMPORTERS[path];
  if (!importer) return;

  void importer();
};
