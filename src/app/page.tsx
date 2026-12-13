"use client";

import { useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowDownRight, ArrowUpRight, BarChart3, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronRight, Clock3, Compass, FileText,
  Image as ImageIcon, Instagram, Link2, Linkedin, Loader2, Menu, Plus, RefreshCw,
  Search, Send, ShieldCheck, Sparkles, TrendingUp, Users, X, Youtube, Zap
} from "lucide-react";
import {
  accounts as initialAccounts, analytics, automationRules, seedPosts, trends,
  type Platform, type Status
} from "@/data/mock";
import { generateDrafts, generateImage, researchTrends } from "@/lib/ai";

type Page = "Overview" | "Research" | "Composer" | "Calendar" | "Analytics" | "Connections";
type Draft = { platform: Platform; body: string };
type Account = { id: string; name: string; handle: string; connected: boolean };

const nav: { label: Page; icon: typeof Activity }[] = [
  { label: "Overview", icon: Activity },
  { label: "Research", icon: Compass },
  { label: "Composer", icon: FileText },
  { label: "Calendar", icon: CalendarDays },
  { label: "Analytics", icon: BarChart3 },
  { label: "Connections", icon: Link2 }
];

const platformIcon = (platform: string) => {
  if (platform === "LinkedIn") return Linkedin;
  if (platform === "Instagram") return Instagram;
  if (platform === "X") return X;
  return Youtube;
};

function StatusBadge({ status }: { status: Status }) {
  return <span className={"status status-" + status.toLowerCase().replace(/ /g, "-")}>{status}</span>;
}

function SectionTitle({ eyebrow, title, description, action }: {
  eyebrow: string; title: string; description: string; action?: React.ReactNode;
}) {
  return <div className="section-title">
    <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
    {action}
  </div>;
}

function Metric({ label, value, change, icon: Icon }: {
  label: string; value: string; change: string; icon: typeof Activity;
}) {
  return <div className="metric-card">
    <div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={18}/></span></div>
    <div className="metric-value">{value}</div>
    <div className="metric-change"><ArrowUpRight size={14}/>{change}<span>vs last month</span></div>
  </div>;
}

