import { useMemo, useState } from "react";

type Screen = "dashboard" | "timeline" | "memory" | "chat" | "systems";
type IconName =
  | "home"
  | "timeline"
  | "brain"
  | "chat"
  | "devices"
  | "mic"
  | "bell"
  | "search"
  | "play"
  | "check"
  | "arrow"
  | "clock"
  | "spark"
  | "calendar"
  | "folder"
  | "terminal"
  | "send"
  | "pause";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    timeline: (
      <>
        <path d="M4 6h16M4 12h10M4 18h16" />
        <circle cx="17" cy="12" r="2" />
      </>
    ),
    brain: (
      <>
        <path d="M9.5 4.5a3 3 0 0 0-5 2.2A3.2 3.2 0 0 0 3 12a3.2 3.2 0 0 0 2 5.8A3 3 0 0 0 10 20V4.5ZM14.5 4.5a3 3 0 0 1 5 2.2A3.2 3.2 0 0 1 21 12a3.2 3.2 0 0 1-2 5.8A3 3 0 0 1 14 20V4.5Z" />
        <path d="M7 9h3M14 14h3" />
      </>
    ),
    chat: <path d="M4 4h16v12H8l-4 4V4Z" />,
    devices: (
      <>
        <rect x="3" y="4" width="13" height="10" rx="1" />
        <path d="M7 19h5M9.5 14v5" />
        <rect x="17" y="8" width="4" height="10" rx="1" />
      </>
    ),
    mic: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
      </>
    ),
    bell: (
      <>
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
        <path d="M10 20h4" />
      </>
    ),
    search: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m15 15 6 6" />
      </>
    ),
    play: <path d="m8 5 11 7-11 7V5Z" />,
    pause: (
      <>
        <path d="M8 5v14M16 5v14" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    spark: (
      <path d="m12 2 1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7L12 2ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1" />
        <path d="M7 3v4M17 3v4M3 10h18" />
      </>
    ),
    folder: <path d="M3 6h7l2 2h9v11H3V6Z" />,
    terminal: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="m7 9 3 3-3 3M12 15h5" />
      </>
    ),
    send: <path d="m3 4 19 8-19 8 4-8-4-8Zm4 8h15" />,
  };
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      {paths[name]}
    </svg>
  );
}

const nav: { id: Screen; label: string; icon: IconName }[] = [
  { id: "dashboard", label: "Control Room", icon: "home" },
  { id: "timeline", label: "Time Stream", icon: "timeline" },
  { id: "memory", label: "Memory Vault", icon: "brain" },
  { id: "chat", label: "Minutes Chat", icon: "chat" },
  { id: "systems", label: "System Link", icon: "devices" },
];

const statuses = ["Idle Observant", "Listening", "Thinking", "Speaking", "Alert", "Critical"];

function WindowCard({
  title,
  action,
  className = "",
  children,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`window-card ${className}`}>
      <header className="window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <h3>{title}</h3>
        {action || <span className="window-code">MM_01</span>}
      </header>
      <div className="window-body">{children}</div>
    </section>
  );
}

function Waveform({ active = false }: { active?: boolean }) {
  return (
    <div
      className={`waveform ${active ? "active" : ""}`}
      aria-label={active ? "Audio active" : "Audio idle"}
    >
      {Array.from({ length: 32 }, (_, i) => (
        <i
          key={i}
          style={{ height: `${8 + ((i * 13) % 29)}px`, animationDelay: `${(i % 8) * -0.09}s` }}
        />
      ))}
    </div>
  );
}

function ClockAvatar({ status, onClick }: { status: string; onClick: () => void }) {
  const critical = status === "Critical";
  return (
    <button
      className={`clock-avatar ${status.toLowerCase().replace(" ", "-")} ${critical ? "critical" : ""}`}
      onClick={onClick}
      aria-label="Cycle assistant expression"
    >
      <span className="clock-crown" />
      <span className="clock-ring">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
        ))}
        <span className="clock-face">
          <span className="brow left" />
          <span className="brow right" />
          <span className="eye left" />
          <span className="eye right" />
          <span className="cheek left" />
          <span className="cheek right" />
          <span className="mouth" />
          <span className="hand hour" />
          <span className="hand minute" />
          <span className="pin" />
        </span>
      </span>
      <span className="clock-feet">
        <i />
        <i />
      </span>
    </button>
  );
}

