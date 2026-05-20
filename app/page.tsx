'use client';

import { useMemo, useState } from 'react';
import { BookOpen, CalendarDays, CheckCircle2, Download, Globe2, HeartHandshake, MonitorPlay, UsersRound } from 'lucide-react';

const resources = [
  ['Guide', 'Family Activity Handbook', 'Practical activity cards for families and facilitators.'],
  ['Toolkit', 'Replication Toolkit', 'Steps for municipalities, clubs and sport organisations.'],
  ['Checklist', 'Accessibility Checklist', 'Inclusive event and activity planning guidance.'],
  ['Template', 'Participant Feedback Survey', 'Evaluation questions for family sport activities.'],
];

const hubCards = [
  ['Knowledge Library', 'Open-access guides, toolkits, reports, templates, videos and good-practice materials for inclusive family sport.', BookOpen],
  ['Family Activity Tools', 'Simple activity ideas and adaptations for different ages, abilities, spaces and equipment levels.', HeartHandshake],
  ['For Organisations', 'Replication guidance for municipalities, sport federations, clubs, schools and community organisations.', UsersRound],
  ['Online Learning', 'Expert sessions, recordings, webinars and Q&A materials available before and after the festival.', MonitorPlay],
  ['Impact & Evaluation', 'Participation indicators, digital engagement data, feedback and post-event learning results.', CheckCircle2],
  ['Multilingual Access', 'A structure prepared for accessible content, plain language and multilingual project materials.', Globe2],
];

function generateActivity(age: string, setting: string, time: string, goal: string) {
  const duration = time || '20 minutes';
  const intro = goal === 'calm'
    ? 'A low-pressure family movement session focused on breathing, balance and shared attention.'
    : goal === 'teamwork'
      ? 'A cooperative family challenge where the result depends on communication, encouragement and shared roles.'
      : goal === 'active'
        ? 'A playful high-energy movement circuit designed to get everyone moving safely.'
        : 'A flexible family activity that combines movement, play and simple reflection.';
  return {
    title: goal === 'teamwork' ? 'Family Relay Mission' : goal === 'calm' ? 'Move & Breathe Together' : goal === 'active' ? 'Home & Heart Movement Circuit' : 'Family Play Challenge',
    intro,
    steps: [
      `Set up a safe ${setting || 'indoor or outdoor'} space and agree on a ${duration} family activity window.`,
      age === 'mixed' ? 'Give each generation a role: leader, timekeeper, encourager or route designer.' : 'Let children choose the first movement so they feel ownership from the start.',
      'Complete 3 short rounds: warm-up, main challenge and cool-down reflection.',
      'End with one question: what made the activity easier, more fun or more inclusive?'
    ],
    adapt: 'Make it easier by reducing speed and distance. Make it harder by adding teamwork rules, balance tasks or memory elements.'
  };
}

