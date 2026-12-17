import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import CustomFileDropZone from './pages/custom-file-dropzone';
import MotionAnimation from './pages/motion-animation';
import MotionPage from './pages/motion-page';
// import NotFound from './pages/NotFound';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dropzone-file" element={<CustomFileDropZone />} />
        <Route path="/motion-animation" element={<MotionAnimation />} />
        <Route path="/motion-page" element={<MotionPage />} />
        {/* <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>
  );
};

export default AppRoutes;