function ModeSwitch({ mode, setMode }: { mode: string; setMode: (m: string) => void }) {
  return (
    <div className="mode-switch">
      {["Study / Strict", "Work / Flow", "Rest / Chill"].map((m) => (
        <button key={m} className={mode === m ? "selected" : ""} onClick={() => setMode(m)}>
          {m}
        </button>
      ))}
    </div>
  );
}

function Dashboard({ mode, setMode }: { mode: string; setMode: (m: string) => void }) {
  const [statusIndex, setStatusIndex] = useState(0);
  const [wake, setWake] = useState(true);
  const status = statuses[statusIndex];
  return (
    <div className="screen dashboard-screen">
      <div className="page-head">
        <div>
          <p className="eyebrow">TVA CASE 616 • TEMPORAL OPERATIONS</p>
          <h1>Good morning, Alex.</h1>
          <p>Your day is on track. One deadline needs attention.</p>
        </div>
        <ModeSwitch mode={mode} setMode={setMode} />
      </div>

      <div className="dashboard-grid">
        <WindowCard
          title="MINUTES.PRESENCE"
          className="presence-card"
          action={
            <span className={`status-led ${status === "Critical" ? "red" : ""}`}>{status}</span>
          }
        >
          <div className="presence-stage">
            <div className="pixel-cloud cloud-a" />
            <div className="pixel-cloud cloud-b" />
            <div className="avatar-wrap">
              <span className="speech-tag">
                {status === "Idle Observant"
                  ? "FOR ALL TIME. ALWAYS."
                  : status === "Listening"
                    ? "WELL, HEY THERE!"
                    : status === "Thinking"
                      ? "CHECKING THE TIMELINE…"
                      : status === "Speaking"
                        ? "HERE’S WHAT WE’RE GONNA DO."
                        : status === "Alert"
                          ? "WE’VE GOT A VARIANT!"
                          : "THIS BRANCH IS REDLINING!"}
              </span>
              <ClockAvatar
                status={status}
                onClick={() => setStatusIndex((statusIndex + 1) % statuses.length)}
              />
              <span className="avatar-hint">Tap Minutes to change expression</span>
            </div>
            <div className="presence-controls">
              <Waveform active={status === "Listening" || status === "Speaking"} />
              <div className="control-row">
                <button
                  className={`toggle-control ${wake ? "on" : ""}`}
                  onClick={() => setWake(!wake)}
                >
                  <span />
                  <b>“Hey Minutes”</b>
                  <small>{wake ? "ON" : "OFF"}</small>
                </button>
                <button
                  className="mic-button"
                  onClick={() => setStatusIndex(status === "Listening" ? 0 : 1)}
                >
                  <Icon name={status === "Listening" ? "pause" : "mic"} size={22} />
                  {status === "Listening" ? "Listening…" : "Talk to Minutes"}
                </button>
              </div>
            </div>
          </div>
        </WindowCard>

        <div className="side-stack">
          <WindowCard title="NOW.EXE" action={<span className="live-tag">LIVE</span>}>
            <div className="now-block">
              <span className="time">10:00</span>
              <div>
                <b>Deep work · Nova proposal</b>
                <p>34 minutes remaining</p>
              </div>
            </div>
            <div className="progress-track">
              <span style={{ width: "62%" }} />
            </div>
            <div className="mini-stats">
              <span>
                <b>01:26</b> focused
              </span>
              <span>
                <b>4</b> streak
              </span>
              <span>
                <b>87%</b> score
              </span>
            </div>
          </WindowCard>
          <WindowCard title="MINUTES SAYS" className="nudge-card">
            <div className="nudge-icon">
              <Icon name="bell" />
            </div>
            <div>
              <span className="priority">ATTENTION</span>
              <h3>Your tab-hopping is showing.</h3>
              <p>
                You’ve switched contexts 11 times in 8 minutes. Want me to close distractions until
                10:34?
              </p>
              <div className="button-row">
                <button className="primary">Lock it down</button>
                <button className="ghost">Not now</button>
              </div>
            </div>
          </WindowCard>
          <WindowCard title="NEXT ON YOUR LINE">
            <div className="next-list">
              <div>
                <span>10:45</span>
                <i className="dot lime" />
                <p>
                  <b>Mandatory reset</b>
                  <small>10 min · walk away</small>
                </p>
              </div>
              <div>
                <span>11:00</span>
                <i className="dot blue" />
                <p>
                  <b>Team stand-up</b>
                  <small>Google Meet</small>
                </p>
              </div>
              <div>
                <span>12:30</span>
                <i className="dot yellow" />
                <p>
                  <b>Review prototype</b>
                  <small>Deadline today</small>
                </p>
              </div>
            </div>
          </WindowCard>
        </div>
      </div>
    </div>
  );
}

