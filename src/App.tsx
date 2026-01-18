import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Dashboard } from '@/pages/Dashboard';
import { CoursesList } from '@/pages/CoursesList';
import { CreateCourse } from '@/pages/CreateCourse';
import { CourseDetails } from '@/pages/CourseDetails';
import { Monitoring } from '@/pages/Monitoring';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<CoursesList />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route path="create" element={<CreateCourse />} />
          <Route path="monitoring" element={<Monitoring />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