export default function Home() {
  const [page, setPage] = useState<Page>("Overview");
  const [posts, setPosts] = useState(seedPosts);
  const [channels, setChannels] = useState<Account[]>(initialAccounts);
  const [idea, setIdea] = useState("3 simple AI workflows that save small businesses time");
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState(trends);
  const [prompt, setPrompt] = useState("Warm editorial illustration of a small business owner planning content at a sunlit cafe, cobalt blue accents, soft paper texture");
  const [imageReady, setImageReady] = useState(false);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const [errorAction, setErrorAction] = useState<"research" | "compose" | "image">("research");
  const [modal, setModal] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [rules, setRules] = useState<{ bestTime: boolean; spacing: boolean; approval: boolean }>({ bestTime: automationRules[0].enabled, spacing: automationRules[1].enabled, approval: automationRules[2].enabled });
  const [calendarWeek, setCalendarWeek] = useState("Dec 14 – Dec 20, 2026");
  const [period, setPeriod] = useState("7 days");
  const connectedCount = channels.filter(c => c.connected).length;

  const pending = useMemo(() => posts.filter(p => p.status === "Needs approval"), [posts]);
  const scheduled = useMemo(() => posts.filter(p => p.status === "Scheduled"), [posts]);
  const flash = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(""), 2800); };

  async function runResearch() {
    setLoading("research"); setError("");
    try { setFound(await researchTrends(query)); }
    catch { setErrorAction("research"); setError("We couldn't refresh trend signals. Check your query and try again."); }
    finally { setLoading(""); }
  }

  async function runComposer() {
    setLoading("compose"); setError("");
    try { setDrafts(await generateDrafts(idea)); setImageReady(false); }
    catch { setErrorAction("compose"); setError("Draft generation ran into a problem. Please try again."); }
    finally { setLoading(""); }
  }

  async function runImage() {
    setLoading("image"); setError("");
    try { await generateImage(prompt); setImageReady(true); }
    catch { setErrorAction("image"); setError("The visual preview couldn't be created. Please retry."); }
    finally { setLoading(""); }
  }

  function saveDraft(draft: Draft) {
    const date = "2026-12-18";
    setPosts(current => [{
      id: String(Date.now()), title: draft.body.slice(0, 54), platform: draft.platform,
      status: "Needs approval", date, body: draft.body
    }, ...current]);
    flash("Saved to your approval queue. It cannot be scheduled until you approve it.");
  }

  function approvePost(id: string) {
    setPosts(current => current.map(post => post.id === id
      ? { ...post, status: "Draft" as Status, approved: true } : post));
    flash("Approved. Review the calendar and schedule it when ready.");
  }

  function schedulePost(id: string) {
    setPosts(current => current.map(post => post.id === id && post.approved
      ? { ...post, status: "Scheduled" as Status } : post));
    flash("Approved post scheduled.");
  }

  function renderEmpty(title: string, body: string, action?: React.ReactNode) {
    return <div className="empty-state"><div className="empty-icon"><FileText size={22}/></div><h3>{title}</h3><p>{body}</p>{action}</div>;
  }

  const metrics = <>
    <Metric label="Impressions" value={analytics.reach} change="19.2%" icon={Activity}/>
    <Metric label="Engagement rate" value={analytics.engagement} change="1.2%" icon={TrendingUp}/>
    <Metric label="Published posts" value={analytics.published} change="6" icon={Send}/>
    <Metric label="Followers" value={analytics.followers} change="9.4%" icon={Users}/>
  </>;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand-lockup">
        <div className="brand-mark">SD</div>
        <div><div className="brand-name">Social Desk</div><div className="brand-caption">SOCIAL COMMAND</div></div>
      </div>
      <div className="sidebar-label">WORKSPACE</div>
      <nav className="nav-list">
        {nav.map(({ label, icon: Icon }) => <button key={label} className={"nav-link " + (page === label ? "selected" : "")} onClick={() => { setPage(label); setError(""); }}>
          <Icon size={18}/><span>{label === "Research" ? "Trend Research" : label === "Composer" ? "Post Composer" : label === "Calendar" ? "Content Calendar" : label === "Connections" ? "Connect Accounts" : label}</span>
          {label === "Calendar" && pending.length > 0 && <span className="nav-count">{pending.length}</span>}
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="plan-card"><div className="plan-icon"><Sparkles size={17}/></div><b>Make every idea count</b><p>Turn one spark into a consistent content rhythm.</p><button onClick={() => setPage("Composer")}>Create a post <ChevronRight size={14}/></button></div>
        <div className="profile-row"><div className="avatar">NS</div><div className="profile-copy"><b>Studio Admin</b><span>Northstar Studio</span></div><ChevronDown size={15}/></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14}/><b>{page}</b></div>
        <div className="topbar-right"><span className="connection-summary"><span className="online-dot"/>{connectedCount} of 4 channels connected</span><button className="icon-button" aria-label="Notifications"><AlertCircle size={18}/></button><div className="avatar small">NS</div></div>
      </header>
      <div className="page-content">
        {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
        {error && <div className="error-banner"><AlertCircle size={18}/><span>{error}</span><button onClick={() => { if (errorAction === "research") runResearch(); else if (errorAction === "compose") runComposer(); else runImage(); }}>Try again</button></div>}

        {page === "Overview" && <>
          <SectionTitle eyebrow="SUNDAY · DECEMBER 13, 2026" title="Good afternoon, Maya." description="Your content is moving. Here's the latest across your social channels." action={<button className="button button-primary" onClick={() => setPage("Composer")}><Plus size={17}/> Create content</button>}/>
          <div className="metric-grid">{metrics}</div>
          <div className="overview-grid">
            <section className="surface-card upcoming-card">
              <div className="card-heading"><div><h2>Upcoming content</h2><p>Your next posts, all in one place.</p></div><button className="text-button" onClick={() => setPage("Calendar")}>View calendar <ChevronRight size={14}/></button></div>
              {posts.filter(p => p.status === "Scheduled" || p.status === "Needs approval").slice(0, 4).map(post => {
                const Icon = platformIcon(post.platform);
                return <div className="post-row" key={post.id}><div className="platform-mark"><Icon size={18}/></div><div className="post-summary"><b>{post.title}</b><span>{post.platform} · {post.date}</span></div><StatusBadge status={post.status}/></div>;
              })}
              {posts.filter(p => p.status === "Scheduled" || p.status === "Needs approval").length === 0 && renderEmpty("Your queue is clear", "New approved posts will show up here.")}
            </section>
            <section className="surface-card trend-card">
              <div className="card-heading"><div><h2>Trending for your brand</h2><p>Ideas gaining momentum right now.</p></div><button className="text-button" onClick={() => setPage("Research")}>Explore <ChevronRight size={14}/></button></div>
              {trends.slice(0, 4).map((trend, index) => <button className="trend-row" key={trend.id} onClick={() => { setIdea("Create helpful content about " + trend.topic); setPage("Composer"); }}>
                <span className="trend-rank">0{index + 1}</span><span className="trend-copy"><b>{trend.topic}</b><small>{trend.tag} · {trend.volume} posts</small></span><span className="trend-growth">{trend.growth}</span>
              </button>)}
            </section>
          </div>
          <section className="surface-card workflow-strip"><div className="workflow-icon"><ShieldCheck size={22}/></div><div><b>Your approval, always.</b><p>Every draft waits for your approval before it can enter the publishing schedule.</p></div><button className="button button-outline" onClick={() => setPage("Calendar")}>Review {pending.length} pending <ChevronRight size={15}/></button></section>
        </>}

        {page === "Research" && <>
          <SectionTitle eyebrow="DISCOVER WHAT'S NEXT" title="Trend research" description="Find the conversations your audience is already leaning into." action={<button className="button button-outline" onClick={runResearch} disabled={!!loading}><RefreshCw size={16}/> Refresh signals</button>}/>
          <div className="search-panel"><div className="search-input-wrap"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && runResearch()} placeholder="Search topics, keywords or industries..."/></div><button className="button button-primary" onClick={runResearch} disabled={!!loading}>{loading === "research" ? <Loader2 className="spin" size={17}/> : <Search size={17}/>} Find trends</button></div>
          {loading === "research" ? <div className="trend-grid">{[1,2,3,4].map(n => <div className="surface-card skeleton-card" key={n}><div className="skeleton short"/><div className="skeleton long"/><div className="skeleton medium"/><div className="skeleton short"/></div>)}</div>
          : found.length === 0 ? renderEmpty("No trends found", "Try a broader keyword or a different industry.", <button className="button button-outline" onClick={() => { setQuery(""); setFound(trends); }}>Clear search</button>)
          : <div className="trend-grid">{found.map(trend => <article className="surface-card research-card" key={trend.id}><div className="research-meta"><span className="category-chip">{trend.category}</span><span className="trend-growth">{trend.growth} <ArrowUpRight size={14}/></span></div><h2>{trend.topic}</h2><p>{trend.summary}</p><div className="research-foot"><span>{trend.tag} · {trend.volume} posts</span><button className="text-button" onClick={() => { setIdea("Create helpful content about " + trend.topic); setPage("Composer"); }}>Use this idea <ChevronRight size={14}/></button></div></article>)}</div>}
          <div className="hint-card"><Sparkles size={18}/><span>Trend data is sample content in this demo. Connect a research provider later to replace the mock source.</span></div>
        </>}

        {page === "Composer" && <>
          <SectionTitle eyebrow="IDEA → PLATFORM-READY CONTENT" title="Post composer" description="One core idea, four platform-native drafts. Review every word before it goes into your queue."/>
          <section className="surface-card idea-panel"><div className="field-label">YOUR CORE IDEA</div><textarea value={idea} onChange={e => setIdea(e.target.value)} placeholder="What would you like to share with your audience?"/><div className="idea-actions"><span><Sparkles size={15}/> AI will adapt tone, length and format for each channel.</span><button className="button button-primary" onClick={runComposer} disabled={!!loading || !idea.trim()}>{loading === "compose" ? <Loader2 size={17} className="spin"/> : <Sparkles size={17}/>} Generate 4 drafts</button></div></section>
          <div className="composer-layout">
            <section className="drafts-column"><div className="subsection-heading"><div><h2>Platform drafts</h2><p>Each version is editable before saving.</p></div>{drafts.length > 0 && <span className="count-chip">{drafts.length} drafts ready</span>}</div>
              {loading === "compose" ? <div className="draft-grid">{[1,2,3,4].map(n => <div className="surface-card skeleton-draft" key={n}><div className="skeleton short"/><div className="skeleton long"/><div className="skeleton long"/><div className="skeleton medium"/></div>)}</div>
              : drafts.length === 0 ? renderEmpty("Your drafts will appear here", "Add an idea above, then generate platform-specific versions.", <button className="button button-primary" onClick={runComposer}><Sparkles size={16}/> Generate drafts</button>)
              : <div className="draft-grid">{drafts.map(draft => { const Icon = platformIcon(draft.platform); return <article className="surface-card draft-card" key={draft.platform}><div className="draft-top"><div className="platform-name"><span className="platform-mark"><Icon size={18}/></span><b>{draft.platform}</b></div><span className="draft-label">DRAFT</span></div><textarea value={draft.body} onChange={e => setDrafts(current => current.map(item => item.platform === draft.platform ? { ...item, body: e.target.value } : item))}/><div className="draft-foot"><span>{draft.body.length} characters</span><button className="button button-outline" onClick={() => saveDraft(draft)}><Check size={15}/> Save for approval</button></div></article>; })}</div>}
            </section>
            <aside className="surface-card image-studio"><div className="subsection-heading"><div><h2>AI image preview</h2><p>Generate a visual direction for your post.</p></div><span className="ai-chip"><Sparkles size={13}/> AI STUDIO</span></div><label className="field-label" htmlFor="image-prompt">IMAGE PROMPT</label><textarea id="image-prompt" className="prompt-field" value={prompt} onChange={e => setPrompt(e.target.value)}/><button className="button button-outline full-button" onClick={runImage} disabled={!!loading}>{loading === "image" ? <Loader2 size={16} className="spin"/> : <ImageIcon size={16}/>} Generate preview</button><div className={"image-preview " + (imageReady ? "image-ready" : "")}><div className="image-glow"/><div className="image-art"><span className="art-sun"/><span className="art-cup">✳</span><span className="art-line"/></div><div className="image-preview-label">{imageReady ? "SAMPLE VISUAL GENERATED" : "VISUAL PREVIEW"}</div></div><div className="prompt-caption"><b>Prompt used</b><p>{prompt}</p></div><div className="approval-note"><ShieldCheck size={18}/><span>Nothing is published automatically. Save drafts to the approval queue, then approve them in Calendar.</span></div></aside>
          </div>
        </>}

        {page === "Calendar" && <>
          <SectionTitle eyebrow="PLAN · REVIEW · PUBLISH" title="Content calendar" description="Your publishing rhythm, approval queue and automation rules." action={<button className="button button-primary" onClick={() => setPage("Composer")}><Plus size={17}/> Create post</button>}/>
          <div className="calendar-toolbar"><button className="button button-outline" onClick={() => setCalendarWeek("Dec 7 – Dec 13, 2026")}>‹</button><b>{calendarWeek}</b><button className="button button-outline" onClick={() => setCalendarWeek("Dec 21 – Dec 27, 2026")}>›</button><span>All times in local timezone</span></div>
          <div className="calendar-grid">{["MON · 14","TUE · 15","WED · 16","THU · 17","FRI · 18","SAT · 19","SUN · 20"].map((day, index) => {
            const date = "2026-12-" + String(index + 14).padStart(2, "0");
            const dayPosts = posts.filter(post => post.date === date);
            return <div className="calendar-day" key={day}><div className="calendar-day-head">{day}</div>{dayPosts.length === 0 ? <div className="calendar-empty">No posts</div> : dayPosts.map(post => { const Icon = platformIcon(post.platform); return <div className="calendar-post" key={post.id}><div className="calendar-post-top"><Icon size={14}/><StatusBadge status={post.status}/></div><b>{post.title}</b><small><Clock3 size={12}/> 09:30 AM</small>{post.status === "Needs approval" && <button onClick={() => approvePost(post.id)}>Approve</button>}{post.status === "Draft" && post.approved && <button onClick={() => schedulePost(post.id)}>Schedule</button>}</div>; })}</div>;
          })}</div>
          <div className="calendar-lower">
            <section className="surface-card approval-queue"><div className="card-heading"><div><h2>Approval queue</h2><p>Nothing moves to Scheduled without your sign-off.</p></div><span className="count-chip">{pending.length} waiting</span></div>
              {pending.length === 0 ? renderEmpty("All caught up", "There are no posts waiting for your approval.") : pending.map(post => { const Icon = platformIcon(post.platform); return <div className="approval-row" key={post.id}><span className="platform-mark"><Icon size={17}/></span><div className="post-summary"><b>{post.title}</b><span>{post.platform} · Proposed {post.date}</span></div><button className="button button-primary" onClick={() => approvePost(post.id)}><Check size={15}/> Approve</button></div>; })}
              {scheduled.length > 0 && <div className="queue-foot"><CheckCircle2 size={15}/>{scheduled.length} approved and scheduled</div>}
            </section>
            <section className="surface-card automation-card"><div className="card-heading"><div><h2>Automation rules</h2><p>Helpful defaults. You stay in control.</p></div><Zap size={19}/></div>
              <div className="rule-row"><div><b>Best-time suggestions</b><span>Recommend audience-active windows</span></div><button className={"switch " + (rules.bestTime ? "on" : "")} onClick={() => setRules(r => ({...r, bestTime: !r.bestTime}))} aria-label="Toggle best-time suggestions"><i/></button></div>
              <div className="rule-row"><div><b>Queue spacing</b><span>Keep at least 4 hours between posts</span></div><button className={"switch " + (rules.spacing ? "on" : "")} onClick={() => setRules(r => ({...r, spacing: !r.spacing}))} aria-label="Toggle queue spacing"><i/></button></div>
              <div className="rule-row"><div><b>Approval required</b><span>Manual approval before scheduling</span></div><span className="locked-rule"><ShieldCheck size={14}/> Always on</span></div>
            </section>
          </div>
        </>}

        {page === "Analytics" && <>
          <SectionTitle eyebrow="MEASURE WHAT MATTERS" title="Engagement analytics" description="See what resonates, compare channels and learn where to focus next." action={<div className="period-switch">{["7 days","30 days"].map(p => <button key={p} className={period === p ? "active" : ""} onClick={() => setPeriod(p)}>{p}</button>)}</div>}/>
          <div className="metric-grid">{metrics}</div>
          <div className="analytics-grid">
            <section className="surface-card chart-card"><div className="card-heading"><div><h2>Performance over time</h2><p>Impressions · {period}</p></div><span className="chart-legend"><i/> Impressions</span></div><div className="bar-chart">{[42,58,48,72,61,84,68,92,74,63,82,96].map((v,i) => <div className="bar-column" key={i}><div className="bar-track"><div className="bar-fill" style={{height: (period === "30 days" ? Math.min(100, v + (i % 3) * 6) : v) + "%"}}/></div><small>{["M","T","W","T","F","S","S","M","T","W","T","F"][i]}</small></div>)}</div></section>
            <section className="surface-card channel-card"><div className="card-heading"><div><h2>Top channels</h2><p>Reach by platform</p></div></div>
              {([["Instagram","18.4K","7.2%",78,Instagram],["LinkedIn","14.8K","6.4%",64,Linkedin],["YouTube Shorts","9.6K","5.8%",48,Youtube],["X","5.4K","4.9%",30,X]] as [string,string,string,number,typeof Activity][]).map(([name, reach, rate, width, Icon]) => { const I = Icon as typeof Activity; return <div className="channel-stat" key={String(name)}><div className="channel-stat-top"><span><I size={16}/>{name}</span><b>{reach}</b></div><div className="progress-track"><div style={{width: String(width) + "%"}}/></div><small>{rate} engagement</small></div>; })}
            </section>
          </div>
          <div className="hint-card"><TrendingUp size={18}/><span>Instagram leads reach in this sample dataset. Try reusing your strongest short-form topics across channels.</span></div>
        </>}

        {page === "Connections" && <>
          <SectionTitle eyebrow="CHANNEL MANAGEMENT" title="Connect accounts" description="Bring your social channels together. This demo uses sample sign-in only."/>
          <div className="security-banner"><ShieldCheck size={20}/><div><b>Your credentials stay yours.</b><p>Sample authorization only. Never enter a real password; no external platform is contacted and no credentials are stored.</p></div></div>
          <div className="connection-grid">{channels.map(channel => { const Icon = platformIcon(channel.name); return <article className="surface-card connection-card" key={channel.id}><div className="connection-card-top"><span className="platform-mark large"><Icon size={22}/></span><span className={"connection-status " + (channel.connected ? "connected" : "")}><i/>{channel.connected ? "Connected" : "Not connected"}</span></div><h2>{channel.name}</h2><p>{channel.handle}</p><div className="connection-card-bottom"><span>{channel.connected ? "Ready for approved content" : "Connect to prepare content"}</span><button className={"button " + (channel.connected ? "button-outline" : "button-primary")} onClick={() => setModal(channel.id)}>{channel.connected ? "Manage sample link" : "Connect account"}</button></div></article>; })}</div>
          <div className="hint-card"><AlertCircle size={18}/><span>Connections are simulated locally for preview purposes. Publishing and OAuth are not enabled.</span></div>
        </>}
      </div>
      <footer className="footer"><span>© 2026 Social Desk Social Manager</span><span>Sample workspace · Manual approval enabled</span></footer>
    </main>

    {modal && <div className="modal-backdrop" onClick={() => setModal(null)}><div className="modal-card" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-icon"><ShieldCheck size={23}/></div><div className="eyebrow">SAMPLE AUTHORIZATION</div><h2 id="modal-title">Connect {channels.find(c => c.id === modal)?.name}</h2><p>This is a demo sign-in. No real credentials are requested, stored or transmitted, and no external service is contacted.</p><div className="sample-auth-box"><CheckCircle2 size={18}/><span>Sample authorization · local demo only</span></div><button className="button button-primary full-button" onClick={() => { setChannels(current => current.map(c => c.id === modal ? {...c, connected: true} : c)); setModal(null); flash("Sample account connected."); }}>Authorize sample connection</button><button className="button button-ghost full-button" onClick={() => setModal(null)}>Cancel</button>
    </div></div>}
  </div>;
}
