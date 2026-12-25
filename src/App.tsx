import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from '@/pages/Home';
import AboutPage from '@/pages/AboutPage';
import ProjectsIndex from '@/pages/ProjectsIndex';
import ProjectPage from '@/pages/ProjectPage';
import ResearchPage from '@/pages/ResearchPage';
import { projects } from '@/content/portfolio';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsIndex />} />
        {projects.map((p, i) => (
          <Route
            key={p.slug}
            path={p.path}
            element={
              <ProjectPage
                project={p}
                prev={projects[i - 1]}
                next={projects[i + 1]}
              />
            }
          />
        ))}
        <Route path="/research/beckman-laser-institute" element={<ResearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
