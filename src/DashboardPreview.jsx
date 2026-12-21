import { useEffect, useRef, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, CalendarDays,
  Check, ChevronDown, CircleHelp, Clock3, FileText, Globe2, Image,
  LayoutDashboard, MapPin, MessageSquare, MoreHorizontal, Plus, Search,
  Settings, Sparkles, Star, Store, Tags, WandSparkles, X,
} from "lucide-react";
import "./DashboardPreview.css";

const navigation = [
  ["Overview", LayoutDashboard], ["Business Profiles", Store], ["Locations", MapPin],
  ["Analytics", BarChart3], ["Posts", FileText], ["Reviews", MessageSquare],
  ["Photos", Image], ["AI Content Studio", Sparkles], ["Calendar", CalendarDays],
  ["Services", Tags], ["Settings", Settings], ["SEO & Reports", Activity], ["Attributes", Check],
];

const replies = [
  "Thank you for taking the time to share your feedback. We're glad you had a positive experience and hope to welcome you again soon!",
  "We really appreciate your kind words. It means a lot to our team, and we look forward to seeing you again.",
  "Thanks so much for your review! We're happy to hear things went well and appreciate your support.",
];

const captions = [
  "A little inspiration for your day ✨ Stop by and discover what’s new. Our team is ready to help you find just what you’re looking for.",
  "Good things are happening here. Visit us this week, explore our latest offerings, and let us help make your day a little brighter.",
  "Your next favorite might be closer than you think. Come say hello and explore the latest from our team!",
];

function AnimatedMetric({ value, active }) {
  const target = Number(String(value).replaceAll(",", ""));
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(target); return; }
    let frame;
    const start = performance.now();
    const duration = 1250;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setShown(Math.round(target * (1 - Math.pow(1 - progress, 4))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);
  return <>{(active ? shown : target).toLocaleString("en-US")}</>;
}

function Overview({ onOpen, entered }) {
  return <>
    <div className="dp-title-row"><div><div className="dp-kicker">THURSDAY, MAY 22, 2025</div><h3>Good morning, Alex <span>☀️</span></h3><p>Here’s what’s happening with your business today.</p></div><button className="dp-primary" onClick={() => onOpen("AI Content Studio")}><Plus size={16}/> Create post</button></div>
    <div className="dp-connect"><span className="dp-google">G</span><div><strong>Google account connected</strong><small>Sample Workspace · 2 locations synced</small></div><span className="dp-connected"><i/> Connected</span></div>
    <div className="dp-stats">
      {[["Profile views","2,480","12.8%",true],["Search interactions","864","8.2%",true],["Customer actions","317","3.4%",true],["Post drafts","3","1 needs review",false]].map(([label,value,change,up])=><article className="dp-stat" key={label}><span>{label}</span><strong><AnimatedMetric value={value} active={entered}/></strong><small className={up?"dp-up":"dp-neutral"}>{up?<ArrowUpRight size={13}/>:<Clock3 size={13}/>} {change}{up?" vs. last month":""}</small></article>)}
    </div>
    <div className="dp-overview-grid"><article className="dp-card dp-location-card"><div className="dp-card-head"><div><h4>Business locations</h4><p>Your connected locations at a glance</p></div><button className="dp-link" onClick={() => onOpen("Locations")}>View all <ArrowUpRight size={14}/></button></div>{[["Oak & Ember Café","Brooklyn, NY","OE","4.8","128 reviews"],["Oak & Ember Café","Queens, NY","OE","4.7","86 reviews"]].map(([name,place,initials,rating,count])=><div className="dp-location" key={place}><div className="dp-location-mark">{initials}</div><div className="dp-location-name"><strong>{name}</strong><small><MapPin size={12}/>{place}</small></div><span className="dp-rating"><Star size={13} fill="currentColor"/>{rating}</span><small className="dp-count">{count}</small><MoreHorizontal size={18} className="dp-muted"/></div>)}</article>
    <article className="dp-card dp-activity-card"><div className="dp-card-head"><div><h4>Recent activity</h4><p>Latest updates from your workspace</p></div><button aria-label="More activity"><MoreHorizontal size={18}/></button></div>{[["Review reply drafted","Oak & Ember · Brooklyn","12 min ago","review"],["Post scheduled","Weekend brunch special","1 hour ago","post"],["Profile synced","Oak & Ember · Queens","3 hours ago","sync"]].map(([title,detail,time,type])=><div className="dp-activity" key={title}><span className={`dp-activity-icon ${type}`} >{type==="review"?<MessageSquare size={15}/>:type==="post"?<CalendarDays size={15}/>:<Check size={15}/>}</span><div><strong>{title}</strong><small>{detail}</small></div><time>{time}</time></div>)}</article></div>
    <div className="dp-quick"><div><span className="dp-quick-icon"><Sparkles size={17}/></span><div><strong>Make your next update stand out</strong><small>Draft a fresh business post with a little help from AI.</small></div></div><button className="dp-secondary" onClick={() => onOpen("AI Content Studio")}>Open Content Studio <ArrowUpRight size={14}/></button></div>
  </>;
}

