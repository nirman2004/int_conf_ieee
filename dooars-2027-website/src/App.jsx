import { useEffect, useState } from 'react'

import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Users, FileText, ShieldCheck, Globe2, ChevronDown, Mail, ExternalLink, Clock3, BookOpen, Building2, CheckCircle2, AudioWaveform, BrainCircuit, Activity, Leaf, Zap, Blocks, Lock, Cpu, GraduationCap, FlaskConical, Briefcase } from 'lucide-react'

const trackIcons = [AudioWaveform, BrainCircuit, Activity, Leaf, Zap, Blocks, Lock, Cpu]
import { conference, tracks, dates, committeeGroups, faqs } from './data/content'
import { Header, Footer, PageHero, SectionHeading, Notice } from './components/Layout'

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .12 }, transition: { duration: .55 } }

function Countdown() {
  const target = new Date(conference.startDate).getTime()
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const left = Math.max(0, target - now)
  const values = [[86400000, Infinity, 'DAYS'], [3600000, 24, 'HOURS'], [60000, 60, 'MINUTES'], [1000, 60, 'SECONDS']]
  return <div className="countdown">{values.map(([ms, mod, d]) => <div key={d}><strong>{String(Math.floor(left / ms) % mod).padStart(2, '0')}</strong><span>{d}</span></div>)}</div>
}

function Home() {
  return <>
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="container hero-content">
        <motion.div {...fade}>
          <div className="hero-kicker">
            <span className="hero-kicker-line" />
            INTERNATIONAL CONFERENCE · IN-PERSON
          </div>
          <h1>{conference.acronym}</h1>
          <p className="hero-tagline">Research meets resilience in the foothills of the Himalayas</p>
          <p className="hero-subtitle">{conference.title}</p>
          <div className="hero-meta"><span><CalendarDays size={17} /> {conference.date}</span><span><MapPin size={17} /> {conference.location}</span></div>
          <div className="hero-actions"><Link className="btn btn-primary" to="/call-for-papers">Call for Papers <ArrowUpRight size={17} /></Link><Link className="btn btn-outline-light" to="/tracks">Explore Research Tracks <ArrowRight size={17} /></Link></div>
        </motion.div>
        <Countdown />
      </div>
      <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
    </section>
    <section className="info-band"><div className="container info-grid">
      <div><h2>Announcements</h2><ul className="news"><li>The call for papers is in preparation. The submission link will be posted here.</li><li>Conference dates: {conference.date}, in person at JGEC.</li><li>Keynote speakers and registration fees will be announced.</li></ul></div>
      <div><h2>Important dates</h2><table className="data-table"><tbody>{dates.map(d => <tr key={d.label}><th>{d.label}</th><td>{d.date}</td></tr>)}</tbody></table></div>
    </div></section>
    <section className="section leaders"><div className="container"><SectionHeading center eyebrow="Leadership" title="Patron and conference chair" />
      <div className="leader-row">{committeeGroups.slice(0, 2).map(g => <div className="leader" key={g.title}><div className="leader-photo">{g.people[0].name.split(' ').slice(1).map(w => w[0]).join('')}</div><h3>{g.people[0].name}</h3><strong>{g.title}</strong><p>{g.people[0].role}</p></div>)}</div></div></section>
    <section className="section"><div className="container intro-grid">
      <motion.div {...fade}><div className="eyebrow"><span /> ABOUT THE CONFERENCE</div><h2>Where ideas converge to shape <em>what comes next.</em></h2></motion.div>
      <motion.div {...fade}><p className="lead">Engineering systems are increasingly judged not only by performance, but by their intelligence, resilience and sustainability.</p><p>DOOARS 2027 aims to bring together researchers, academicians, industry practitioners and policymakers to explore how digital technologies, optimization and artificial intelligence can help build smarter, safer, greener and more secure engineering systems.</p><Link className="text-link" to="/about">Discover the conference <ArrowRight size={16} /></Link></motion.div>
    </div></section>
    <section className="section section-soft"><div className="container">
      <SectionHeading eyebrow="RESEARCH DOMAINS" title="Eight tracks. One shared ambition." text="Explore interdisciplinary research themes spanning intelligent systems, sustainable engineering and resilient infrastructure." />
      <div className="track-grid home-tracks">{tracks.map(t => <TrackCard key={t.number} track={t} />)}</div>
      <div className="center-action"><Link className="btn btn-secondary" to="/tracks">View all topics <ArrowRight size={17} /></Link></div>
    </div></section>
    <section className="section"><div className="container dates-feature">
      <div><div className="eyebrow"><span /> SAVE THE DATE</div><h2>Three days of research, dialogue and discovery.</h2><p>Join the DOOARS 2027 community at Jalpaiguri Government Engineering College, at the foothills of the eastern Himalayas.</p><Link className="text-link" to="/dates">View important dates <ArrowRight size={16} /></Link></div>
      <div className="date-card"><div className="date-card-top"><span>CONFERENCE DATES</span><CalendarDays size={20} /></div><div className="date-number">16<span>—</span>18</div><div className="date-month">DECEMBER 2027</div><div className="date-place"><MapPin size={16} /> Jalpaiguri, West Bengal, India</div><div className="date-card-foot">IN-PERSON CONFERENCE</div></div>
    </div></section>
    <section className="section section-soft"><div className="container">
      <SectionHeading center eyebrow="Who should attend" title="For researchers and practitioners" />
      <div className="audience">{[[FlaskConical, 'Researchers and faculty', 'Present original work and receive feedback through anonymous peer review.', '/call-for-papers', 'Read the call for papers'], [Briefcase, 'Industry professionals', 'Share applications and case studies from power, computing, communication and infrastructure.', '/tracks', 'Browse the tracks'], [GraduationCap, 'Students and scholars', 'Prepare your first conference paper with clear, step-by-step author guidance.', '/authors', 'See author guidance']].map(([I, h, p, to, a]) => <div key={h}><I size={28} /><h3>{h}</h3><p>{p}</p><Link className="text-link" to={to}>{a} <ArrowRight size={15} /></Link></div>)}</div>
    </div></section>
    <section className="section section-cta"><div className="container cta-inner"><div><div className="eyebrow eyebrow-light"><span /> CONNECT WITH THE CONFERENCE</div><div className="conversation-cta">
      <h2>Be part of the conversation.</h2>
      <p>Follow the conference updates and prepare your research for submission.</p>
    </div></div><Link className="btn btn-white" to="/contact">Contact the Secretariat <ArrowUpRight size={17} /></Link></div></section>
  </>
}

