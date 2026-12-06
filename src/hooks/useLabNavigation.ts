import { useCallback, useEffect, useMemo, useState } from 'react';
import type { HomeworkSession, HomeworkSubPage, ViewportMode } from '../domain/homework';
import { HOMEWORK_SESSIONS } from '../data/homeworksRegistry';

interface RouteSelection {
  readonly sessionId: string | null;
  readonly pageId: string | null;
}

const parseLocationHash = (hash: string): RouteSelection => {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'overview') {
    return { sessionId: null, pageId: null };
  }

  const [sessionId, pageId] = cleaned.split('/');
  const matchedSession = HOMEWORK_SESSIONS.find((s) => s.id === sessionId);
  if (!matchedSession) {
    return { sessionId: null, pageId: null };
  }

  const matchedPage =
    matchedSession.pages.find((p) => p.id === pageId) ?? matchedSession.pages[0];

  return {
    sessionId: matchedSession.id,
    pageId: matchedPage.id,
  };
};

export const useLabNavigation = () => {
  const [route, setRoute] = useState<RouteSelection>(() =>
    parseLocationHash(window.location.hash)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [reloadCounter, setReloadCounter] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseLocationHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openExercise = useCallback((sessionId: string, pageId?: string) => {
    const session = HOMEWORK_SESSIONS.find((s) => s.id === sessionId);
    if (!session) return;
    const targetPage =
      session.pages.find((p) => p.id === pageId) ?? session.pages[0];
    const nextHash = `#${session.id}/${targetPage.id}`;
    window.location.hash = nextHash;
    setRoute({ sessionId: session.id, pageId: targetPage.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const backToOverview = useCallback(() => {
    window.location.hash = '#overview';
    setRoute({ sessionId: null, pageId: null });
  }, []);

  const reloadPreview = useCallback(() => {
    setReloadCounter((prev) => prev + 1);
  }, []);

  const activeSession: HomeworkSession | null = useMemo(
    () => HOMEWORK_SESSIONS.find((s) => s.id === route.sessionId) ?? null,
    [route.sessionId]
  );

  const activePage: HomeworkSubPage | null = useMemo(() => {
    if (!activeSession) return null;
    return (
      activeSession.pages.find((p) => p.id === route.pageId) ??
      activeSession.pages[0]
    );
  }, [activeSession, route.pageId]);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    HOMEWORK_SESSIONS.forEach((session) => {
      session.tags.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet);
  }, []);

  const filteredSessions = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return HOMEWORK_SESSIONS.filter((session) => {
      const matchesTag =
        selectedTag === 'ALL' || session.tags.includes(selectedTag);
      if (!matchesTag) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        session.sessionNumber,
        session.title,
        session.englishTitle,
        session.summary,
        session.folderName,
        ...session.tags,
        ...session.pages.map((p) => `${p.title} ${p.subtitle}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [searchQuery, selectedTag]);

  return {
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
  };
};
