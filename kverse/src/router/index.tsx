import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Idols from '@/pages/Idols';
import Groups from '@/pages/Groups';
import Soloists from '@/pages/Soloists';
import Companies from '@/pages/Companies';
import News from '@/pages/News';
import Comebacks from '@/pages/Comebacks';
import Debuts from '@/pages/Debuts';
import Awards from '@/pages/Awards';
import Albums from '@/pages/Albums';
import Concerts from '@/pages/Concerts';
import Search from '@/pages/Search';
import Favorites from '@/pages/Favorites';
import Settings from '@/pages/Settings';
import About from '@/pages/About';
import IdolProfile from '@/pages/IdolProfile';
import GroupProfile from '@/pages/GroupProfile';
import CompanyProfile from '@/pages/CompanyProfile';
import NotFound from '@/pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'idols', element: <Idols /> },
      { path: 'idols/:id', element: <IdolProfile /> },
      { path: 'groups', element: <Groups /> },
      { path: 'groups/:id', element: <GroupProfile /> },
      { path: 'soloists', element: <Soloists /> },
      { path: 'companies', element: <Companies /> },
      { path: 'companies/:id', element: <CompanyProfile /> },
      { path: 'news', element: <News /> },
      { path: 'comebacks', element: <Comebacks /> },
      { path: 'debuts', element: <Debuts /> },
      { path: 'awards', element: <Awards /> },
      { path: 'albums', element: <Albums /> },
      { path: 'concerts', element: <Concerts /> },
      { path: 'search', element: <Search /> },
      { path: 'favorites', element: <Favorites /> },
      { path: 'settings', element: <Settings /> },
      { path: 'about', element: <About /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
