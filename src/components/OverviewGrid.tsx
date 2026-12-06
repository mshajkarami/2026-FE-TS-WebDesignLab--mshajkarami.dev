import { resolveHomeworkUrl, type HomeworkSession } from '../domain/homework';
import { HOMEWORK_SESSIONS } from '../data/homeworksRegistry';
import { ExternalLinkIcon, FolderOpenIcon, SearchIcon } from './Icons';

interface OverviewGridProps {
  readonly sessions: readonly HomeworkSession[];
  readonly allTags: readonly string[];
  readonly searchQuery: string;
  readonly selectedTag: string;
  readonly onSearchChange: (value: string) => void;
  readonly onTagSelect: (tag: string) => void;
  readonly onOpenExercise: (sessionId: string, pageId?: string) => void;
}

const DIFFICULTY_LABELS: Record<HomeworkSession['difficulty'], string> = {
  easy: 'آسان',
  medium: 'متوسط',
  challenge: 'چالش',
};

export const OverviewGrid = ({
  sessions,
  allTags,
  searchQuery,
  selectedTag,
  onSearchChange,
  onTagSelect,
  onOpenExercise,
}: OverviewGridProps) => {
  const totalPages = HOMEWORK_SESSIONS.reduce(
    (sum, session) => sum + session.pages.length,
    0
  );

  return (
    <section className="overview-container" aria-labelledby="hero-heading">
      <div className="hero-banner">
        <div className="hero-content">
          <div className="hero-eyebrow" dir="ltr">
            2026-FE-TS-WebDesignLab • mshajkarami.dev
          </div>
          <h1 id="hero-heading">پورتال جامع تمرینات و پروژه‌های طراحی وب</h1>
          <p className="hero-description">
            تمامی تکالیف کلاسی و خانگی در پوشه‌های کاملاً مجزا و مستقل داخل{' '}
            <code dir="ltr">public/homeworks/</code> نگهداری می‌شوند. با کلیک روی
            هر تمرین می‌توانید اجرای زنده آن را درون برنامه مشاهده کنید یا فایل
            HTML مستقل آن را مستقیماً در تب جدید باز نمایید.
          </p>

          <div className="stats-strip">
            <div className="stat-chip">
              <strong>{HOMEWORK_SESSIONS.length.toLocaleString('fa-IR')}</strong>
              <span>جلسه ثبت‌شده</span>
            </div>
            <div className="stat-chip">
              <strong>{totalPages.toLocaleString('fa-IR')}</strong>
              <span>صفحه HTML مستقل</span>
            </div>
            <div className="stat-chip">
              <strong dir="ltr">100%</strong>
              <span>پوشه‌بندی ایزوله</span>
            </div>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <SearchIcon className="search-icon" />
          <label htmlFor="homework-search" className="sr-only">
            جستجو در عنوان یا مباحث تمرین‌ها
          </label>
          <input
            id="homework-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="جستجو در جلسات، مباحث (مثلاً ES6، فرم، جدول، سلکتور)..."
          />
        </div>

        <div className="tag-list" role="group" aria-label="فیلتر بر اساس تکنولوژی">
          <button
            type="button"
            className={`tag-chip ${selectedTag === 'ALL' ? 'active' : ''}`}
            onClick={() => onTagSelect('ALL')}
          >
            همه مباحث
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              dir="ltr"
              className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => onTagSelect(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {sessions.length === 0 ? (
        <div className="empty-state" role="status">
          <p>تمرینی با عبارت جستجوشده یافت نشد.</p>
          <button
            type="button"
            className="btn-primary-accent"
            onClick={() => {
              onSearchChange('');
              onTagSelect('ALL');
            }}
          >
            نمایش همه تمرین‌ها
          </button>
        </div>
      ) : (
        <div className="sessions-grid">
          {sessions.map((session) => {
            const defaultRawUrl = resolveHomeworkUrl(
              session.folderName,
              session.pages[0].fileName
            );

            return (
              <article key={session.id} className="session-card">
                <div className="session-card-header">
                  <div className="session-badges">
                    <span className="badge-session">{session.sessionNumber}</span>
                    <span className={`badge-diff diff-${session.difficulty}`}>
                      {DIFFICULTY_LABELS[session.difficulty]}
                    </span>
                    <span className="badge-score">{session.score}</span>
                  </div>

                  <span className="folder-pill" dir="ltr" title="مسیر پوشه مستقل تمرین">
                    <FolderOpenIcon className="icon-xs" />
                    homeworks/{session.folderName}/
                  </span>
                </div>

                <h2 className="session-title">
                  <button
                    type="button"
                    className="title-link-btn"
                    onClick={() => onOpenExercise(session.id)}
                  >
                    {session.title}
                  </button>
                </h2>
                <p className="session-en-title" dir="ltr">
                  {session.englishTitle}
                </p>

                <p className="session-summary">{session.summary}</p>

                <ul className="highlights-list">
                  {session.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="subpages-section">
                  <span className="subpages-label">
                    صفحات قابل انتخاب در این پوشه ({session.pages.length.toLocaleString('fa-IR')}):
                  </span>
                  <div className="subpages-pills">
                    {session.pages.map((page) => (
                      <button
                        key={page.id}
                        type="button"
                        className="subpage-btn"
                        onClick={() => onOpenExercise(session.id, page.id)}
                      >
                        <span>{page.title}</span>
                        <code dir="ltr">{page.fileName}</code>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="session-card-footer">
                  <button
                    type="button"
                    className="btn-primary-accent"
                    onClick={() => onOpenExercise(session.id)}
                  >
                    مشاهده و اجرای تمرین
                  </button>

                  <a
                    href={defaultRawUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-outline"
                  >
                    <span>باز کردن مستقیم HTML</span>
                    <ExternalLinkIcon className="icon-xs" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