function Reviews({ replyIndex, setReplyIndex }) {
  return <><div className="dp-view-heading"><div><h3>Reviews</h3><p>Recent customer feedback across your locations.</p></div><button className="dp-secondary" onClick={() => setReplyIndex(replyIndex+1)}><WandSparkles size={15}/> Generate sample reply</button></div><div className="dp-review-list">{[["JM","Jamie M.","Oak & Ember · Brooklyn","5","The coffee was wonderful and the staff made us feel right at home. Will definitely be back!","2 days ago"],["RT","Riley T.","Oak & Ember · Queens","4","Lovely atmosphere and a great brunch menu. The team was so welcoming.","4 days ago"],["AK","Alex K.","Oak & Ember · Brooklyn","5","A neighborhood favorite. Consistently good food and genuinely kind service.","1 week ago"]].map(([initials,name,location,rating,review,time],i)=><article className="dp-card dp-review" key={name}><div className="dp-review-top"><span className="dp-avatar">{initials}</span><div className="dp-review-author"><strong>{name}</strong><small>{location}</small></div><time>{time}</time><button aria-label="Review options"><MoreHorizontal size={18}/></button></div><div className="dp-stars">{Array.from({length:5},(_,n)=><Star key={n} size={14} fill={n<Number(rating)?"currentColor":"none"}/>)}</div><p className="dp-review-copy">{review}</p><div className="dp-ai-reply"><strong><Sparkles size={14}/> Suggested reply <span>AI draft · Review before sending</span></strong><p>{replies[(replyIndex+i)%replies.length]}</p><button className="dp-link" onClick={() => setReplyIndex(replyIndex+1)}>Try another draft <ArrowUpRight size={13}/></button></div></article>)}</div></>;
}

function Studio({ captionIndex, setCaptionIndex, category, setCategory }) {
  return <><div className="dp-view-heading"><div><h3>AI Content Studio</h3><p>Create a post draft for your business profile.</p></div><span className="dp-demo-chip"><Sparkles size={13}/> Interactive demo</span></div><div className="dp-studio-grid"><article className="dp-card dp-studio-form"><label>Business location<select defaultValue="Brooklyn"><option value="Brooklyn">Oak & Ember Café · Brooklyn</option><option>Oak & Ember Café · Queens</option></select></label><label>Post category<select value={category} onChange={e=>setCategory(e.target.value)}><option>What’s new</option><option>Event</option><option>Offer</option><option>Product update</option></select></label><label>What would you like to share?<textarea defaultValue="A warm, welcoming spot for coffee and brunch" rows="4"/></label><button className="dp-primary dp-generate" onClick={()=>setCaptionIndex(captionIndex+1)}><WandSparkles size={16}/> Generate caption</button><small className="dp-form-note">Demo content is illustrative. Review drafts before publishing.</small></article><article className="dp-card dp-caption-card"><div className="dp-caption-head"><span><Sparkles size={15}/> AI caption preview</span><span className="dp-draft">DRAFT</span></div><div className="dp-post-preview"><div className="dp-post-brand"><span className="dp-location-mark">OE</span><div><strong>Oak & Ember Café</strong><small>Google Business Profile · {category}</small></div></div><p>{captions[captionIndex%captions.length]}</p><div className="dp-post-meta"><Globe2 size={14}/> Public post <span>·</span> Sample preview</div></div><div className="dp-caption-actions"><button className="dp-secondary" onClick={()=>setCaptionIndex(captionIndex+1)}>Regenerate</button><button className="dp-primary" onClick={()=>setCaptionIndex(captionIndex+1)}><Check size={15}/> Save draft</button></div></article></div></>;
}