function TrackIcon({ n }) { const I = trackIcons[Number(n) - 1]; return <I size={22} /> }

function TrackCard({ track: t }) {
  return <Link to={`/tracks#track-${t.number}`} className="track-card"><div className="track-card-top"><span className="track-icon"><TrackIcon n={t.number} /></span><span className="track-number">TRACK {t.number}</span></div><h3>{t.title}</h3><p>{t.description}</p><span className="card-arrow"><ArrowUpRight size={18} /></span></Link>
}

function About() {
  return <><PageHero eyebrow="ABOUT DOOARS 2027" title="Engineering systems for a changing world." description="A multidisciplinary forum for ideas, research and collaboration at the intersection of digital optimization, artificial intelligence and sustainable engineering." />
    <section className="section"><div className="container two-col"><div><SectionHeading eyebrow="THE CONFERENCE" title="A confluence of engineering perspectives." /><p className="body-copy">The 21st century has ushered in an era where engineering systems—spanning electrical grids, communication networks, mechanical structures, civil infrastructure and computing platforms—are no longer judged solely by their performance, but by their intelligence, resilience and sustainability.</p><p className="body-copy">DOOARS 2027 is conceived as an international, multidisciplinary platform that brings together researchers, academicians, industry practitioners and policymakers to deliberate on how digital technologies, optimization techniques and artificial intelligence can be harnessed to build engineering systems that are smarter, safer, greener and more secure.</p></div><div className="about-image"><div className="image-caption"><span>THE DOOARS REGION</span><strong>Where ecosystems and ideas converge.</strong></div></div></div></section>
    <section className="section section-soft"><div className="container"><SectionHeading eyebrow="OUR OBJECTIVES" title="Research with purpose." /><div className="objective-grid">{[['01', 'Exchange knowledge', 'Create a platform for presenting emerging research and exchanging ideas across disciplines.'], ['02', 'Build collaboration', 'Connect academic researchers, industry professionals and policymakers.'], ['03', 'Advance resilience', 'Explore intelligent approaches to dependable, secure and resilient engineering systems.'], ['04', 'Enable sustainability', 'Promote technologies and practices that contribute to a sustainable future.']].map(x => <div className="objective" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></div></section>
    <section className="section"><div className="container host-panel"><div className="host-icon"><Building2 size={30} /></div><div><div className="eyebrow"><span /> HOST INSTITUTION</div><h2>Jalpaiguri Government Engineering College</h2><p>PO–JGEC, Jalpaiguri, West Bengal 735102, India.</p><a className="text-link" href="https://jgec.ac.in/" target="_blank" rel="noreferrer">Visit institutional website <ExternalLink size={15} /></a></div></div></section>
  </>
}

function CallForPapers() {
  return <><PageHero eyebrow="CALL FOR PAPERS" title="Contribute to the conversation." description="DOOARS 2027 invites original research contributions addressing the challenges and opportunities of intelligent, resilient and sustainable engineering systems." />
    <section className="section"><div className="container"><Notice>Paper submission dates, the submission platform and the final manuscript instructions are being confirmed. Please revisit this page for official updates.</Notice><div className="call-grid"><div><SectionHeading eyebrow="INVITATION" title="Share your research with an interdisciplinary community." /><p className="body-copy">Authors are invited to submit original, unpublished research papers within the conference themes. Contributions may address theoretical advances, methods, systems, applications, case studies and experimental results.</p><p className="body-copy">Each paper will be reviewed anonymously by at least two reviewers, screened for plagiarism, and evaluated for originality, technical quality, relevance, clarity and contribution. Detailed author instructions and the submission link will be published once approved by the organising committee.</p></div><aside className="submission-card"><div className="eyebrow"><span /> AUTHOR INFORMATION</div><h3>Submission portal</h3><p>The official manuscript submission system has not yet been announced.</p><span className="status-pill"><Clock3 size={14} /> Coming soon</span><button className="btn btn-disabled" disabled>Submission opening soon</button><small>Do not email manuscripts unless instructed by the conference organisers.</small></aside></div></div></section>
    <section className="section section-soft"><div className="container"><SectionHeading eyebrow="PAPER EVALUATION" title="A considered review process." text="The conference application outlines a structured technical evaluation process. Final policies will be confirmed by the Technical Programme Committee." /><div className="review-grid">{[['01', 'Originality & novelty', 'The contribution and distinction from existing work.'], ['02', 'Technical soundness', 'Methodology, analysis, validation and evidence.'], ['03', 'Relevance', 'Alignment with the conference scope and track.'], ['04', 'Clarity & completeness', 'Organisation, presentation and reproducibility.'], ['05', 'Impact', 'Potential significance for research or practice.'], ['06', 'Ethics & originality screening', 'Compliance with authorship and publication policies.']].map(x => <div className="review-item" key={x[0]}><span>{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div></div>)}</div></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="PUBLICATION" title="Proceedings and publication intention." /><div className="publication-box"><BookOpen size={28} /><div><h3>Intended submission to IEEE Xplore</h3><p>The organisers intend to request publication of the conference proceedings in the IEEE Xplore Digital Library. All publication decisions are subject to IEEE approval, quality checks, compliance with IEEE policies and applicable requirements. Inclusion in IEEE Xplore is not guaranteed.</p></div></div></div></section>
  </>
}

function Tracks() {
  return <><PageHero eyebrow="TECHNICAL PROGRAMME" title="Research tracks & topics." description="Eight interconnected tracks invite contributions from across engineering, computing and applied sciences." />
    <section className="section"><div className="container"><Notice>Track descriptions and indicative topics are provided to guide prospective authors. The final Call for Papers will define the approved scope.</Notice><div className="track-list">{tracks.map(t => <article className="track-detail" id={`track-${t.number}`} key={t.number}><div className="track-detail-head"><span className="track-icon"><TrackIcon n={t.number} /></span><span className="track-number">TRACK {t.number}</span></div><h2>{t.title}</h2><p>{t.description}</p><h4>Indicative topics</h4><div className="topic-list">{t.topics.map(topic => <span key={topic}><CheckCircle2 size={14} />{topic}</span>)}</div></article>)}</div></div></section>
  </>
}

function Authors() {
  return <><PageHero eyebrow="AUTHOR CENTRE" title="Prepare your contribution." description="Essential information for prospective authors. Official templates, platform details and final requirements will be added after confirmation." />
    <section className="section"><div className="container"><Notice>The manuscript template, page limit, submission deadline and final review policy are awaiting confirmation. Please use the final instructions issued by the conference before submitting.</Notice><div className="author-grid"><div><SectionHeading eyebrow="BEFORE YOU SUBMIT" title="A clear path from research to presentation." /><div className="steps">{[['01', 'Prepare your manuscript', 'Use the official conference template and follow the final author instructions.'], ['02', 'Submit your full paper', 'Upload through the designated conference submission platform once announced.'], ['03', 'Peer review', 'Submissions will be evaluated by the Technical Programme Committee.'], ['04', 'Acceptance decision', 'Corresponding authors will receive the decision and reviewer feedback.'], ['05', 'Final manuscript & registration', 'Accepted authors will receive camera-ready and registration instructions.'], ['06', 'Present at the conference', 'Accepted and registered papers are expected to be presented in the assigned session.']].map(s => <div className="step" key={s[0]}><span>{s[0]}</span><div><h3>{s[1]}</h3><p>{s[2]}</p></div></div>)}</div></div><aside className="author-aside"><h3>Author resources</h3><p>Official resources will appear here when released.</p>{['IEEE conference paper template', 'Submission platform', 'Plagiarism and originality policy', 'Presentation guidelines', 'Copyright instructions'].map(x => <div className="resource-row" key={x}><FileText size={17} /><span>{x}</span><span className="coming">Soon</span></div>)}</aside></div></div></section>
    <section className="section section-soft" id="faq"><div className="container narrow"><SectionHeading eyebrow="NEED TO KNOW" title="Frequently asked questions." /><div className="faq-list">{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>)}</div></div></section>
  </>
}

function Committees() {
  return <><PageHero eyebrow="CONFERENCE LEADERSHIP" title="People behind the programme." description="The conference is being organised by Jalpaiguri Government Engineering College with the involvement of its IEEE Student Branch." />
    <section className="section"><div className="container"><Notice>Committee appointments and affiliations shown as “To be announced” will be updated after formal confirmation. No unconfirmed appointment is implied.</Notice><div className="committee-wrap">{committeeGroups.map(group => <div className="committee-group" key={group.title}><h2>{group.title}</h2><div className="people-grid">{group.people.map((p, i) => <div className="person-card" key={p.name + i}><div className="person-avatar">{p.name === "To be announced" ? "…" : p.name.split(' ').slice(-1)[0][0]}</div><div><h3>{p.name}</h3><p>{p.role}</p></div></div>)}</div></div>)}</div></div></section>
  </>
}

function Dates() {
  return <><PageHero eyebrow="PLAN AHEAD" title="Important dates." description="Key milestones for authors and participants. Dates that have not yet been confirmed are clearly marked." />
    <section className="section"><div className="container narrow"><Notice>Only the conference dates are currently confirmed in the supplied event information. Submission and registration deadlines will be announced.</Notice><div className="timeline">{dates.map((d, i) => <div className={`timeline-item ${i === dates.length - 1 ? 'confirmed' : ''}`} key={d.label}><div className="timeline-marker" /><div className="timeline-content"><span className="timeline-label">{d.label}</span><h2>{d.date}</h2><p>{d.note}</p></div><span className="timeline-status">{i === dates.length - 1 ? 'Confirmed' : 'Pending'}</span></div>)}</div></div></section>
  </>
}


function Venue() {
  return (
    <>
      <PageHero
        eyebrow="JALPAIGURI · WEST BENGAL"
        title="Meet us in the Dooars."
        description="The proposed in-person conference venue is Jalpaiguri Government Engineering College, in the Dooars region at the foothills of the Himalayas."
      />

      <section className="section">
        <div className="container venue-grid">

          <div className="venue-photo">
            <img
              src="/jgec-campus.png"
              alt="Jalpaiguri Government Engineering College campus"
            />

            <div className="venue-photo-caption">
              <span>CONFERENCE VENUE</span>
              <h3>Jalpaiguri Government Engineering College</h3>
              <p>Jalpaiguri, West Bengal, India</p>
            </div>
          </div>

          <div>
            <div className="eyebrow">
              <span /> CONFERENCE VENUE
            </div>

            <h2>Jalpaiguri Government Engineering College</h2>

            <p className="body-copy">{conference.address}</p>

            <div className="venue-facts">
              <div>
                <MapPin />
                <span>
                  <strong>Location</strong>
                  Jalpaiguri, West Bengal, India
                </span>
              </div>

              <div>
                <CalendarDays />
                <span>
                  <strong>Dates</strong>
                  16–18 December 2027
                </span>
              </div>

              <div>
                <Users />
                <span>
                  <strong>Format</strong>
                  In-person conference
                </span>
              </div>
            </div>

            <a
              className="btn btn-secondary"
              href="https://www.google.com/maps/search/?api=1&query=Jalpaiguri+Government+Engineering+College"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps <ExternalLink size={16} />
            </a>
          </div>

        </div>
      </section>

      <section className="section section-soft">
        <div className="container">

          <SectionHeading
            eyebrow="TRAVEL INFORMATION"
            title="Plan your visit."
            text="Detailed travel guidance and accommodation recommendations will be published closer to the conference."
          />

          <div className="travel-grid">
            {[
              ['Rail', 'Nearest railway connections and onward travel details will be announced.'],
              ['Air', 'Airport options and ground transport information will be added after local verification.'],
              ['Stay', 'Accommodation guidance for speakers, authors and attendees is forthcoming.']
            ].map(x => (
              <div className="travel-card" key={x[0]}>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
                <span>Details coming soon</span>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}


function Contact() {
  return <><PageHero eyebrow="GET IN TOUCH" title="Connect with the conference team." description="For conference-related enquiries, please contact the conference chair or the JGEC conference secretariat." />
    <section className="section"><div className="container contact-grid"><div><div className="eyebrow"><span /> CONFERENCE CHAIR</div><h2>Prof. Santanu Das</h2><p className="body-copy">Professor & Head, Department of Electrical Engineering<br />Jalpaiguri Government Engineering College</p><a className="contact-line" href="mailto:santanu.das@ee.jgec.ac.in"><Mail /> santanu.das@ee.jgec.ac.in</a><a className="contact-line" href="tel:+918910211328"><Users /> +91 89102 11328</a><div className="contact-separator" /><div className="eyebrow"><span /> HOST INSTITUTION</div><h3>Jalpaiguri Government Engineering College</h3><p className="body-copy">{conference.address}</p><a className="contact-line" href="mailto:principal@jgec.ac.in"><Mail /> principal@jgec.ac.in</a></div><div className="contact-card"><Globe2 size={30} /><h3>Stay connected.</h3><p>Conference announcements, submission links and registration information will be published on this website as they are confirmed.</p><Link className="btn btn-primary" to="/dates">View important dates <ArrowRight size={16} /></Link><small>Webmaster contact: Santanu Das · santanu.ddas@gmail.com</small></div></div></section>
  </>
}

function NotFound() { return <PageHero eyebrow="404" title="This page is not on the programme." description="The page you are looking for may have moved. Return to the conference homepage." /> }

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => { const el = hash && document.getElementById(hash.slice(1)); el ? el.scrollIntoView() : window.scrollTo(0, 0) }, [pathname, hash])
  return <><Header /><main><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/call-for-papers" element={<CallForPapers />} /><Route path="/tracks" element={<Tracks />} /><Route path="/authors" element={<Authors />} /><Route path="/committees" element={<Committees />} /><Route path="/dates" element={<Dates />} /><Route path="/venue" element={<Venue />} /><Route path="/program" element={<Program />} /><Route path="/registration" element={<Registration />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /></>
}
function Program() {
  return <><PageHero eyebrow="Programme" title="Conference programme" description="Three days of keynotes and technical sessions, 16–18 December 2027." />
    <section className="section"><div className="container narrow"><Notice>Speakers and session timings will be published once confirmed.</Notice><table className="data-table"><thead><tr><th>Day</th><th>Planned activities</th></tr></thead><tbody>{['16 December', '17 December', '18 December'].map(d => <tr key={d}><th>{d}</th><td>To be announced</td></tr>)}</tbody></table><h2 className="sub">Keynote and plenary speakers</h2><p className="body-copy">To be announced.</p></div></section></>
}

function Registration() {
  return <><PageHero eyebrow="Registration" title="Registration" description="Categories, fees and payment instructions for authors and delegates." />
    <section className="section"><div className="container narrow"><Notice>Fees are being finalised. Please do not make any payment until official instructions appear here.</Notice><table className="data-table"><thead><tr><th>Category</th><th>IEEE member</th><th>Non-member</th></tr></thead><tbody>{['Student / research scholar', 'Academician', 'Industry delegate', 'International delegate'].map(c => <tr key={c}><th>{c}</th><td>TBA</td><td>TBA</td></tr>)}</tbody></table><h2 className="sub">Presentation policy</h2><p className="body-copy">Accepted papers require author registration before camera-ready submission and are expected to be presented. A co-author or another qualified presenter may substitute with prior approval of the Track Chair.</p></div></section></>
}
