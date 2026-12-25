import { useEffect, useRef, useState } from 'react';
import './HomePage.css';
import logo from '../assets/Logo.png';
import campusLife from '../assets/Campuslife.png';
import college from '../assets/College.png';
import studentss from '../assets/Studentss.png';
import vision from '../assets/vision.png';
import placement from '../assets/Placement.png';
import placements from '../assets/Placements.png';
import researchLabs from '../assets/Researchlabs.png';
import academicPrograms from '../assets/AcademicPrograms.png';
import careerPage from '../assets/careerpagez.png';
import mootCourt from '../assets/MootCourt.png';
import awasthiAyurveda from '../assets/Awasthiayurveda.png';
import awasthiLaw from '../assets/Awasthilaw.png';
import awasthiNursing from '../assets/Awasthinursing.png';
import awasthiPharmacy from '../assets/AwasthiPharmacy.png';
import achievement1 from '../assets/Achievement1.png';
import achievement2 from '../assets/Achievement2.png';
import achievement3 from '../assets/Achievement3.png';
import amanpreetKaur from '../assets/AmanpreetKaur.png';
import kumariDeepa from '../assets/KumariDeepa.png';
import shagunMishra from '../assets/ShagunMishra.png';
import shivani from '../assets/Shivani.png';
import neha from '../assets/Neha.png';
import homeBanner from '../assets/HomeBanner.png';
import homeBannerSlider2 from '../assets/HomeBannerslider2.png';
import slider3Home from '../assets/Slider3Home.png';
// Fortis: image direct link se
const fortis = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_M0uJyJBP8mPNiuEwp1H-D29vCntvIam22yzln0QGCg&s=10';

// NIMS: image direct link se
const nimsHospital = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqQZ554DDIreJq2SYD_Z_GzoAUbNYH0nKt7A39Rt0TWHr1dmkDVremHAeS&s=10';

// Max: image direct link se
const maxHospital = 'https://max-website20-images.s3.ap-south-1.amazonaws.com/Mohali_3fc203e86a.jpg';

const menus = [
  ['About', '#why', ['Our Story', 'Vision and Mission', 'Why Choose Us']],
  ['Programs', '#programs', ['Ayurveda', 'Law', 'Nursing', 'Pharmacy']],
  ['Academics', '#research', ['Departments', 'Library', 'Advanced Labs']],
  ['Admissions', '#apply', ['Apply Now', 'How to Apply']],
  ['Campus Life', '#global', ['Sports', 'Culture', 'Hostel']],
  ['Placements', '#placements', ['Training', 'Internships', 'Campus Drives']],
  ['Research & Innovation', '#research', ['Innovation Centre', 'Advanced Labs']]
];

const courses = { Ayurveda: ['BAMS'], Law: ['LL.B', 'B.A. LL.B'], Nursing: ['GNM', 'B.Sc Nursing', 'Post Basic B.Sc Nursing'], Pharmacy: ['Diploma in Veterinary Pharmacy'] };

const programs = [
  ['Ayurveda', awasthiAyurveda, 'Traditional medical sciences combining holistic health practices with modern scientific methods.', ['BAMS']],
  ['Law', awasthiLaw, 'Legal education covering constitutional, corporate and criminal law.', ['LL.B', 'B.A. LL.B']],
  ['Nursing', awasthiNursing, 'Healthcare programmes focused on clinical excellence and modern nursing practice.', ['GNM', 'B.Sc Nursing', 'Post Basic B.Sc Nursing']],
  ['Pharmacy', awasthiPharmacy, 'Pharmacological studies focused on medicines and research.', ['Diploma in Veterinary Pharmacy']],
];

const experiences = [
  ['Friendly Campus', 'Study groups and friendships in green surroundings.', campusLife],
  ['Industry Collaboration', 'Learning connected with industry needs.', academicPrograms],
  ['Library and Research', 'A quiet space to read, research and discuss.', researchLabs],
  ['Language and Culture', 'Festivals, dance and cultural performances.', studentss],
  ['Advanced Labs', 'Practical learning with hands-on experiments.', researchLabs],
  ['Sports and Fitness', 'Games and fitness activities for every student.', campusLife],
  ['Career Pathways', 'Guidance and placement support for your next step.', careerPage],
];

