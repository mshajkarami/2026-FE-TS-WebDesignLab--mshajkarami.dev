import type { HomeworkSession } from '../domain/homework';
import { REPOSITORY_URL } from '../data/homeworksRegistry';
import { CodeBracketIcon, GithubIcon, GridIcon } from './Icons';

interface TopBarProps {
  readonly activeSession: HomeworkSession | null;
  readonly onBackToOverview: () => void;
}

export const TopBar = ({ activeSession, onBackToOverview }: TopBarProps) => {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button
          type="button"
          className="brand-button"
          onClick={onBackToOverview}
          aria-label="بازگشت به صفحه اصلی آزمایشگاه طراحی وب"
        >
          <span className="brand-icon-box">
            <CodeBracketIcon className="icon-md" />
          </span>
          <span className="brand-text-group">
            <span className="brand-title">
              WebDesign<span>Lab</span>
            </span>
            <span className="brand-subtitle">
              محمدصالح حاج‌کرمی • دانشگاه شهید مهاجر اصفهان
            </span>
          </span>
        </button>

        <nav className="topbar-actions" aria-label="ناوبری اصلی پورتال">
          {activeSession && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onBackToOverview}
            >
              <GridIcon className="icon-sm" />
              <span>همه تمرین‌ها</span>
            </button>
          )}

          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-repo"
          >
            <GithubIcon className="icon-sm" />
            <span dir="ltr">GitHub Repo</span>
          </a>
        </nav>
      </div>
    </header>
  );
};