function Analytics({ range, setRange, entered }) {
  const path = range === "7 days" ? "M0 76 C26 64 39 73 64 50 S104 66 132 43 171 51 198 32 229 38 260 18 294 33 320 8" : range === "90 days" ? "M0 68 C28 82 43 39 71 52 S112 27 137 48 174 17 201 34 232 12 260 26 297 13 320 8" : "M0 72 C25 54 43 67 65 45 S105 53 129 34 166 48 194 25 231 35 257 16 292 25 320 7";
  return <><div className="dp-view-heading"><div><h3>Performance overview</h3><p>Understand how customers find and interact with your business.</p></div><label className="dp-range">{range}<ChevronDown size={14}/><select aria-label="Select date range" value={range} onChange={e=>setRange(e.target.value)}><option>7 days</option><option>30 days</option><option>90 days</option></select></label></div><div className="dp-stats dp-analytics-stats">{[["Profile views","2,480","12.8%",true],["Search interactions","864","8.2%",true],["Customer actions","317","3.4%",true]].map(([label,value,change])=><article className="dp-stat" key={label}><span>{label}<CircleHelp size={13}/></span><strong><AnimatedMetric value={value} active={entered}/></strong><small className="dp-up"><ArrowUpRight size={13}/>{change} vs. prior period</small></article>)}</div><article className="dp-card dp-chart-card"><div className="dp-card-head"><div><h4>Customer interactions</h4><p>Illustrative sample activity · {range}</p></div><button aria-label="Chart options"><MoreHorizontal size={18}/></button></div><div className="dp-chart-legend"><span><i className="views-dot"/>Profile views</span><span><i className="search-dot"/>Search interactions</span></div><div className="dp-chart"><div className="dp-ylabels"><span>3k</span><span>2k</span><span>1k</span><span>0</span></div><div className="dp-plot"><div className="dp-gridlines"><i/><i/><i/><i/></div><svg viewBox="0 0 320 100" preserveAspectRatio="none" aria-label="Illustrative profile views chart"><defs><linearGradient id="dpFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6878ed" stopOpacity=".2"/><stop offset="100%" stopColor="#6878ed" stopOpacity="0"/></linearGradient></defs><path d={`${path} L320 100 L0 100 Z`} fill="url(#dpFill)"/><path d={path} fill="none" stroke="#6576e9" strokeWidth="2.4" vectorEffect="non-scaling-stroke" className="dp-chart-line" pathLength={1}/><path d="M0 84 C25 73 42 79 65 65 S102 71 130 56 164 62 194 47 228 55 258 37 292 46 320 31" fill="none" stroke="#b28ae9" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" className="dp-chart-line dp-chart-line-alt" pathLength={1}/></svg><div className="dp-xlabels"><span>May 01</span><span>May 08</span><span>May 15</span><span>May 22</span><span>May 30</span></div></div></div><div className="dp-chart-foot"><span>Sample data for demonstration purposes</span><span><ArrowDownRight size={13}/> Metrics vary by profile</span></div></article></>;
}