const img = path => ({ '--img': `url(${path})` });
const clean = text => text.toLowerCase().replace(/[^a-z]/g, '');

function Counter({ end, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = now => {
        const p = Math.min(Math.max((now - start) / 1500, 0), 1);
        setValue(Math.round(end * p));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      tick(start);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return <b ref={ref}>{value.toLocaleString('en-IN')}{suffix}</b>;
}

// Har student ka asli data yahan bharo.
// photo: background hata hua PNG, jaise '/images/student1.png'
const placed = [
  {
    first: 'Amanpreet',
    last: 'Kaur',
    company: 'Fortis Mohali',
    pack: 'ICU',
    photo: amanpreetKaur,
    bg: placement,
  },
  {
    first: 'Kumari',
    last: 'Deepa',
    company: 'NIMS HOSPITAL JAIPUR',
    pack: 'Nephrology ICU',
    photo: kumariDeepa,
    bg: placement,
  },
  {
    first: 'Shagun',
    last: 'Mishra',
    company: 'NIMS Hospital Jaipur',
    pack: 'ICU / General',
    photo: shagunMishra,
    bg: placement,
  },
  {
    first: 'Shivani',
    last: '',
    company: 'Asian Institute of Medical Science',
    pack: 'NICU / General',
    photo: shivani,
    bg: placement,
  },
  {
    first: 'Neha',
    last: '',
    company: 'Asian Institute of Medical Science',
    pack: 'NICU / General',
    photo: neha,
    bg: placement,
  },
];

const totals = [
  ['--', 'Placement Offers'],
  ['--', 'Companies Visited'],
  ['--', 'Highest National Package'],
  ['--', 'Highest International Package'],
];

const tiers = [1, 2, 3, 4, 5].map(id => ({ id, lpa: '--', companies: '--' }));

function Placements() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = placed.length - 1; // ek baar mein 2 cards
  const move = step => setIndex(i => (i + step + count) % count);
  const startX = useRef(null);

  // Mouse ya finger se kheench kar slide badlo
  const down = e => {
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    setPaused(true);
  };
  const up = e => {
    if (startX.current !== null) {
      const dx = e.clientX - startX.current;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    }
    startX.current = null;
    setPaused(false);
  };
  const cancel = () => {
    startX.current = null;
    setPaused(false);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => move(1), 2500);
    return () => clearTimeout(timer);
  }, [index, paused]);

  // Upar wale students ke data se list khud banti hai
  const hospitals = [...new Map(placed.map(s => [s.company.toLowerCase(), s.company])).values()];
  const areas = [...new Set(placed.flatMap(s => s.pack.split(' / ')))];

  return (
    <section id="placements" className="wrap">
      <div className="pslider">
        <div className="pwindow" onPointerDown={down} onPointerUp={up} onPointerCancel={cancel}>
          <div className="ptrack" style={{ '--i': index }}>
            {placed.map((s, idx) => (
              <article className="pcard" key={idx}>
                {s.photo && <img loading="lazy" draggable="false" src={s.photo} alt={`${s.first} ${s.last}`} />}
                <div className="pcompany">{s.company}</div>
                <h3><b>{s.first}</b> {s.last}</h3>
                <p>- Placed in {s.company}</p>
                <p className="ppack"><span>Specialization</span><b>{s.pack}</b></p>
              </article>
            ))}
          </div>
        </div>
        <div className="parrows">
          <button type="button" aria-label="Previous student" onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="Next student" onClick={() => move(1)}>›</button>
        </div>
      </div>

      <div className="pinfo">
        <p>Placements Overview</p>
        <h2 className="thin">Where <strong>Our Talent Can Take You</strong></h2>
        <a className="red" href="#apply">APPLY NOW ⟶</a>
        {totals.some(([v]) => v === '--') && (
          <>
            <h3 className="phead">Where our students are working</h3>
            <div className="phosp">
              {hospitals.map(name => <div key={name}>{name}</div>)}
            </div>
            <h3 className="phead">Areas of work</h3>
            <div className="pareas">
              {areas.map(name => <span key={name}>{name}</span>)}
            </div>
          </>
        )}
        {totals.every(([v]) => v !== '--') && (
          <div className="ptotals">
            {totals.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
          </div>
        )}
        {tiers.every(t => t.lpa !== '--') && (
          <div className="ptiers">
            {tiers.map(t => (
              <div key={t.id}><b>{t.lpa}<small>LPA</small></b><span>Package Offered by <em>{t.companies}</em> Companies</span></div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Apne asli numbers yahan bharo
const researchStats = [
  ['--', 'Publications in Journals'],
  ['--', 'Patents Filed'],
  ['--', 'Research Groups'],
  ['--', 'Industry Sponsored Labs'],
];

const labs = [
  ['Advanced Labs', researchLabs],
  ['Library', researchLabs],
  ['Smart Classrooms', academicPrograms],
  ['Sports Complex', campusLife],
  ['Innovation Centre', academicPrograms],
  ['Hostel Facility', college],
];

function Research() {
  const track = useRef(null);
  const drag = useRef(null);
  const [paused, setPaused] = useState(false);

  const move = dir => {
    const el = track.current;
    const step = el.firstElementChild.offsetWidth + 14;
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + dir * step;
    if (dir > 0 && el.scrollLeft >= max - 5) left = 0;
    if (dir < 0 && el.scrollLeft <= 5) left = max;
    el.scrollTo({ left, behavior: 'smooth' });
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => move(1), 3000);
    return () => clearInterval(timer);
  }, [paused]);

  // Mouse se pakad kar kheenchna (mobile par swipe apne aap chalta hai)
  const down = e => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add('dragging');
  };
  const drop = e => {
    drag.current = null;
    e.currentTarget.classList.remove('dragging');
  };
  const drift = e => {
    if (drag.current) track.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };

  return (
    <section id="research" className="wrap">
      <h2 className="thin"><strong>Pioneering</strong> Research</h2>
      {researchStats.every(([v]) => v !== '--') && (
        <div className="rstats">
          {researchStats.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
        </div>
      )}
      <div className="rslider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
        <div className="rtrack" ref={track} onPointerDown={down} onPointerMove={drift} onPointerUp={drop} onPointerCancel={drop}>
          {labs.map(([name, photo]) => (
            <article key={name} style={img(photo)}><h3>{name}</h3></article>
          ))}
        </div>
        <button type="button" className="rarrow left" aria-label="Previous" onClick={() => move(-1)}>‹</button>
        <button type="button" className="rarrow right" aria-label="Next" onClick={() => move(1)}>›</button>
      </div>
    </section>
  );
}

// ===== Legacy section: photo, heading aur text yahan badlo =====
const stories = [
  [researchLabs, 'Learning', 'Hands-on Practice in Our Advanced Labs', 'Practical learning with experiments that prepare students for real work.'],
  [academicPrograms, 'Academics', 'Programmes Connected with Industry Needs', 'Ayurveda, Law, Nursing and Pharmacy, taught with a career focus.'],
  [campusLife, 'Campus Life', 'A Friendly Campus to Learn and Grow', 'Study groups, sports and cultural events in green surroundings.'],
];
const facts = [
  [25, '+', 'Years', 'of academic excellence'],
  [10000, '+', 'Students', 'learning and growing'],
  [100, '+', 'Faculty', 'experienced mentors'],
  [100, '%', 'Support', 'for placements'],
];

// Apne aap badalne wala slider
function useCycle(length, delay) {
  const [i, setI] = useState(0);
  const move = step => setI(n => (n + step + length) % length);
  useEffect(() => {
    const timer = setTimeout(() => move(1), delay);
    return () => clearTimeout(timer);
  }, [i]);
  return [i, move];
}

const Arrows = ({ move, label }) => (
  <div className="lg-arrows">
    <button type="button" aria-label={`Previous ${label}`} onClick={() => move(-1)}>←</button>
    <button type="button" aria-label={`Next ${label}`} onClick={() => move(1)}>→</button>
  </div>
);

// Sliding track: pehli slide aakhir mein dobara, taaki side mein agla card dikhta rahe
function Track({ index, items, render, className }) {
  return (
    <div className={`lg-window ${className}`}>
      <div className="lg-track" style={{ '--i': index }}>
        {[...items, items[0]].map((item, n) => (
          <div className="lg-slide" key={n} aria-hidden={n !== index}>{render(item)}</div>
        ))}
      </div>
    </div>
  );
}

function Legacy() {
  const [a, moveA] = useCycle(stories.length, 4500);

  return (
    <section className="legacy" aria-label="Our legacy">
      <div className="lg-main">
        <div className="lg-left">
          <h2>A Legacy of Learning, Healing and Leadership</h2>
          <div className="lg-stats">
            {facts.map(([end, suffix, title, text]) => (
              <div key={title}><Counter end={end} suffix={suffix} /><strong>{title}</strong><span>{text}</span></div>
            ))}
          </div>
        </div>
        <div className="lg-story">
          <Track className="lg-photos" index={a} items={stories} render={([photo, tag]) => (
            <div className="lg-photo" style={img(photo)}>{tag}</div>
          )} />
          <div className="lg-under">
            <Arrows move={moveA} label="story" />
            <Track className="lg-newswrap" index={a} items={stories} render={([, , title, text]) => (
              <div className="lg-news"><h3>{title}</h3><p>{text}</p></div>
            )} />
          </div>
        </div>
      </div>

      <div className="lg-side">
        <AchievementBox />
      </div>
    </section>
  );
}

// ===== Our Achievements: [photo, tag, heading, detail] =====
const achievements = [
  [achievement1, 'Nursing', 'Shivalika secures 4th Rank', 'Awasthi Institute of Nursing exam results, as featured in the newspaper.'],
  [achievement2, 'Research', 'Research Achievement', 'Innovation and research in medical sciences.'],
  [achievement3, 'Sports', 'Sports Achievement', 'Champions in athletics and competitions.'],
];

function AchievementBox() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState(false);
  const count = achievements.length;
  const move = step => setI(n => (n + step + count) % count);
  const [photo, , title] = achievements[i];

  useEffect(() => {
    if (paused || zoom) return;
    const timer = setTimeout(() => move(1), 4000);
    return () => clearTimeout(timer);
  }, [i, paused, zoom]);

  useEffect(() => {
    if (!zoom) return;
    const esc = e => e.key === 'Escape' && setZoom(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [zoom]);

  return (
    <div className="lg-box ach" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="lg-head">
        <h3>Our Achievements</h3>
        <div className="lg-arrows">
          <button type="button" aria-label="Previous achievement" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next achievement" onClick={() => move(1)}>→</button>
        </div>
      </div>

      <button type="button" className="ach-frame" onClick={() => setZoom(true)} aria-label={`Open ${title}`}>
        <div className="ach-track" style={{ '--i': i }}>
          {achievements.map(([src, , name]) => <img key={name} src={src} alt={name} />)}
        </div>
      </button>
      <p className="ach-caption"><b>{title}</b><span>Click photo to enlarge</span></p>

      {zoom && (
        <div className="ach-light" onClick={() => setZoom(false)}>
          <button type="button" aria-label="Close">×</button>
          <img src={photo} alt={title} />
        </div>
      )}
    </div>
  );
}

// Recruiters: awasthigroup.co.in/placement se
const recruiters = [
  ['Fortis', 'Fortis Hospital, Mohali', fortis],
  ['Max', 'Max Super Speciality Hospital, Saket', maxHospital],
  ['NIMS', 'Nims Hospital, Jaipur', nimsHospital],
  // TEMPORARY: yeh AIIMS Delhi ki photo hai, Asian Institute ki nahi. Live karne se pehle badlo.
  ['AIMS', 'Asian Institute of Medical Science, Faridabad, Haryana', 'https://cancerrounds.com/wp-content/uploads/2025/11/AIIMS-Hospital-Delhi-All-India-Institute-of-Medical-Sciences-New-Delhi.webp', 'Temporary photo: AIIMS Delhi'],
];

function Drive() {
  return (
    <section className="drive" aria-label="Campus placement drive">
      <div className="dr-intro">
        <div>
          <h2>Campus Placement Drive</h2>
          <p>Step into career opportunities with leading hospitals and healthcare institutes.</p>
        </div>
        <a className="dr-register" href="#apply">REGISTER NOW <i>→</i></a>
      </div>
      <div className="dr-track">
        {recruiters.map(([short, name, photo, note]) => (
          <article key={name}>
            <img loading="lazy" src={photo} alt="" />
            <div className="dr-body">
              <b>{short}</b>
              <p>{name}</p>
              {note && <small>{note}</small>}
              <a href="#apply">ENQUIRE NOW →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const footerLinks = [
  ['Apply Here', [['Admissions 2027', '#apply'], ['How to Apply', '#apply'], ['Our Programs', '#programs']]],
  ['Learn Here', [['About Us', '#why'], ['Ayurveda', '#programs'], ['Law', '#programs'], ['Nursing', '#programs'], ['Pharmacy', '#programs']]],
  ['Visit Here', [['Campus Tour', '#tour'], ['Placements', '#placements'], ['Research', '#research']]],
  ['Live Here', [['Campus Life', '#global'], ['Hostel', '#research'], ['Sports', '#global'], ['Library', '#research']]],
  ['Others', [['Why Awasthi', '#why'], ['WhatsApp Us', 'https://wa.me/917876904920'], ['Call Us', 'tel:+917876904920']]],
];

export default function HomePage() {
  const [open, setOpen] = useState(false);
  const [[slide, prevSlide], setSlides] = useState([0, null]); // abhi wali aur pichhli slide
  const setSlide = next => setSlides(([now, before]) => (next === now ? [now, before] : [next, now]));
  const slideClass = i => {
    if (i === slide) return prevSlide === null ? 'slide on' : 'slide on in';
    return i === prevSlide ? 'slide out' : 'slide';
  };
  const [panel, setPanel] = useState(0);
  const [discipline, setDiscipline] = useState('');
  const [message, setMessage] = useState('');
  const [popup, setPopup] = useState(false);
  const homeRef = useRef(null); // hero mein button ki jagah
  const flyRef = useRef(null);  // ghoom kar side jaane wala button

  // Scroll ke saath Register Now hero se side mein jaata hai
  useEffect(() => {
    const place = () => {
      const home = homeRef.current;
      const fly = flyRef.current;
      if (!home || !fly) return;
      const r = home.getBoundingClientRect();

      const t = Math.min(window.scrollY / 400, 1); // 400px scroll mein poora turn
      const p = t * t * (3 - 2 * t);

      const startX = r.left + r.width / 2;
      const startY = r.top + window.scrollY + r.height / 2;
      const endX = document.documentElement.clientWidth - 34;
      const endY = Math.max(110, window.innerHeight - 330) + r.width / 2;

      const x = startX + (endX - startX) * p;
      const y = startY + (endY - startY) * p;

      fly.style.width = `${r.width}px`;
      fly.style.transform = `translate(${x - r.width / 2}px, ${y - 24}px) rotate(${90 * p}deg)`;
      fly.style.visibility = 'visible';
    };

    place();
    document.fonts.ready.then(place);
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, []);

  // 4.5 second baad form popup mein khulta hai
  useEffect(() => {
    const timer = setTimeout(() => setPopup(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  // Apply / Register wale kisi bhi link par click karne se popup khulta hai
  useEffect(() => {
    const click = e => {
      if (!e.target.closest('a[href="#apply"]')) return;
      e.preventDefault();
      setPopup(true);
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  useEffect(() => {
    if (!popup) return;
    const esc = e => e.key === 'Escape' && setPopup(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [popup]);

  useEffect(() => {
    const timer = setTimeout(() => setSlide((slide + 1) % 3), 4500);
    return () => clearTimeout(timer);
  }, [slide]);

  const closeMenu = () => {
    setOpen(false);
    document.activeElement.blur();
  };

  // Front-end only. Connect to a server or form service to receive entries.
  const submit = e => {
    e.preventDefault();
    setMessage('Details checked. This demo form is not connected yet, so nothing was sent.');
    e.target.reset();
    setDiscipline('');
  };

  const search = e => {
    e.preventDefault();
    const q = clean(e.target.querySelector('input').value);
    const card = q && [...document.querySelectorAll('#programs article')].find(a => clean(a.textContent).includes(q));
    (card || document.querySelector('#programs')).scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
<header id="header">
  <a className="logo" href="#home"><img className="brand" src={logo} alt="Awasthi Group of Institutions" /></a>
  <div className="mid">
    <div className="util">
      <nav><a href="#contact">Campuses</a><a href="#contact">International</a><a href="#research">Library</a><a href="#why">Student Services</a><a href="#placements">Career</a><a href="#global">Blogs</a><a href="#contact">Contact Us</a></nav>
      <nav className="social"><a href="https://wa.me/917876904920">WhatsApp</a><a href="tel:+917876904920">Call Us</a><a href="#tour">360°</a><a href="#contact" aria-label="Facebook">f</a><a href="#contact" aria-label="X">𝕏</a><a href="#contact" aria-label="LinkedIn">in</a><a href="#contact" aria-label="YouTube">▶</a></nav>
    </div>
    <ul id="menu" className={open ? 'open' : ''}>
      {menus.map(([name, link, items]) => (
        <li key={name}>
          <a href={link} onClick={closeMenu}>{name}</a>
          <div className="drop">
            <div><h3>{name}</h3><p>Explore {name.toLowerCase()} at Awasthi Group.</p></div>
            <div>{items.map(i => <a key={i} href={link} onClick={closeMenu}>{i}</a>)}</div>
          </div>
        </li>
      ))}
    </ul>
  </div>
  <a className="help" href="tel:+917876904920">Admissions<br />Helpline<b>+91 78769 04920</b></a>
  <a className="red pill" href="#apply">APPLY NOW</a>
  <button id="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
</header>

<main>
<section id="home" className="hero">
  <div className={slideClass(0)} style={img(homeBanner)}>
    <div className="copyblock"><h1>Shaping a<br />Brighter Future<br />For Tomorrow</h1><p>We connect ambition with opportunity, giving every student the environment to excel, lead and rise to the top.</p></div>
    <blockquote><q>Awasthi is where my dreams take shape.</q><cite>Student Name<small>Course, Awasthi Group (sample)</small></cite></blockquote>
  </div>
  <div className={`${slideClass(1)} light`} style={img(homeBannerSlider2)}>
    <div className="banner"><div><span className="logo"><b>AG</b><span>AWASTHI GROUP<br />OF INSTITUTIONS</span></span><h2>ADMISSIONS 2027</h2><mark>NOW OPEN</mark><p>Your Future Starts Here</p></div>
    <div className="big"><b>25+</b><span>YEARS OF EXCELLENCE</span></div></div>
    <a className="red pill more" href="#programs">READ MORE →</a>
  </div>
  <div className={slideClass(2)} style={img(slider3Home)}>
    <div className="copyblock"><h2>Learn.<br />Research.<br />Innovate.</h2><p>Smart classrooms, advanced labs, library and innovation centre.</p></div>
  </div>
  <div className="dots">
    {[0, 1, 2].map(i => <button key={i} className={slide === i ? 'on' : ''} aria-label={`Slide ${i + 1}`} onClick={() => setSlide(i)} />)}
  </div>
  <div className="herobar">
    <a className="ghost" href="#tour">VIEW CAMPUS TOUR <i>→</i></a>
    <form id="find" role="search" onSubmit={search}><input list="progs" placeholder="Find Programme" aria-label="Find programme" /><datalist id="progs"><option>Ayurveda</option><option>Law</option><option>Nursing</option><option>Pharmacy</option><option>BAMS</option><option>LL.B</option><option>GNM</option><option>B.Sc Nursing</option></datalist><button aria-label="Search">⌕</button></form>
    <a ref={homeRef} className="red pill reghome" href="#apply">REGISTER NOW →</a>
  </div>
</section>

{popup && (
  <div className="popup" onClick={e => e.target === e.currentTarget && setPopup(false)}>
    <div className="popbox">
      <button type="button" className="popclose" aria-label="Close" onClick={() => setPopup(false)}>×</button>
      <form id="form" onSubmit={submit}>
        <h3><span>APPLY TODAY FOR</span>AWASTHI GROUP PROGRAMS</h3>
        <input required placeholder="STUDENT NAME" aria-label="Student name" />
        <input required type="email" placeholder="STUDENT EMAIL ID" aria-label="Email" />
        <div className="phone full"><span>+91</span><input required type="tel" pattern="[0-9]{10}" placeholder="STUDENT MOBILE NO" aria-label="Mobile" /></div>
        <input required placeholder="SELECT DOB" aria-label="Date of birth" onFocus={e => (e.target.type = 'date')} />
        <input required placeholder="STUDENT CITY" aria-label="City" />
        <select id="discipline" required aria-label="Discipline" value={discipline} onChange={e => setDiscipline(e.target.value)}>
          <option value="">SELECT DISCIPLINE</option>
          {Object.keys(courses).map(d => <option key={d}>{d}</option>)}
        </select>
        <select key={discipline} id="course" required disabled={!discipline} aria-label="Course">
          <option value="">SELECT COURSE</option>
          {(courses[discipline] || []).map(c => <option key={c}>{c}</option>)}
        </select>
        <small className="full">By submitting this form, I agree to receive notifications from the institution by SMS, e-mail or call.</small>
        <button className="red full">APPLY NOW</button>
        <p id="formMsg" className="full" role="status">{message}</p>
      </form>
    </div>
  </div>
)}

<Legacy />

<section className="abt" aria-label="About us">
  <div className="abt-media">
    <img className="abt-big" loading="lazy" src={vision} alt="Awasthi Group campus building" />
    <div className="abt-badge"><b>25+</b><span>Years of Excellence</span></div>
  </div>
  <div className="abt-text">
    <h4>About Us</h4>
    <h2>Education That Empowers</h2>
    <p>A premier educational group committed to academic excellence, character building and holistic development. We strive to create future-ready professionals who lead with knowledge, integrity and innovation.</p>
    <div className="abt-points">
      {[
        ['🎓', 'Quality Education', 'Industry-oriented learning with experienced faculty.'],
        ['🌱', 'Holistic Development', 'Culture, sports and character building.'],
        ['🏛️', 'Modern Infrastructure', 'Smart classrooms, labs, library and hostel.'],
        ['🤝', 'Industry Collaboration', 'Learning connected with industry needs.'],
      ].map(([icon, title, text]) => (
        <div key={title}><i aria-hidden="true">{icon}</i><span><b>{title}</b><small>{text}</small></span></div>
      ))}
    </div>
    <div className="abt-actions">
      <a className="abt-main" href="#programs">Explore Programmes <i>→</i></a>
      <a className="abt-alt" href="#tour">Visit Campus</a>
    </div>
  </div>
</section>

<section id="programs" className="prog"><div className="wrap">
  <div className="prog-head">
    <h4>Areas of Study</h4><h2>Explore Our Core Portfolio</h2>
    <p>Choose your programme and start your professional journey.</p>
  </div>
  <div className="prog-grid">
    {programs.map(([name, logoImg, text, list]) => (
      <article key={name} className="prog-card">
        <div className="prog-logo"><img loading="lazy" src={logoImg} alt={`${name} Department logo`} /></div>
        <div className="prog-body">
          <h3>{name} Department</h3>
          <p>{text}</p>
          <ul>{list.map(c => <li key={c}>{c}</li>)}</ul>
          <a href="#apply">Apply Now <i>→</i></a>
        </div>
      </article>
    ))}
  </div>
</div></section>

<Placements />

<Drive />

<section id="global" className="wrap">
  <h2 className="thin">Immerse yourself <strong>in a Vibrant Learning Experience at Awasthi</strong></h2>
  <div className="xp">
    {experiences.map(([title, text, photo], i) => (
      <button type="button" key={title} className={panel === i ? 'xp-item open' : 'xp-item'}
        style={img(photo)} aria-expanded={panel === i} onClick={() => setPanel(i)}>
        <span className="xp-plus">+</span>
        <span className="xp-title">{title}</span>
        <span className="xp-info"><b>{title}</b><span>{text}</span></span>
      </button>
    ))}
  </div>
</section>

<section id="why" className="wrap">
  <h2>Why Choose Awasthi?</h2>
  <details open><summary>Quality Education</summary><p>Industry-oriented learning guided by experienced faculty.</p></details>
  <details><summary>Modern Infrastructure</summary><p>Smart classrooms, labs, library, hostel and sports complex.</p></details>
  <details><summary>Holistic Development</summary><p>Academics balanced with culture, sports and character building.</p></details>
  <details><summary>Placement Support</summary><p>Training and guidance from the first year to the final interview.</p></details>
</section>

<Research />

<section id="tour" className="visit">
  <div className="visit-info">
    <h2>Visit Our Campus</h2>
    <p>See the classrooms, labs and hostel for yourself.</p>
    <ul>
      <li>Smart Classrooms</li>
      <li>Advanced Labs</li>
      <li>Library</li>
      <li>Hostel Facility</li>
    </ul>
    <div className="visit-actions">
      <a className="visit-book" href="#apply">Book a Campus Tour <i>→</i></a>
      <a className="visit-call" href="tel:+917876904920">Call +91 78769 04920</a>
    </div>
  </div>
  <div className="visit-photos">
    <img loading="lazy" src={college} alt="Awasthi campus building" />
    <img loading="lazy" src={researchLabs} alt="Lab at Awasthi" />
    <img loading="lazy" src={campusLife} alt="Campus life at Awasthi" />
  </div>
</section>
</main>

<footer id="contact" className="bigfoot">
  <div className="ft-wrap">
    <div className="ft-top">
      <h2>Stay Connected with<br />Awasthi Group of Institutions</h2>
      <a className="ft-btn solid" href="#apply">APPLY NOW <i>→</i></a>
      <a className="ft-btn" href="#tour">VIEW CAMPUS TOUR <i>→</i></a>
    </div>

    <div className="ft-cols">
      <div>
        <h5>Get in Touch</h5>
        <p>Address:<br />Ward No. 9, Nalagarh, Distt. Solan,<br />Himachal Pradesh 174101</p>
        <p>Helpline:<br /><a href="tel:+918894120009">+91-8894120009</a> / <a href="tel:+911795221199">01795-221199</a></p>
        <p>Email:<br /><a href="mailto:info@awasthigroup.co.in">info@awasthigroup.co.in</a></p>
        <img className="ft-logo" src={logo} alt="Awasthi Group of Institutions" />
      </div>
      {footerLinks.map(([title, links]) => (
        <div key={title}>
          <h5>{title}</h5>
          {links.map(([text, url]) => <a key={text} href={url}>{text}</a>)}
        </div>
      ))}
    </div>

    <p className="ft-copy">© 2027 Awasthi Group of Institutions. All Rights Reserved.</p>
  </div>
</footer>

<div ref={flyRef} className="regfly">
  <a href="#apply">REGISTER NOW</a>
  <button type="button" aria-label="Scroll down" onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}>→</button>
</div>
<a className="talk" href="#apply">
  <i aria-hidden="true">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" strokeLinecap="round" strokeWidth="3" /></svg>
  </i>
  <span>Talk to us</span>
</a>
<a className="applybar" href="#apply"><b>#ADMISSIONS-2027</b><em>→</em>APPLY ONLINE</a>
    </>
  );
}