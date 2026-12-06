import { useEffect, useState } from 'react';
import {
  resolveHomeworkUrl,
  type HomeworkSession,
  type HomeworkSubPage,
  type ViewportMode,
} from '../domain/homework';
import { HOMEWORK_SESSIONS } from '../data/homeworksRegistry';
import {
  ArrowRightIcon,
  DesktopIcon,
  ExternalLinkIcon,
  FolderOpenIcon,
  MobileIcon,
  RefreshCwIcon,
  TabletIcon,
} from './Icons';

interface WorkspaceViewerProps {
  readonly activeSession: HomeworkSession;
  readonly activePage: HomeworkSubPage;
  readonly viewport: ViewportMode;
  readonly reloadCounter: number;
  readonly onSelectSessionPage: (sessionId: string, pageId?: string) => void;
  readonly onViewportChange: (mode: ViewportMode) => void;
  readonly onReload: () => void;
  readonly onBack: () => void;
}

export const WorkspaceViewer = ({
  activeSession,
  activePage,
  viewport,
  reloadCounter,
  onSelectSessionPage,
  onViewportChange,
  onReload,
  onBack,
}: WorkspaceViewerProps) => {
  const [isFrameLoading, setIsFrameLoading] = useState(true);

  const previewUrl = resolveHomeworkUrl(
    activeSession.folderName,
    activePage.fileName
  );

  useEffect(() => {
    setIsFrameLoading(true);
  }, [previewUrl, reloadCounter]);

  return (
    <section className="workspace-wrapper" aria-label="محیط اجرای زنده تمرین">
      {/* نوار سوییچ سریع بین جلسات */}
      <div className="session-switcher-bar" role="navigation" aria-label="انتخاب سریع جلسه">
        <button type="button" className="back-pill-btn" onClick={onBack}>
          <ArrowRightIcon className="icon-xs" />
          <span>بازگشت به فهرست</span>
        </button>

        <div className="session-tabs">
          {HOMEWORK_SESSIONS.map((session) => {
            const isCurrent = session.id === activeSession.id;
            return (
              <button
                key={session.id}
                type="button"
                className={`session-tab-btn ${isCurrent ? 'active' : ''}`}
                onClick={() => onSelectSessionPage(session.id)}
              >
                <span className="tab-num">{session.sessionNumber}</span>
                <span className="tab-name">{session.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* تب‌های زیرصفحه در صورت چندصفحه‌ای بودن پوشه تمرین */}
      {activeSession.pages.length > 1 && (
        <div className="subpage-tabs-bar" role="tablist" aria-label="صفحات داخلی این جلسه">
          {activeSession.pages.map((page) => {
            const isActive = page.id === activePage.id;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`subpage-tab ${isActive ? 'active' : ''}`}
                onClick={() => onSelectSessionPage(activeSession.id, page.id)}
              >
                <span>{page.title}</span>
                <code dir="ltr">{page.fileName}</code>
              </button>
            );
          })}
        </div>
      )}

      {/* نوار ابزار مرورگر داخلی */}
      <div className="browser-window">
        <div className="browser-toolbar">
          <div className="browser-dots" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-amber" />
            <span className="dot dot-green" />
          </div>

          <div className="browser-address" dir="ltr" title="مسیر فایل HTML مستقل">
            <FolderOpenIcon className="icon-xs" />
            <span>
              public/homeworks/{activeSession.folderName}/{activePage.fileName}
            </span>
          </div>

          <div className="browser-controls">
            <div className="viewport-group" role="group" aria-label="اندازه نمایشگر">
              <button
                type="button"
                className={`vp-btn ${viewport === 'desktop' ? 'active' : ''}`}
                onClick={() => onViewportChange('desktop')}
                title="نمای دسکتاپ (۱۰۰٪)"
                aria-label="نمای دسکتاپ"
              >
                <DesktopIcon className="icon-sm" />
              </button>
              <button
                type="button"
                className={`vp-btn ${viewport === 'tablet' ? 'active' : ''}`}
                onClick={() => onViewportChange('tablet')}
                title="نمای تبلت (۷۶۸ پیکسل)"
                aria-label="نمای تبلت"
              >
                <TabletIcon className="icon-sm" />
              </button>
              <button
                type="button"
                className={`vp-btn ${viewport === 'mobile' ? 'active' : ''}`}
                onClick={() => onViewportChange('mobile')}
                title="نمای موبایل (۳۹۰ پیکسل)"
                aria-label="نمای موبایل"
              >
                <MobileIcon className="icon-sm" />
              </button>
            </div>

            <button
              type="button"
              className="btn-icon-action"
              onClick={onReload}
              title="بارگذاری مجدد فایل HTML"
              aria-label="بارگذاری مجدد فایل HTML"
            >
              <RefreshCwIcon className="icon-sm" />
            </button>

            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-open-raw"
            >
              <span>باز کردن در تب جدید</span>
              <ExternalLinkIcon className="icon-xs" />
            </a>
          </div>
        </div>

        <div className={`iframe-stage stage-${viewport}`}>
          {isFrameLoading && (
            <div className="iframe-loader" role="status" aria-live="polite">
              <span className="loader-ring" aria-hidden="true" />
              <span>در حال بارگذاری {activePage.fileName}...</span>
            </div>
          )}

          <iframe
            key={`${previewUrl}-${reloadCounter}`}
            src={previewUrl}
            title={`${activeSession.title} — ${activePage.title}`}
            className="preview-iframe"
            onLoad={() => setIsFrameLoading(false)}
          />
        </div>
      </div>
    </section>
  );
};
