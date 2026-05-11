import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ApplicantProvider } from './context/ApplicantContext';
import Layout from './components/Layout';
import ApplicantList from './pages/ApplicantList';
import ApplicantDetail from './pages/ApplicantDetail';
import AddApplicant from './pages/AddApplicant';

function App() {
  return (
    <ThemeProvider>
      <ApplicantProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<ApplicantList />} />
              <Route path="/applicant/:id" element={<ApplicantDetail />} />
              <Route path="/add" element={<AddApplicant />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ApplicantProvider>
    </ThemeProvider>
  );
}

export default App;
