import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ProgressProvider } from './context/ProgressContext';
import Layout from './components/layout/Layout';
import Dashboard from './components/dashboard/Dashboard';
import JourneyView from './components/journey/JourneyView';
import KnowledgeHub from './components/knowledge/KnowledgeHub';
import ArticleDetail from './components/knowledge/ArticleDetail';
import AIAssistant from './components/ai/AIAssistant';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="journey" element={<JourneyView />} />
          <Route path="knowledge" element={<KnowledgeHub />} />
          <Route path="knowledge/:articleId" element={<ArticleDetail />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <AnimatedRoutes />
      </ProgressProvider>
    </BrowserRouter>
  );
}