const schedule = [
  { time: "08:30", title: "Morning planning", detail: "Completed · 18m", state: "done" },
  { time: "09:00", title: "Email + admin sweep", detail: "Completed · 42m", state: "done" },
  { time: "10:00", title: "Nova proposal", detail: "In focus · 34m left", state: "now" },
  { time: "10:45", title: "Mandatory reset", detail: "10m · protected break", state: "break" },
  { time: "11:00", title: "Team stand-up", detail: "30m · Google Meet", state: "upcoming" },
  { time: "12:30", title: "Review prototype", detail: "Due today", state: "urgent" },
];

function Timeline({ mode, setMode }: { mode: string; setMode: (m: string) => void }) {
  const [resolved, setResolved] = useState<number[]>([]);
  return (
    <div className="screen">
      <div className="page-head">
        <div>
          <p className="eyebrow">TVA TEMPORAL LOOM • DAY STREAM</p>
          <h1>Time Stream</h1>
          <p>Tuesday’s branch is 73% optimized.</p>
        </div>
        <ModeSwitch mode={mode} setMode={setMode} />
      </div>
      <div className="timeline-layout">
        <WindowCard
          title="TODAY.BRANCH"
          className="stream-card"
          action={<button className="tiny-button">+ Add event</button>}
        >
          <div className="date-strip">
            <button>‹</button>
            <span>
              <small>MON</small>23
            </span>
            <span className="active">
              <small>TUE</small>24
            </span>
            <span>
              <small>WED</small>25
            </span>
            <span>
              <small>THU</small>26
            </span>
            <span>
              <small>FRI</small>27
            </span>
            <button>›</button>
          </div>
          <div className="time-stream">
            <div className="time-now-line">
              <span>NOW 10:11</span>
            </div>
            {schedule.map((item) => (
              <div className={`time-event ${item.state}`} key={item.time}>
                <time>{item.time}</time>
                <span className="stream-node">
                  {item.state === "done" && <Icon name="check" size={13} />}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                {item.state === "now" && <span className="event-badge">CURRENT MISSION</span>}
              </div>
            ))}
          </div>
        </WindowCard>
        <div className="intervention-column">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PROACTIVE FEED</p>
              <h2>Interventions</h2>
            </div>
            <span>3 new</span>
          </div>
          {[
            [
              "Context switch detected",
              "11 jumps between Figma, mail, and your browser. I can hold notifications for 23 minutes.",
              "Lock distractions",
              "alert",
            ],
            [
              "Break moved forward",
              "Your focus usually drops at minute 45. I shifted your reset 10 minutes earlier.",
              "Keep change",
              "tip",
            ],
            [
              "Deadline collision",
              "Prototype review overlaps your energy dip. Moving it to 14:00 improves completion odds.",
              "Optimize day",
              "critical",
            ],
          ].map((n, i) => (
            <article
              className={`intervention ${n[3]} ${resolved.includes(i) ? "resolved" : ""}`}
              key={n[0]}
            >
              <div className="intervention-top">
                <span>
                  <Icon name={n[3] === "critical" ? "bell" : n[3] === "tip" ? "spark" : "clock"} />
                </span>
                <small>
                  {n[3] === "critical" ? "NEEDS DECISION" : i === 0 ? "JUST NOW" : "12 MIN AGO"}
                </small>
              </div>
              <h3>{resolved.includes(i) ? "Handled. Your timeline is updated." : n[0]}</h3>
              <p>{resolved.includes(i) ? "I’ll keep monitoring the branch from here." : n[1]}</p>
              <div className="button-row">
                <button className="primary" onClick={() => setResolved([...resolved, i])}>
                  {resolved.includes(i) ? (
                    <>
                      <Icon name="check" size={14} /> Done
                    </>
                  ) : (
                    n[2]
                  )}
                </button>
                {!resolved.includes(i) && <button className="ghost">Dismiss</button>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const memories = [
  ["WORK PATTERN", "Deep focus drops after 45 minutes", "Observed across 14 sessions", "spark"],
  ["PREFERENCE", "Prefers feedback direct, never padded", "Stated on Apr 12", "chat"],
  ["PROJECT", "Nova launch targets small creative teams", "Updated yesterday", "folder"],
  ["HABIT", "Checks email when a task feels ambiguous", "Observed 8 times this week", "clock"],
  ["QUIRK", "Instrumental music improves writing pace", "Confidence: 88%", "brain"],
];

function Memory() {
  const [query, setQuery] = useState("");
  const filtered = memories.filter((m) =>
    `${m[0]} ${m[1]} ${m[2]}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="screen">
      <div className="page-head">
        <div>
          <p className="eyebrow">TVA ARCHIVES • FILE CABINET 248</p>
          <h1>Memory Vault</h1>
          <p>What Minutes has learned—and what you control.</p>
        </div>
        <div className="search-box">
          <Icon name="search" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your memory…"
          />
          <kbd>⌘ K</kbd>
        </div>
      </div>
      <div className="analytics-grid">
        <WindowCard title="FOCUS.DAT" className="wide-analytics">
          <div className="metric-row">
            <div>
              <span>FOCUS THIS WEEK</span>
              <b>18h 42m</b>
              <small className="up">↑ 12% from last week</small>
            </div>
            <div>
              <span>PEAK WINDOW</span>
              <b>9–11 AM</b>
              <small>82% average focus</small>
            </div>
            <div>
              <span>DISTRACTIONS</span>
              <b>3.8 / hr</b>
              <small className="up">↓ 16% improvement</small>
            </div>
            <div>
              <span>HABIT SCORE</span>
              <b>76 / 100</b>
              <small>8-day consistency</small>
            </div>
          </div>
          <div className="chart-area">
            <div className="y-labels">
              <span>100</span>
              <span>50</span>
              <span>0</span>
            </div>
            <div className="bars">
              {[58, 76, 48, 89, 82, 45, 66].map((h, i) => (
                <div key={i}>
                  <span style={{ height: `${h}%` }} className={i === 3 ? "peak" : ""} />
                  <small>{["M", "T", "W", "T", "F", "S", "S"][i]}</small>
                </div>
              ))}
            </div>
            <div className="peak-label">PEAK</div>
          </div>
        </WindowCard>
        <WindowCard title="MINUTES’ READ" className="insight-feature">
          <span className="insight-stamp">
            <Icon name="spark" /> NEW INSIGHT
          </span>
          <h2>Your best work has a 45-minute rhythm.</h2>
          <p>
            Across the last 14 sessions, quality and pace drop sharply at minute 47. I’ve started
            protecting 10-minute resets before the drop.
          </p>
          <div className="insight-rule">
            <span>Observed</span>
            <b>14 sessions</b>
            <span>Confidence</span>
            <b>92%</b>
          </div>
          <button className="text-button">
            See the evidence <Icon name="arrow" />
          </button>
        </WindowCard>
      </div>
      <div className="memory-title">
        <div>
          <p className="eyebrow">INDEXED KNOWLEDGE</p>
          <h2>Contextual memory log</h2>
        </div>
        <div className="filter-pills">
          <button className="active">All</button>
          <button>Habits</button>
          <button>Preferences</button>
          <button>Projects</button>
        </div>
      </div>
      <div className="memory-list">
        {filtered.map((m) => (
          <article key={m[1]}>
            <span className="memory-icon">
              <Icon name={m[3] as IconName} />
            </span>
            <div>
              <small>{m[0]}</small>
              <h3>{m[1]}</h3>
              <p>{m[2]}</p>
            </div>
            <button aria-label="Open memory">
              <Icon name="arrow" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function ChatOrb({ size = 44 }: { size?: number }) {
  return (
    <span className="orb3d-stage" style={{ width: size, height: size }} aria-hidden="true">
      <span className="orb3d-ring" />
      <span className="orb3d">
        <i className="orb3d-hand hour" />
        <i className="orb3d-hand minute" />
      </span>
      <span className="orb3d-shadow" />
    </span>
  );
}

function ChatScene() {
  const faces = ["front", "back", "right", "left", "top", "bottom"];
  return (
    <div className="chat-scene" aria-hidden="true">
      <div className="scene-cube">
        {faces.map((f) => (
          <i key={f} className={`face ${f}`} />
        ))}
      </div>
      <div className="scene-gyro">
        <i />
        <i />
        <i />
      </div>
      <div className="scene-pill" />
    </div>
  );
}

function TiltCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const [style, setStyle] = useState<React.CSSProperties>({});
  return (
    <div
      className={`${className} tilt-card`}
      style={style}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        setStyle({
          "--ry": `${(x - 0.5) * 7}deg`,
          "--rx": `${(0.5 - y) * 7}deg`,
          "--mx": `${x * 100}%`,
          "--my": `${y * 100}%`,
        } as React.CSSProperties);
      }}
      onMouseLeave={() => setStyle({})}
    >
      {children}
    </div>
  );
}

function Chat() {
  const [openReason, setOpenReason] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  return (
    <div className="screen chat-screen">
      <div className="page-head compact">
        <div>
          <p className="eyebrow">TVA INTERCOM • CHANNEL 07</p>
          <h1>Minutes Chat</h1>
        </div>
        <button className="outline-button">
          <Icon name="clock" /> Transcript history
        </button>
      </div>
      <div className="chat-layout">
        <ChatScene />
        <div className="chat-presence">
          <ChatOrb />
          <div className="presence-copy">
            <b>Minutes</b>
            <span>
              <i /> Online · synced to Time Stream
            </span>
          </div>
          <span className="presence-chip">CH 07</span>
        </div>
        <div className="conversation">
          <div className="day-divider">
            <span>TODAY · 10:06</span>
          </div>
          <div className="message user-message">
            <p>
              Can you clean up my afternoon? I need two solid hours on the Nova deck before the
              client review.
            </p>
            <small>10:06</small>
          </div>
          <div className="message assistant-message">
            <span className="mini-avatar">
              <ChatOrb size={34} />
            </span>
            <div>
              <span className="speaker">MINUTES</span>
              <p>
                Already untangling it. I found a clean two-hour block by moving your internal
                check-in and bundling three small tasks.
              </p>
              <TiltCard className="action-card">
                <header>
                  <Icon name="calendar" />
                  <div>
                    <small>CALENDAR ACTION</small>
                    <b>Afternoon rebuilt</b>
                  </div>
                  <span>READY</span>
                </header>
                <div className="calendar-change">
                  <del>1:30 Internal check-in</del>
                  <span>→</span>
                  <ins>4:15 Internal check-in</ins>
                </div>
                <div className="focus-confirm">
                  <span>2:00–4:00 PM</span>
                  <b>Nova deck · protected focus</b>
                </div>
                <div className="button-row">
                  <button className="primary">
                    <Icon name="check" size={15} /> Confirm changes
                  </button>
                  <button className="ghost">Edit plan</button>
                </div>
              </TiltCard>
              <button className="reason-toggle" onClick={() => setOpenReason(!openReason)}>
                <span>
                  <Icon name="brain" /> How I worked this out
                </span>
                <span>{openReason ? "−" : "+"}</span>
              </button>
              {openReason && (
                <div className="reasoning">
                  <div>
                    <span>01</span>
                    <p>
                      <b>OBSERVE</b>Found a movable check-in and three tasks under 15 minutes.
                    </p>
                  </div>
                  <div>
                    <span>02</span>
                    <p>
                      <b>DECIDE</b>Protected your 2–4 PM peak and bundled shallow work.
                    </p>
                  </div>
                  <div>
                    <span>03</span>
                    <p>
                      <b>EXECUTE</b>Drafted calendar changes. Waiting for approval.
                    </p>
                  </div>
                </div>
              )}
              <div className="voice-playback">
                <button>
                  <Icon name="play" />
                </button>
                <Waveform />
                <span>0:18</span>
              </div>
            </div>
          </div>
          {messages.map((m, i) => (
            <div className="message user-message" key={i}>
              <p>{m}</p>
              <small>Just now</small>
            </div>
          ))}
        </div>
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            if (message.trim()) {
              setMessages([...messages, message]);
              setMessage("");
            }
          }}
        >
          <button type="button" className="attach">
            +
          </button>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask Minutes to plan, find, or do something…"
          />
          <button type="button" className="composer-mic">
            <Icon name="mic" />
          </button>
          <button className="send" aria-label="Send message">
            <Icon name="send" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Systems() {
  const [running, setRunning] = useState<string[]>([]);
  const [connected, setConnected] = useState(["Calendar", "Todoist", "Slack"]);
  const tools: [string, string, IconName][] = [
    ["Launch focus suite", "Open Figma, Notion & Arc", "play"],
    ["Tidy Downloads", "Sort 38 files by project", "folder"],
    ["Daily backup", "Run backup_workspace.sh", "terminal"],
    ["Send focus status", "Pause Slack notifications", "bell"],
  ];
  return (
    <div className="screen">
      <div className="page-head">
        <div>
          <p className="eyebrow">TVA FIELD SYSTEMS • ALL BRANCHES NOMINAL</p>
          <h1>System Link</h1>
          <p>Devices, tools, and services under Minutes’ watch.</p>
        </div>
        <button className="primary big">
          <Icon name="spark" /> New automation
        </button>
      </div>
      <WindowCard
        title="DEVICE.FLEET"
        className="device-window"
        action={<span className="live-tag">3 ONLINE</span>}
      >
        <div className="device-grid">
          {[
            ["MacBook Pro", "This device · Active now", "mac", "92%"],
            ["Windows Studio", "Synced 2 min ago", "desktop", "Online"],
            ["Alex’s Phone", "Synced just now", "phone", "78%"],
            ["Watch", "Focus status shared", "watch", "64%"],
          ].map((d, i) => (
            <article key={d[0]}>
              <div className={`device-illustration ${d[2]}`}>
                <span />
              </div>
              <div>
                <i className="online-dot" />
                <h3>{d[0]}</h3>
                <p>{d[1]}</p>
              </div>
              <b>{d[3]}</b>
              {i === 0 && <span className="current-tag">CURRENT</span>}
            </article>
          ))}
        </div>
      </WindowCard>
      <div className="systems-grid">
        <WindowCard title="QUICK.RUN">
          <div className="tool-list">
            {tools.map((t) => (
              <button
                key={t[0]}
                onClick={() =>
                  setRunning(
                    running.includes(t[0]) ? running.filter((x) => x !== t[0]) : [...running, t[0]],
                  )
                }
              >
                <span>
                  <Icon name={running.includes(t[0]) ? "check" : t[2]} />
                </span>
                <div>
                  <b>{t[0]}</b>
                  <small>{running.includes(t[0]) ? "Complete · just now" : t[1]}</small>
                </div>
                <i>{running.includes(t[0]) ? "DONE" : "RUN"}</i>
              </button>
            ))}
          </div>
        </WindowCard>
        <WindowCard title="CONNECTED.SERVICES">
          <div className="service-list">
            {[
              ["Calendar", "CAL", "#ee523f"],
              ["Todoist", "TD", "#dd3c38"],
              ["Slack", "SL", "#7252a3"],
              ["Notion", "NO", "#262421"],
            ].map((s) => {
              const on = connected.includes(s[0]);
              return (
                <div key={s[0]}>
                  <span style={{ background: s[2] }}>{s[1]}</span>
                  <div>
                    <b>{s[0]}</b>
                    <small>{on ? "Connected & syncing" : "Not connected"}</small>
                  </div>
                  <button
                    className={`switch ${on ? "on" : ""}`}
                    onClick={() =>
                      setConnected(on ? connected.filter((x) => x !== s[0]) : [...connected, s[0]])
                    }
                  >
                    <i />
                  </button>
                </div>
              );
            })}
          </div>
        </WindowCard>
        <WindowCard title="AUTOMATIONS.LOG">
          <div className="automation-log">
            <div>
              <span>09:00</span>
              <i className="success" />
              <p>
                <b>Morning workspace opened</b>
                <small>6 actions completed</small>
              </p>
            </div>
            <div>
              <span>09:56</span>
              <i className="success" />
              <p>
                <b>Focus status dispatched</b>
                <small>Slack · macOS</small>
              </p>
            </div>
            <div>
              <span>10:01</span>
              <i className="pending" />
              <p>
                <b>Downloads organizer</b>
                <small>Waiting for approval</small>
              </p>
              <button>Review</button>
            </div>
            <div>
              <span>18:00</span>
              <i />
              <p>
                <b>Daily backup</b>
                <small>Scheduled</small>
              </p>
            </div>
          </div>
        </WindowCard>
        <WindowCard title="MINUTES’ ACCESS" className="access-card">
          <div className="access-level">
            <span>CONTROL LEVEL</span>
            <b>Supervised</b>
            <p>Minutes can prepare actions but asks before making consequential changes.</p>
          </div>
          <div className="access-meter">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <button className="outline-button">
            Manage permissions <Icon name="arrow" />
          </button>
        </WindowCard>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [mode, setMode] = useState("Study / Strict");
  const [alerts, setAlerts] = useState(2);
  const title = useMemo(() => nav.find((n) => n.id === screen)?.label, [screen]);
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setScreen("dashboard")} aria-label="Minutes home">
          <span className="brand-clock">
            <i />
            <b />
          </span>
          <span>
            MINUTES<small>PERSONAL COMPANION</small>
          </span>
        </button>
        <nav>
          {nav.map((n) => (
            <button
              key={n.id}
              className={screen === n.id ? "active" : ""}
              onClick={() => setScreen(n.id)}
              title={n.label}
            >
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {n.id === "timeline" && <i className="nav-count">3</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="focus-chip">
            <span className="pulse-dot" />
            <div>
              <small>ACTIVE MODE</small>
              <b>{mode}</b>
            </div>
          </div>
          <button className="profile">
            <span>AR</span>
            <div>
              <b>Alex Rivera</b>
              <small>Timeline stable</small>
            </div>
            <Icon name="arrow" />
          </button>
        </div>
      </aside>
      <main>
        <header className="topbar">
          <div className="mobile-brand">
            <span className="brand-clock">
              <i />
              <b />
            </span>
            <b>MINUTES</b>
          </div>
          <span className="crumb">
            MINUTES / <b>{title}</b>
          </span>
          <div className="top-actions">
            <button onClick={() => setAlerts(0)} aria-label="Notifications">
              <Icon name="bell" />
              {alerts > 0 && <i>{alerts}</i>}
            </button>
            <div className="system-time">
              <span className="pulse-dot" />
              10:11 AM
            </div>
          </div>
        </header>
        <div className="mobile-nav">
          {nav.map((n) => (
            <button
              key={n.id}
              className={screen === n.id ? "active" : ""}
              onClick={() => setScreen(n.id)}
            >
              <Icon name={n.icon} />
              <span>{n.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>
        {screen === "dashboard" && <Dashboard mode={mode} setMode={setMode} />}
        {screen === "timeline" && <Timeline mode={mode} setMode={setMode} />}
        {screen === "memory" && <Memory />}
        {screen === "chat" && <Chat />}
        {screen === "systems" && <Systems />}
      </main>
    </div>
  );
}