function Seo() {
  const checks = [["Business information","Complete","good"],["Website mobile readiness","Review suggested","warn"],["Page title and description","Present","good"],["Local contact details","Check consistency","warn"]];
  return <><div className="dp-view-heading"><div><h3>SEO & Reports</h3><p>A sample overview of website health and local search readiness.</p></div><button className="dp-secondary"><FileText size={15}/> Preview report</button></div><div className="dp-seo-grid"><article className="dp-card dp-seo-score"><div className="dp-card-head"><div><h4>Website health</h4><p>Illustrative audit snapshot</p></div><span className="dp-demo-chip">SAMPLE</span></div><div className="dp-score"><div className="dp-score-ring"><strong>82</strong><small>/ 100</small></div><div><strong>Good foundation</strong><p>A few areas may benefit from a closer look.</p></div></div><div className="dp-seo-checks">{checks.map(([title,status,type])=><div key={title}><span className={`dp-check-icon ${type}`}>{type==="good"?<Check size={13}/>:<Search size={13}/>}</span><span>{title}</span><small className={type}>{status}</small></div>)}</div></article><div className="dp-seo-side"><article className="dp-card dp-suggestions"><div className="dp-card-head"><div><h4>Improvement suggestions</h4><p>Example items to review</p></div><Sparkles size={16} className="dp-purple"/></div>{[["01","Review mobile page speed","Check image sizes and page loading on mobile devices."],["02","Verify business details","Keep contact information consistent across your website."],["03","Refresh page metadata","Ensure key pages have descriptive titles and summaries."]].map(([n,title,desc])=><div className="dp-suggestion" key={n}><span>{n}</span><div><strong>{title}</strong><small>{desc}</small></div></div>)}</article><article className="dp-card dp-report"><span className="dp-report-icon"><FileText size={18}/></span><div><span className="dp-kicker">MONTHLY REPORT PREVIEW</span><strong>Business snapshot · May 2025</strong><small>Sample report · 4 sections</small></div><button aria-label="Open report preview"><ArrowUpRight size={16}/></button></article></div></div><p className="dp-seo-note">Sample audit information for demonstration only. It does not represent an actual website audit or promise search ranking changes.</p></>;
}

function SimpleModule({ title, onOpen }) {
  const info = title === "Business Profiles" ? ["Google account connection","Connected · Sample Workspace","Manage profiles and connection details."] : title === "Locations" ? ["Connected locations","2 sample locations","Review profile status and location details."] : title === "Posts" ? ["Post drafts","3 sample drafts","Review and organize your business post drafts."] : title === "Photos" ? ["Photo library","12 sample photos","Browse a demonstration of organized business photos."] : title === "Calendar" ? ["Upcoming posts","2 scheduled examples","Plan business updates with a simple content calendar."] : title === "Services" ? ["Services","6 sample services","Organize the services displayed on your profile."] : title === "Attributes" ? ["Business attributes","8 sample attributes","Preview amenities and profile details."] : ["Workspace settings","Sample preferences","Manage notification and workspace preferences in this demo."];
  return <><div className="dp-view-heading"><div><h3>{title}</h3><p>Explore a sample view of the {title.toLowerCase()} workspace.</p></div>{title==="Posts"&&<button className="dp-primary" onClick={()=>onOpen("AI Content Studio")}><Plus size={15}/> New post</button>}</div><article className="dp-card dp-simple-module"><span className="dp-simple-icon"><Store size={19}/></span><div><span className="dp-kicker">SAMPLE WORKSPACE</span><h4>{info[0]}</h4><p>{info[2]}</p></div><span className="dp-connected"><i/>{info[1]}</span></article><article className="dp-card dp-module-note"><Sparkles size={17}/><div><strong>Interactive product preview</strong><p>This browser demo uses fictional sample data and is not connected to a live Google account.</p></div></article></>;
}

