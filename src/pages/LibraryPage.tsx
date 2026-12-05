import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Bookmark, BookOpen, Clock3, Sparkles } from 'lucide-react'
import { topics } from '../data/topics'
import { useLearningStore } from '../store/useLearningStore'
import { TopicCard } from '../components/TopicCard'

export function LibraryPage({ bookmarksOnly = false }: { bookmarksOnly?: boolean }) {
  const navigate = useNavigate()
  const { bookmarks, history, toggleBookmark } = useLearningStore()
  const savedTopics = useMemo(() => bookmarks.map((slug) => topics.find((topic) => topic.slug === slug) ?? {
    slug,
    title: history.find((item) => item.slug === slug)?.title ?? slug.replaceAll('-', ' '),
    category: 'Explore',
    description: 'A topic you saved to come back to.',
    readingTime: 5,
    color: 'mint',
    icon: 'sparkles',
  }), [bookmarks, history])
  const recentTopics = useMemo(() => history.map((item) => topics.find((topic) => topic.slug === item.slug) ?? {
    slug: item.slug,
    title: item.title,
    category: 'Explore',
    description: 'Pick up where you left off.',
    readingTime: 5,
    color: 'mint',
    icon: 'sparkles',
  }), [history])

  return (
    <main className="page-container min-h-[calc(100vh-72px)] pb-20 pt-12">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow mb-2">{bookmarksOnly ? 'Saved for later' : 'Your personal space'}</p><h1 className="text-[34px] font-extrabold md:text-[42px]">{bookmarksOnly ? 'Your bookmarks' : 'My learning'}</h1><p className="mt-2 text-[13px] text-muted">{bookmarksOnly ? 'The ideas you want to come back to.' : 'Your curiosity, all in one place.'}</p></div>{!bookmarksOnly && <span className="rounded-full border border-line bg-surface px-3 py-2 text-[11px] font-semibold text-muted">{history.length} topics explored</span>}</div>
      {bookmarksOnly ? (
        savedTopics.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{savedTopics.map((topic, index) => <div key={topic.slug} className="relative"><TopicCard topic={topic} index={index} /><button onClick={() => toggleBookmark(topic.slug)} aria-label={`Remove ${topic.title} bookmark`} className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-forest"><Bookmark size={14} fill="currentColor" /></button></div>)}</div> : <EmptyState title="A little space for future you." copy="Save any topic you want to revisit. Your bookmarks will be waiting here." onAction={() => navigate('/explore')} action="Find something to learn" icon="bookmark" />
      ) : (
        <div className="space-y-12">
          <section><div className="mb-4 flex items-center justify-between"><div><h2 className="text-[17px] font-bold">Recently explored</h2><p className="mt-1 text-[11px] text-muted">Keep the momentum going.</p></div><Clock3 size={17} className="text-muted" /></div>
            {recentTopics.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{recentTopics.slice(0, 8).map((topic, index) => <TopicCard topic={topic} index={index} key={topic.slug} />)}</div> : <EmptyState title="Your next idea is waiting." copy="Start with any question. We’ll keep your recent topics close." onAction={() => navigate('/explore')} action="Explore topics" icon="book" />}
          </section>
          <section><div className="mb-4 flex items-center justify-between"><div><h2 className="text-[17px] font-bold">Saved bookmarks</h2><p className="mt-1 text-[11px] text-muted">The ideas you want to remember.</p></div><Link to="/bookmarks" className="text-[11px] font-semibold text-forest">View all <ArrowRight size={13} className="inline" /></Link></div>
            {savedTopics.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{savedTopics.slice(0, 4).map((topic, index) => <TopicCard topic={topic} index={index} key={topic.slug} />)}</div> : <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line bg-surface/60 p-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-soft text-forest"><Bookmark size={17} /></span><div><p className="text-[12px] font-bold">No saved ideas yet</p><p className="mt-1 text-[11px] text-muted">Bookmark a topic and it’ll show up here.</p></div></div>}
          </section>
        </div>
      )}
    </main>
  )
}

function EmptyState({ title, copy, action, onAction, icon }: { title: string; copy: string; action: string; onAction: () => void; icon: 'bookmark' | 'book' }) {
  const Icon = icon === 'bookmark' ? Bookmark : BookOpen
  return <div className="card-surface flex min-h-[280px] flex-col items-center justify-center rounded-[22px] px-6 text-center"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-soft text-forest"><Icon size={23} /></span><h2 className="mt-4 text-[17px] font-bold">{title}</h2><p className="mt-2 max-w-[320px] text-[12px] leading-relaxed text-muted">{copy}</p><button onClick={onAction} className="primary-button mt-5">Explore ideas <Sparkles size={14} /></button><span className="sr-only">{action}</span></div>
}