export default function Page() {
  const [age, setAge] = useState('mixed');
  const [setting, setSetting] = useState('outdoor');
  const [time, setTime] = useState('20 minutes');
  const [goal, setGoal] = useState('teamwork');
  const activity = useMemo(() => generateActivity(age, setting, time, goal), [age, setting, time, goal]);

  return (
    <main>
      <header className="topbar">
        <div className="container nav">
          <a href="#top" aria-label="Home & Heart Digital Knowledge Hub"><img src="/visuals/home-heart-logo.png" alt="Home & Heart European Family Festival logo" /></a>
          <nav className="navlinks" aria-label="Main navigation">
            <a href="#library">Library</a>
            <a href="#tools">Activity tools</a>
            <a href="#organisations">For organisations</a>
            <a href="#festival">Festival</a>
            <a href="#impact">Impact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="container hero-grid">
          <div>
            <span className="kicker">Home & Heart Digital Knowledge Hub</span>
            <h1>Inclusive family sport resources in one place.</h1>
            <p className="lead">An open digital platform helping families, municipalities, sport organisations and partners access practical resources, activity tools, learning materials and replication guidance.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#library"><BookOpen size={18}/> Explore resources</a>
              <a className="btn secondary" href="#tools"><HeartHandshake size={18}/> Try activity tool</a>
              <a className="btn secondary" href="#festival"><CalendarDays size={18}/> Festival information</a>
            </div>
            <div className="visual-strip" aria-hidden="true" />
          </div>
          <div className="hero-card">
            <img className="logo-big" src="/visuals/home-heart-logo.png" alt="Home & Heart identity" />
            <div className="stats">
              <div className="stat"><b>2,000</b><span>families reached</span></div>
              <div className="stat"><b>1,000</b><span>online families</span></div>
              <div className="stat"><b>5+</b><span>replications target</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>The Hub is the central platform.</h2>
              <p className="intro">The festival is presented as one highlighted project activity, while the wider purpose of the website is long-term learning, digital participation and replication.</p>
            </div>
          </div>
          <div className="grid">
            {hubCards.map(([title, text, Icon]: any) => <article className="card" key={title}><div className="icon"><Icon size={24}/></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="library" className="section">
        <div className="container">
          <h2>Knowledge Library</h2>
          <p className="intro">A structured resource area for project outputs, practical materials and future downloadable files.</p>
          <div className="library" style={{marginTop: 24}}>
            {resources.map(([type, title, text]) => <article className="card resource" key={title}><span className="badge">{type}</span><h3>{title}</h3><p>{text}</p><p style={{marginTop:14}}><Download size={16}/> Coming soon</p></article>)}
          </div>
        </div>
      </section>

      <section id="tools" className="section alt">
        <div className="container tool">
          <div className="panel">
            <h3>Family Activity Generator</h3>
            <p>Generate a practical family movement idea based on age group, setting, available time and activity goal. This gives the Hub an interactive function beyond a normal information website.</p>
            <div className="formgrid">
              <select value={age} onChange={e => setAge(e.target.value)} aria-label="Age group"><option value="mixed">Mixed generations</option><option value="children">Children 4-10</option><option value="teens">Teenagers</option></select>
              <select value={setting} onChange={e => setSetting(e.target.value)} aria-label="Setting"><option value="outdoor">Outdoor</option><option value="indoor">Indoor</option><option value="small indoor">Small indoor space</option></select>
              <select value={time} onChange={e => setTime(e.target.value)} aria-label="Time"><option>10 minutes</option><option>20 minutes</option><option>30 minutes</option></select>
              <select value={goal} onChange={e => setGoal(e.target.value)} aria-label="Goal"><option value="teamwork">Teamwork</option><option value="active">Active movement</option><option value="calm">Calm wellbeing</option><option value="play">Play</option></select>
            </div>
          </div>
          <div className="result">
            <span className="badge">Generated activity</span>
            <h3>{activity.title}</h3>
            <p>{activity.intro}</p>
            <ul>{activity.steps.map(step => <li key={step}>{step}</li>)}</ul>
            <p><strong>Adaptation:</strong> {activity.adapt}</p>
          </div>
        </div>
      </section>

      <section id="organisations" className="section">
        <div className="container">
          <h2>For organisations</h2>
          <p className="intro">This area supports municipalities, sport federations, clubs, schools and NGOs that want to adapt the Home & Heart model locally.</p>
          <div className="grid" style={{marginTop:24}}>
            <article className="card"><span className="badge">Checklist</span><h3>Plan your family sport activity</h3><p>Define the target group, venue, accessibility measures, communication channels, facilitators and evaluation approach.</p></article>
            <article className="card"><span className="badge">Good practice</span><h3>Partner contributions</h3><p>Space for European partners to share national examples, methods and family engagement practices.</p></article>
            <article className="card"><span className="badge">Replication</span><h3>Local adaptation pathway</h3><p>Use the Hub resources to design small-scale community sport days or integrate family activities into existing events.</p></article>
          </div>
        </div>
      </section>

      <section id="festival" className="section alt">
        <div className="container festival">
          <div className="festival-logo">
            <img src="/visuals/home-heart-logo.png" alt="Home & Heart European Family Festival logo" />
          </div>
          <div className="card">
            <span className="badge">Featured project event</span>
            <h2 style={{marginTop: 14}}>European Family Festival</h2>
            <p className="intro">A large-scale, inclusive family event combining sport, education and cultural exchange to promote active lifestyles, social inclusion, intergenerational cooperation and shared European values.</p>
            <div className="details">
              <div className="detail"><strong>Date</strong>22 August 2026</div>
              <div className="detail"><strong>Place</strong>Uzvaras Parks, Riga, Latvia</div>
              <div className="detail"><strong>Programme</strong>Coming soon</div>
              <div className="detail"><strong>Livestream</strong>Link not available yet</div>
            </div>
          </div>
        </div>
      </section>

      <section id="impact" className="section">
        <div className="container">
          <h2>Impact and online engagement</h2>
          <p className="intro">The Hub tracks the project’s digital reach and supports long-term access after the festival.</p>
          <div className="grid" style={{marginTop:24}}>
            <article className="card"><h3>Online participation</h3><p>Target: 1,000 remote families through livestreamed content, online resources and interactive learning.</p></article>
            <article className="card"><h3>Post-event legacy</h3><p>Recordings, guides and activity materials remain available after the event through the Hub.</p></article>
            <article className="card"><h3>Replication</h3><p>At least five grassroots sport organisations across Europe are expected to implement the model within two years.</p></article>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <h2>Home & Heart Digital Knowledge Hub</h2>
          <p>Developed as an open-access digital platform for inclusive family sport, online engagement, learning resources and long-term replication. EU funding visibility text and official programme logos can be added here once final files are available.</p>
        </div>
      </footer>
    </main>
  );
}
