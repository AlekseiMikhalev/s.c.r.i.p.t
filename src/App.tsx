import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ScreenPreview } from './screens/ScreenPreview';
import { screenManifest } from './screens/screenManifest';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {screenManifest.map((screen) => (
          <Route key={screen.path} path={screen.path} element={<ScreenPreview />} />
        ))}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
