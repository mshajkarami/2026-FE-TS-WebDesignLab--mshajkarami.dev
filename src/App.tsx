import { Footer } from './components/Footer';
import { OverviewGrid } from './components/OverviewGrid';
import { TopBar } from './components/TopBar';
import { WorkspaceViewer } from './components/WorkspaceViewer';
import { useLabNavigation } from './hooks/useLabNavigation';

export const App = () => {
  const {
    activeSession,
    activePage,
    allTags,
    filteredSessions,
    searchQuery,
    setSearchQuery,
    selectedTag,
    setSelectedTag,
    viewport,
    setViewport,
    reloadCounter,
    openExercise,
    backToOverview,
    reloadPreview,
  } = useLabNavigation();

  return (
    <div className="app-shell">
      <TopBar
        activeSession={activeSession}
        onBackToOverview={backToOverview}
      />

      <main className="app-main">
        {activeSession && activePage ? (
          <WorkspaceViewer
            activeSession={activeSession}
            activePage={activePage}
            viewport={viewport}
            reloadCounter={reloadCounter}
            onSelectSessionPage={openExercise}
            onViewportChange={setViewport}
            onReload={reloadPreview}
            onBack={backToOverview}
          />
        ) : (
          <OverviewGrid
            sessions={filteredSessions}
            allTags={allTags}
            searchQuery={searchQuery}
            selectedTag={selectedTag}
            onSearchChange={setSearchQuery}
            onTagSelect={setSelectedTag}
            onOpenExercise={openExercise}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};
