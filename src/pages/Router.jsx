import { Routes, Route } from 'react-router';
import Layout from './Layout';
import Catalogo from './Catalogo';
import Detail from './Detail';
import Collection from './Collection';
import About from './About';

const RouterDefinition = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalogo />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/pokemon/:id" element={<Detail />} />
        <Route path="*" element={<Catalogo />} />
      </Route>
    </Routes>
  );
};

export default RouterDefinition;
