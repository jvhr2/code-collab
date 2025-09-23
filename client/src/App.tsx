import { Route, Routes } from 'react-router-dom';
import store from './redux/store';
import { Provider } from 'react-redux';
import LandingPage from './pages/landing-page';

function App() {
  return (
    <Provider store={store}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
    </Provider>
  );
}

export default App;