export default function DashboardPreview() {
  const [active, setActive] = useState("Overview");
  const [replyIndex, setReplyIndex] = useState(0);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [category, setCategory] = useState("What’s new");
  const [range, setRange] = useState("30 days");
  const [notice, setNotice] = useState(false);
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setEntered(true); observer.disconnect(); }
    }, { threshold: 0.18 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  function open(title) { setActive(title); }
  function content() {
    if(active==="Overview") return <Overview onOpen={open} entered={entered}/>;
    if(active==="Reviews") return <Reviews replyIndex={replyIndex} setReplyIndex={setReplyIndex}/>;
    if(active==="AI Content Studio") return <Studio captionIndex={captionIndex} setCaptionIndex={setCaptionIndex} category={category} setCategory={setCategory}/>;
    if(active==="Analytics") return <Analytics range={range} setRange={setRange} entered={entered}/>;
    if(active==="SEO & Reports") return <Seo/>;
    return <SimpleModule title={active} onOpen={open}/>;
  }
  return <section ref={sectionRef} className={`dashboard-preview${entered ? " dp-ready" : ""}`} id="dashboard-preview"><div className="dp-section-head"><span className="dp-eyebrow"><span/> A CLOSER LOOK AT GMBOT AI</span><h2>Your business, in one clear view.</h2><p>Explore a hands-on preview of the workspace built to make everyday business management simpler.</p></div><div className="dp-browser"><div className="dp-browser-bar"><div className="dp-window-dots"><i/><i/><i/></div><div className="dp-address"><span>⌑</span> app.gmbot.ai <span className="dp-secure">· Demo workspace</span></div><button aria-label="More browser options"><MoreHorizontal size={17}/></button></div><div className="dp-app"><aside className="dp-sidebar"><a href="#dashboard-preview" className="dp-brand"><span className="dp-brand-mark">G</span><strong>gmbot<span>.</span></strong></a><div className="dp-workspace"><div className="dp-workspace-mark">OE</div><div><strong>Oak & Ember</strong><small>Sample workspace</small></div><ChevronDown size={14}/></div><div className="dp-nav-label">WORKSPACE</div><nav>{navigation.map(([name,Icon])=><button key={name} className={`dp-nav-item ${active===name?"active":""}`} onClick={()=>setActive(name)}><Icon size={16}/><span>{name}</span>{name==="Reviews"&&<i className="dp-nav-count">4</i>}</button>)}</nav><div className="dp-sidebar-bottom"><button className="dp-nav-item" onClick={()=>setNotice(!notice)}><CircleHelp size={16}/><span>Help center</span></button><div className="dp-user"><span>AM</span><div><strong>Alex Morgan</strong><small>Demo account</small></div><MoreHorizontal size={16}/></div></div></aside><main className="dp-main"><header className="dp-topbar"><div className="dp-mobile-brand"><span className="dp-brand-mark">G</span><strong>gmbot<span>.</span></strong></div><div className="dp-breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div><div className="dp-top-actions"><button className="dp-search" aria-label="Search"><Search size={15}/><span>Search</span><kbd>⌘ K</kbd></button><button className="dp-notification" aria-label="Notifications" onClick={()=>setNotice(!notice)}><Bell size={17}/><i/></button><span className="dp-user-avatar">AM</span></div></header><div className="dp-content" key={active}>{content()}</div><div className="dp-demo-footer"><span><i/> Illustrative demo</span><span>Sample workspace · Not connected to live business data</span></div></main></div>{notice&&<div className="dp-toast" role="status"><Check size={15}/>{active==="Overview"?"You're all caught up in this demo.":"Demo interaction complete."}<button onClick={()=>setNotice(false)} aria-label="Dismiss"><X size={14}/></button></div>}</div><div className="dp-bottom-note"><span><Sparkles size={15}/></span><p>Everything shown here is illustrative sample data, designed to let you explore the GMBot experience.</p></div></section>;
}
