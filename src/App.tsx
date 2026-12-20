import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { BrandsPage } from './pages/BrandsPage';
import { BrandDetailPage } from './pages/BrandDetailPage';
import { PlansPage } from './pages/PlansPage';
import { LinesPage } from './pages/LinesPage';
import { LineDetailPage } from './pages/LineDetailPage';
import { ClientsPage } from './pages/ClientsPage';
import { ClientDetailPage } from './pages/ClientDetailPage';
import { AiToolsPage } from './pages/AiToolsPage';
import { AiToolDetailPage } from './pages/AiToolDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { SearchPage } from './pages/SearchPage';
import { ComparePage } from './pages/ComparePage';
import { SelectionGuidePage } from './pages/SelectionGuidePage';
import { FaqPage, GlossaryPage, MethodologyPage, UpdatesPage } from './pages/SupportPages';

export const App: React.FC = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/brands/" element={<BrandsPage />} />
      <Route path="/brands" element={<BrandsPage />} />
      <Route path="/brands/:slug/" element={<BrandDetailPage />} />
      <Route path="/brands/:slug" element={<BrandDetailPage />} />
      <Route path="/plans/" element={<PlansPage />} />
      <Route path="/plans" element={<PlansPage />} />
      <Route path="/plans/:slug/" element={<PlansPage />} />
      <Route path="/plans/:slug" element={<PlansPage />} />
      <Route path="/lines/" element={<LinesPage />} />
      <Route path="/lines" element={<LinesPage />} />
      <Route path="/lines/:slug/" element={<LineDetailPage />} />
      <Route path="/lines/:slug" element={<LineDetailPage />} />
      <Route path="/clients/" element={<ClientsPage />} />
      <Route path="/clients" element={<ClientsPage />} />
      <Route path="/clients/:slug/" element={<ClientDetailPage />} />
      <Route path="/clients/:slug" element={<ClientDetailPage />} />
      <Route path="/ai/" element={<AiToolsPage />} />
      <Route path="/ai" element={<AiToolsPage />} />
      <Route path="/ai/:slug/" element={<AiToolDetailPage />} />
      <Route path="/ai/:slug" element={<AiToolDetailPage />} />
      <Route path="/knowledge/" element={<GuidesPage />} />
      <Route path="/knowledge" element={<GuidesPage />} />
      <Route path="/knowledge/:slug/" element={<GuideDetailPage />} />
      <Route path="/knowledge/:slug" element={<GuideDetailPage />} />
      {/* Legacy V1.0 URL compatibility */}
      <Route path="/guides/" element={<GuidesPage />} />
      <Route path="/guides/:slug/" element={<GuideDetailPage />} />
      <Route path="/glossary/" element={<GlossaryPage />} />
      <Route path="/updates/" element={<UpdatesPage />} />
      <Route path="/compare/" element={<ComparePage />} />
      <Route path="/selection-guide/" element={<SelectionGuidePage />} />
      <Route path="/faq/" element={<FaqPage />} />
      <Route path="/methodology/" element={<MethodologyPage />} />
      <Route path="/about/" element={<MethodologyPage />} />
      <Route path="/search/" element={<SearchPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  </Layout>
);
