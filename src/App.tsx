import { useRef, useState } from 'react';
import ltoLogo from './assets/lto-logo.svg';

type IconName = 'grid' | 'card' | 'book' | 'folder' | 'help' | 'arrow' | 'check' | 'clock' | 'shield' | 'chevron' | 'bell' | 'logout' | 'upload' | 'calendar' | 'menu';
function Icon({ name, className = 'w-5 h-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="8" cy="11" r="2"/><path d="M5 16c0-3 6-3 6 0m3-6h5m-5 4h4"/></>,
    book: <><path d="M12 5C8 2 3 4 3 4v15s5-2 9 1c4-3 9-1 9-1V4s-5-2-9 1v15"/></>,
    folder: <path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10H3V7Z"/>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1.5 1-1.5 1-1.5 3m0 3h.01"/></>,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/></>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    bell: <><path d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4l-2 4Zm5 3h4"/></>,
    logout: <><path d="M10 4H4v16h6m4-13 5 5-5 5m-5-5h10"/></>,
    upload: <><path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18m-13 4h2m4 0h2"/></>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  };
  return <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="relative flex min-w-0 items-center gap-3">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
        <img src={ltoLogo} alt="LTO Official Seal" className="h-full w-full shrink-0 object-contain" />
      </div>
      <div className="relative min-w-0"><p className={`text-2xl font-bold tracking-tight ${light ? 'text-white' : 'text-[#12366b]'}`}>LTMS</p><p className={`text-xs font-medium leading-5 ${light ? 'text-white' : 'text-slate-700'}`}>Land Transportation Office</p></div>
    </div>
  );
}
// JavaScript has no built-in .title(); use this helper without changing String.prototype.
const text = { title: (value: string) => value.replace(/(^|[\s/(])([a-z])/g, (_, space: string, letter: string) => space + letter.toUpperCase()) };
const steps = ['Requirements', 'Personal Details', 'Documents', 'Appointment', 'Review & Confirm'];
const requirements = [
  { title: 'Your current driver’s license', description: 'Have your existing license and license number ready.', icon: 'card' as IconName, tag: 'Required' },
  { title: 'CDE certificate of completion', description: 'Complete the Comprehensive Driver’s Education course and exam.', icon: 'book' as IconName, tag: 'Required' },
  { title: 'Medical certificate', description: 'Get examined at an LTO-accredited medical clinic.', icon: 'shield' as IconName, tag: 'Required' },
].map(item => ({ ...item, title: text.title(item.title) }));
const initialDetails = {
  first: 'Natasha', middle: '', last: 'Rosales', email: 'natasha.rosales@gmail.com',
  phone: '0917 123 4567', license: 'N01-12-345678', address: '123 Main Street, Batasan Hills, Quezon City, Metro Manila, 1126',
  gender: 'Female', civilStatus: 'Single', houseNumber: '123', street: 'Main Street',
  province: 'Metro Manila', municipality: 'Quezon City', barangay: 'Batasan Hills', zipCode: '1126',
  transmission: 'Automatic',
};
const renewalDetailFields = [
  { key: 'first', label: 'First name', type: 'text' },
  { key: 'last', label: 'Last name', type: 'text' },
  { key: 'email', label: 'Email address', type: 'email' },
  { key: 'phone', label: 'Mobile number', type: 'tel' },
  { key: 'license', label: 'License number', type: 'text' },
  { key: 'address', label: 'Residential address', type: 'text' },
] as const;
type UserType = 'student' | 'nonPro';
type Profile = typeof initialDetails;
type DemoAccount = { email: string; password: string; first: string; last: string; phone: string };
const licenseValidity = 'December 2, 2026';
const button = 'inline-flex min-h-13 items-center justify-center gap-3 rounded-xl px-6 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2';

const field = 'mt-2 min-h-13 min-w-0 w-full rounded-xl border border-slate-400 bg-white px-4 text-base font-normal text-slate-900 placeholder:text-slate-600 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700';
type FeeItem = { label: string; amount: number };
function PaymentBreakdown({ items }: { items: FeeItem[] }) {
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  return (
    <section className="rounded-xl border border-blue-200 bg-blue-50 p-5">
      <h3 className="font-semibold text-blue-950">Payment Breakdown</h3>
      <dl className="mt-3 space-y-3 text-sm">
        {items.map(item => <div key={item.label} className="flex justify-between gap-4"><dt className="text-slate-700">{item.label}</dt><dd className="font-semibold text-slate-900">₱{item.amount.toLocaleString('en-PH')}</dd></div>)}
      </dl>
      <div className="mt-4 flex justify-between border-t border-blue-200 pt-4 font-bold text-blue-950"><span>Total Due</span><span>₱{total.toLocaleString('en-PH')}</span></div>
      <p className="mt-3 text-xs leading-5 text-slate-600">Payment is due through the applicable LTO payment channel. No payment is collected in this demo.</p>
    </section>
  );
}
const studentPermitFees: FeeItem[] = [{ label: 'Application Fee', amount: 100 }, { label: 'Student Permit Fee', amount: 150 }];
const driverLicenseFees: FeeItem[] = [{ label: 'Driver’s License Fee', amount: 585 }];
const renewalFees: FeeItem[] = [{ label: 'Driver’s License Renewal Fee', amount: 585 }];
const revisionFees: FeeItem[] = [{ label: 'Revision Fee', amount: 100 }, { label: 'Card Fee', amount: 225 }];
function Welcome({ onLogin, onRegister }: { onLogin: () => void; onRegister: () => void }) {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#f5f7fb] font-sans text-[#172741]">
      <section className="border-t-4 border-[#b3262e] bg-[#12366b] px-6 pb-10 pt-7 text-white">
        <Brand light/>
        <div className="mt-12">
          <p className="mb-3 text-xs font-semibold tracking-[.14em] text-blue-100">LAND TRANSPORTATION MANAGEMENT SYSTEM</p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight">Your LTO services,<br/>all in one place.</h1>
          <p className="mt-4 text-sm leading-7 text-blue-100">Manage your license, applications, appointments, and driver education with a simpler online experience.</p>
        </div>
      </section>
      <section className="flex flex-1 flex-col justify-center px-6 py-8">
        <h2 className="text-xl font-bold">Welcome to LTMS</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Sign in to continue or create an account to get started.</p>
        <div className="mt-7 space-y-3">
          <button onClick={onRegister} className={`${button} w-full bg-blue-700 text-white hover:bg-blue-800`}>Register Now <Icon name="arrow"/></button>
          <button onClick={onLogin} className={`${button} w-full border border-slate-300 bg-white text-blue-800 hover:bg-blue-50`}>Login</button>
        </div>
      </section>
      <footer className="px-6 pb-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} LTMS Portal · Designed for a better journey.</footer>
    </main>
  );
}
function Register({ onBack, onLogin, onRegister }: { onBack: () => void; onLogin: () => void; onRegister: (account: DemoAccount) => void }) {
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f7fb] font-sans text-[#172741]">
      <section className="border-t-4 border-[#b3262e] bg-[#12366b] px-6 py-7 text-white"><Brand light/><p className="mt-7 border-t border-blue-200/40 pt-5 text-xs font-semibold tracking-[.14em] text-white">CREATE YOUR ACCOUNT</p></section>
      <section className="px-6 py-7">
        <button onClick={onBack} className="mb-5 min-h-11 text-sm font-semibold text-blue-800 underline focus-visible:ring-2">Back to welcome</button>
        <h1 className="text-2xl font-bold tracking-tight">Register Now</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Enter your details to set up your LTMS profile.</p>
        <form className="mt-6 space-y-4" onSubmit={e => {
          e.preventDefault();
          if (password.length < 8) return setError('Use a password with at least 8 characters.');
          if (password !== confirmPassword) return setError('Your passwords do not match.');
          onRegister({ email: email.trim(), password, first: first.trim(), last: last.trim(), phone: phone.trim() });
        }}>
          <label className="block text-sm font-semibold">First Name<input autoComplete="given-name" required value={first} onChange={e => setFirst(e.target.value)} className={field} placeholder="Enter your first name"/></label>
          <label className="block text-sm font-semibold">Last Name<input autoComplete="family-name" required value={last} onChange={e => setLast(e.target.value)} className={field} placeholder="Enter your last name"/></label>
          <label className="block text-sm font-semibold">Email Address<input autoComplete="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className={field} placeholder="name@example.com"/></label>
          <label className="block text-sm font-semibold">Mobile Number<input autoComplete="tel" type="tel" required value={phone} onChange={e => setPhone(e.target.value)} className={field} placeholder="09xx xxx xxxx"/></label>
          <label className="block text-sm font-semibold">Password<input autoComplete="new-password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className={field} placeholder="At least 8 characters"/></label>
          <label className="block text-sm font-semibold">Confirm Password<input autoComplete="new-password" type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className={field} placeholder="Re-enter your password"/></label>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" className={`${button} w-full bg-blue-700 text-white hover:bg-blue-800`}>Create Account <Icon name="arrow"/></button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-600">Already registered? <button onClick={onLogin} className="min-h-11 font-semibold text-blue-800 underline">Login</button></p>
      </section>
    </main>
  );
}
function Login({ onLogin, onBack, onRegister }: { onLogin: (username: string, password: string) => boolean; onBack: () => void; onRegister: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f7fb] font-sans text-[#172741]">
      <section className="border-t-4 border-[#b3262e] bg-[#12366b] px-6 py-7 text-white">
        <Brand light/>
        <div className="mt-7 border-t border-blue-200/40 pt-5"><p className="mb-2 text-xs font-semibold tracking-[.14em] text-white">LAND TRANSPORTATION MANAGEMENT SYSTEM</p><h1 className="text-2xl font-bold leading-tight">Your Licensing Services,<br/>Made Simpler.</h1><p className="mt-3 text-sm leading-6 text-white">Renew, apply, and prepare—one clear step at a time.</p></div>
      </section>
      <section className="px-6 py-8">
        <button onClick={onBack} className="mb-5 min-h-11 text-sm font-semibold text-blue-800 underline focus-visible:ring-2">Back to welcome</button>
        <div className="w-full min-w-0"><h2 className="text-2xl font-bold tracking-tight">Sign In</h2><p className="mt-3 text-sm leading-6 text-slate-700">Access your license applications and appointments.</p>
          <form className="mt-8 space-y-5" onSubmit={e => { e.preventDefault(); if (!onLogin(username.trim(), password)) setError('Incorrect username or password. Please check your sign-in details.'); }}>
            <label className="block text-sm font-semibold" htmlFor="login-user">Email or Username<input id="login-user" autoComplete="username" required value={username} onChange={e => { setUsername(e.target.value); setError(''); }} className={field} placeholder="Enter your email or username"/></label>
            <label className="block text-sm font-semibold" htmlFor="login-password">Password<div className="relative"><input id="login-password" autoComplete="current-password" required type={show ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); setError(''); }} className={`${field} pr-20`} placeholder="Enter your password"/><button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="absolute right-1 top-3 min-h-11 px-3 text-sm text-blue-700 focus-visible:ring-2">{show ? 'Hide' : 'Show'}</button></div></label>
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button type="submit" className={`${button} w-full bg-blue-700 text-white hover:bg-blue-800`}>Sign In <Icon name="arrow"/></button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-600">New to LTMS? <button onClick={onRegister} className="min-h-11 font-semibold text-blue-800 underline">Register now</button></p>
        </div>
      </section>
    </main>
  );
}

function shuffle(questions: Question[]): Question[] {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type Question = {
  q: string;
  options: string[];
  answer: number;
};

const questions: Question[] = [
  { q: "Your license has just expired. Are you still allowed to drive to the nearest LTO to renew your driver's license?", options: ["Yes, so long as you abide with traffic rules", "No", "Yes, so long as you head straight to the nearest licensing office and make no other stops along the way"], answer: 1},
  { q: "Under the Children's Safety on Motorcycles Act, a child below 18 years old can't ride in a two-wheeled motorcycle on public roads unless:", options: ["The child can comfortable reach their feet on the foot peg of the motorcycle, their arms can reach around and grasp the waist of the motorcycle driver, and is wearing the standard protective helmet", "There is a high density of fast moving vehicles or where a speed limit of more than 60 kph is imposed.", "The driver can grasp the waist of the child sitting in front of the driver and when the child is wearing the standard protective helmet."], answer: 0},
  { q: "When can a driver be allowed to use his mobile phone while driving?", options: ["Calling a brother to close all doors before sleeping", "Calling authorities about a malfunctioning traffic light", "Calling authorities to report a crime or road crash"], answer: 2},
  { q: "Who are responsible if a motorcycle was used in the commission of a crime?", options: ["Owner, driver and backrider", "Driver only", "Backrider and driver"], answer: 0},
  { q: "Registration of motor vehicle may be suspended if:", options: ["Motor vehicle is found to be in conformity with regulations", "Motor vehicle is found to be unsightly", "Motor vehicle is not registered to the driver at the time of apprehension"], answer: 1},
  { q: "Where do the collected payments for Motor Vehicle User's Charge go?", options: ["The collected payments shall be used to upgrade or maintain the roads", "The collected payments shall be used for salaries of law enforcers", "The collected payments shall be used for the construction of dikes and dams"], answer: 0},
  { q: "What is the meaning of a flashing yellow traffic light?", options: ["Continue at 40kph", "Stop before the stop line", "Slow down and proceed with caution"], answer: 2},
  { q: "Can you park at a sidewalk?", options: ["No, unless the establishment owner allows parking on the sidewalk", "No, unless authorized by a traffic enforcer", "No"], answer: 2},
  { q: "Warning signs are generally triangular in shape, what should you do upon seeing these?", options: ["Drive on the left of a two-way road", "Drive faster than usual to avoid road crash", "Be cautious and reduce speed as much as possible"], answer: 2},
  { q: "When can a child be exempted to be sitted in a child restraint system?", options: ["If the child has a medical, mental, or psychological condition", "If the child does not want to be in a child restraint system", "If the family is going to a mall"], answer: 0},
  { q: "Who is exempted from Republic Act No. 10666 or Children's Safety on Motorcycle Act?", options: ["Child going to school", "Child who needs to be transported for immediate medical attention", "All of the above"], answer: 1},
  { q: "Is it allowed to drive a motorcycle in a public road pending release of the Certificate of Registration?", options: ["No", "Yes", "Yes, if travel authority is given by the dealer"], answer: 0},
  { q: "What is the initial Driver's License Classification for applicants of new license?", options: ["professional driver's license (PDL)", "Non professional driver's license (NPDL)", "either NPDL or PDL"], answer: 1},
  { q: "A fabricated storage compartment fitted behind the seat of a motorcycle that is considered as a motorcycle accessory:", options: ["Top Box", "Customized Top-Box", "Saddle Bags/Box"], answer: 1},
  { q: "What is the allowed age to apply for a Non Professional driver's license?", options: ["16 years old", "17 years old", "20 years old"], answer: 1},
  { q: "What is the maximum height that a driver can install his mobile phone from the base of the dashboard?", options: ["2 inches", "4 inches", "6 inches"], answer: 1},
  { q: "Who has the authority to confiscate a driver's license during a normal traffic violation?", options: ["LTO Law Enforcement Officers or LTO Deputized Agents", "Anybody, for as long as the violation is within the provisions of R.A. No. 4136", "Anybody, for as long as the traffic enforcer is a permanent employee of the government"], answer: 0},
  { q: "Where can you contest an alleged traffic violation?", options: ["at the traffic adjudication office concerned", "on the street, before the traffic enforcer leaves", "at any adjudication office"], answer: 0},
  { q: "How many hours may a Temporary Operator's Permit (TOP) be used as a temporary driver's license?", options: ["72 hours", "48 hours", "24 hours"], answer: 0},
  { q: "Can a driver be given a 10-year validity license if he/she has traffic violation/s?", options: ["No", "Yes", "Yes - if all penalties are paid 15 days prior to renewal"], answer: 0},
  { q: "What violation that may be applied if a driver passed the three field sobriety test?", options: ["disregarding traffic sign", "driving under the influence", "the initial traffic violation"], answer: 2},
  { q: "Are you allowed to park at a bus or jeepney stop?", options: ["Yes, if permitted by the owner of establishment", "Yes", "No"], answer: 2},
  {q: "What shall be the validity of a license that a driver may have if he/she has traffic violation at the time of renewal?", options: ["10 years validity", "5 years validity", "3 years validity"], answer: 1},
  { q: "Motorcycle top box specifically designed for motorcycles and approved by DTI may not be subjected for inspection, registration or apprehension provided that:", options: ["It is securely attached to the motorcycle", "It has a maximum capacity of two (2) full-faced helmets", "All of the Above"], answer: 2},
  { q: "Which of the following is a quality of a defensive driver?", options: ["drivers who knows how to properly use clutch and brake pedals while driving", "drivers that are using the basic knowledge of vehicle maintenance", "driver who continues to drive even with flat tires to avoid an impounding ticket"], answer: 1}
];

function downloadCertificate(learner: string, score: number, total: number, issued: string) {
  const safe = (s: string) => s.replace(/[^\x20-\x7E]/g, "'").replace(/([\\()])/g, '\\$1');
  const line = (s: string, size: number, y: number) => `BT /F1 ${size} Tf 65 ${y} Td (${safe(s)}) Tj ET`;
  const stream = [
    '0.08 0.20 0.43 RG 3 w 35 35 542 722 re S',
    '0.08 0.20 0.43 rg',
    line('LTMS / CDE LEARNING', 14, 710),
    line('Certificate of Practice Completion', 23, 645),
    line('CDE Renewal Practice Exam', 18, 605),
    line('This acknowledges that', 13, 540),
    line(learner, 22, 500),
    line(`scored ${score} out of ${total} (${Math.round(score / total * 100)}%).`, 16, 450),
    line('Practice Passing Benchmark: 80%', 13, 415),
    line(`Completed: ${issued}`, 12, 365),
    line('Comprehensive Driver Education', 15, 245),
    line('Road Safety and Responsible Driving', 12, 215),
  ].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${object}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map(n => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url; a.download = 'CDE-Practice-Certificate.pdf'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function CdeExam({ learner }: { learner: string }) {
  const [started, setStarted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState(() => shuffle([...questions]));
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [completedAt, setCompletedAt] = useState('');
  const resultRef = useRef<HTMLHeadingElement>(null);
  const answered = Object.keys(answers).length;
  const score = quizQuestions.filter((q, i) => answers[i] === q.answer).length;
  const passingScore = Math.ceil(questions.length * .8);
  const passed = score >= passingScore;
  function reset() { setQuizQuestions(shuffle([...questions])); setAnswers({}); setSubmitted(false); setStarted(true); setError(''); }
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon name="book" className="h-6 w-6"/></span><h2 className="text-2xl font-bold">{text.title('CDE renewal practice exam')}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Review road safety and responsible driving before your Comprehensive Driver’s Education validation exam.</p></div><span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">{questions.length} Questions</span></div>
      <div className="my-6 rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm leading-7 text-blue-900"><strong>Passing Score: 80%.</strong> Answer at least {passingScore} of {questions.length} questions correctly. The LTO CDE validation exam uses a 20/25 benchmark. <a href="https://portal.lto.gov.ph/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold underline focus-visible:ring-2">View CDE Learning Resources</a></div>
      {!started ? <button className={`${button} bg-blue-700 text-white`} onClick={() => setStarted(true)}>Start practice exam <Icon name="arrow"/></button> : <>
        {submitted ? <div role="status" className={`mb-7 rounded-xl border p-6 ${passed ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}><h3 ref={resultRef} tabIndex={-1} className="text-2xl font-bold outline-none">{passed ? 'Passed — well done!' : 'Not passed — keep practicing'}</h3><p className="mt-3 text-lg font-semibold">{score}/{questions.length} correct · {Math.round(score / questions.length * 100)}%</p><p className="mt-2 text-sm leading-6">Passing score: {passingScore}/{questions.length} (80%). Review the explanations below, then try again.</p><button className={`${button} mt-5 border border-current`} onClick={reset}>Retake practice exam</button></div> : <div className="sticky top-0 z-10 mb-6 border-b border-slate-200 bg-white py-4"><div className="mb-3 flex justify-between text-sm font-semibold"><span>Your progress</span><span>{answered}/{questions.length} answered</span></div><progress aria-label="Questions answered" value={answered} max={questions.length} className="h-2 w-full accent-blue-700"/></div>}
        {submitted && passed && <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-5"><h3 className="text-base font-semibold">Your Practice Certificate</h3><p className="mt-2 text-sm leading-6 text-slate-600">Issued to {learner}. Your score and completion date are included in the PDF.</p><button type="button" onClick={() => downloadCertificate(learner, score, questions.length, completedAt)} className={`${button} mt-4 w-full bg-blue-700 px-3 text-white`}>Download Certificate (PDF)</button></div>}
        <form onSubmit={e => { e.preventDefault(); if (answered !== questions.length) { setError('Answer every question before submitting.'); return; } setCompletedAt(new Date().toLocaleString('en-PH')); setSubmitted(true); setError(''); setTimeout(() => resultRef.current?.focus(), 0); }}>
          <div className="space-y-6">{quizQuestions.map((q, i) => <fieldset key={q.q} className="rounded-xl border border-slate-200 p-5"><legend className="px-2 text-sm font-semibold leading-7">{i + 1}. {q.q}</legend><div className="space-y-2">{q.options.map((option, j) => <label key={option} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm leading-6 ${answers[i] === j ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-slate-200'}`}><input type="radio" name={`question-${i}`} checked={answers[i] === j} disabled={submitted} onChange={() => { setAnswers({ ...answers, [i]: j }); setError(''); }} className="h-4 w-4 shrink-0 accent-blue-700"/>{option}</label>)}</div>{submitted && <p className={`mt-4 text-sm leading-7 ${answers[i] === q.answer ? 'text-emerald-800' : 'text-red-800'}`}><strong>{answers[i] === q.answer ? 'Correct.' : `Incorrect. Correct answer: ${q.options[q.answer]}.`}</strong></p>}</fieldset>)}</div>
          {error && <p role="alert" className="mt-5 text-sm text-red-700">{error}</p>}
          {!submitted && <button type="submit" className={`${button} mt-7 bg-blue-700 text-white`}>Submit answers <Icon name="arrow"/></button>}
        </form>
      </>}
    </section>
  );
}

const applicationTypes = [
  { title: 'Student driver’s permit', description: 'Begin your driving journey with supervised learning.', requirements: ['Proof of identity / birth certificate', 'Theoretical Driving Course (TDC) certificate', 'Medical certificate'], note: 'For eligible Filipino applicants, the minimum age is generally 16. Minors need parental or guardian consent and supporting identification.' },
  { title: 'Driver’s license', description: 'Apply for a new non-professional or professional license.', requirements: ['Valid student permit / existing license, as applicable', 'Practical Driving Course (PDC) certificate, as applicable', 'Medical certificate'], note: 'New non-professional applicants generally need a student permit held for at least one month. Professional applications have additional eligibility and experience requirements.' },
  { title: 'Conductor’s license', description: 'Prepare to work as a public transport conductor.', requirements: ['Proof of identity / birth certificate', 'Medical certificate', 'Required clearance documents, as applicable'], note: 'Applicants generally must be at least 18, medically fit, and pass the required conductor’s examination. Verify the current clearance requirements with your LTO branch.' },
].map(item => ({ ...item, title: text.title(item.title), requirements: item.requirements.map(text.title) }));
const addressOptions: Record<string, Record<string, Record<string, string>>> = {
  'Metro Manila': {
    'Quezon City': { 'Batasan Hills': '1126', Commonwealth: '1121' },
    Manila: { Ermita: '1000', 'Tondo I': '1012' },
  },
  Bulacan: { Malolos: { Atlag: '3000', Bulihan: '3000' }, Meycauayan: { 'Bahay Pare': '3020' } },
  Cavite: { Bacoor: { 'Molino III': '4102', Poblacion: '4102' }, Dasmariñas: { Salitran: '4114' } },
  Rizal: { Antipolo: { 'Dela Paz': '1870', 'San Roque': '1870' }, Cainta: { 'San Isidro': '1900' } },
};
function ageOnDate(birthDate: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return null;
  const [year, month, day] = birthDate.split('-').map(Number);
  const today = new Date();
  const birth = new Date(year, month - 1, day);
  if (Number.isNaN(birth.getTime()) || birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day || birth > today) return null;
  let age = today.getFullYear() - year;
  if (today.getMonth() < month - 1 || (today.getMonth() === month - 1 && today.getDate() < day)) age--;
  return age;
}
function isUnder18(birthDate: string): boolean {
  const age = ageOnDate(birthDate);
  return age !== null && age < 18;
}
function NewApplication({ userType }: { userType: UserType }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [birth, setBirth] = useState('');
  const [permitIssueDate, setPermitIssueDate] = useState('');
  const [category, setCategory] = useState('Non-professional');
  const [documents, setDocuments] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const titleRef = useRef<HTMLHeadingElement>(null);
  const type = selected === null ? null : applicationTypes[selected];
  const availableApplications = userType === 'student' ? applicationTypes.slice(0, 2) : applicationTypes;
  const requiredDocuments = type ? [
    ...type.requirements,
    ...(selected === 0 && isUnder18(birth) ? ['Parent/Guardian Consent Form', 'Parent/Guardian Valid ID'] : []),
  ] : [];
  const move = (s: number) => { setStage(s); setError(''); setTimeout(() => titleRef.current?.focus(), 0); };
  function nextStage() {
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !birth || birth > new Date().toLocaleDateString('en-CA')) return setError('Enter your full name, a valid email, and a valid date of birth.');
    if (selected === 1) {
      const age = ageOnDate(birth);
      const minimumAge = category === 'Professional' ? 18 : 17;
      if (age === null || age < minimumAge) return setError(`Applicants for a ${category.toLowerCase()} license must be at least ${minimumAge}.`);
      if (!permitIssueDate) return setError('Enter the issue date on your student permit.');
      const eligibleDate = new Date(`${permitIssueDate}T00:00:00`);
      eligibleDate.setMonth(eligibleDate.getMonth() + 1);
      if (Number.isNaN(eligibleDate.getTime()) || eligibleDate > new Date(`${new Date().toLocaleDateString('en-CA')}T00:00:00`)) return setError('Your student permit must have been held for at least one month.');
    }
    if (!requiredDocuments.every(r => documents[r])) return setError('Select each supporting document to continue.');
    move(1);
  }
  function submit() {
    if (!consent) return setError('Please confirm that your application details are correct.');
    const ref = `APP-${Date.now().toString(36).toUpperCase()}`;
    const fees = selected === 0 ? studentPermitFees : driverLicenseFees;
    try {
      const history = JSON.parse(localStorage.getItem('ltms-applications') || '[]');
      localStorage.setItem('ltms-applications', JSON.stringify([...history, { reference: ref, type: type?.title, category: selected === 1 ? category : undefined, name, email, birth, permitIssueDate: selected === 1 ? permitIssueDate : undefined, documents, fees, createdAt: new Date().toISOString() }]));
      setReference(ref); move(2);
    } catch { setError('Could not save the application in this browser. Please allow local storage and try again.'); }
  }
  return (
    <section>
      {!type ? <><div className="mb-6 rounded-xl bg-blue-50 p-5 text-sm leading-7 text-blue-900">Choose the license or permit you need, then review its requirements before you begin.</div><div className="grid gap-4">{availableApplications.map((item, i) => <article key={item.title} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"><span className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon name={i === 0 ? 'book' : 'card'}/></span><h2 className="text-xl font-semibold">{item.title}</h2><p className="mb-6 mt-3 text-sm leading-7 text-slate-600">{item.description}</p><button className={`${button} mt-auto bg-blue-700 text-white`} onClick={() => { setSelected(i); move(0); }}>Start Application <Icon name="arrow" className="h-4 w-4"/></button></article>)}</div></> :
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <button onClick={() => { setSelected(null); setStage(0); setDocuments({}); setConsent(false); setReference(''); setError(''); }} className="mb-5 min-h-11 text-sm font-semibold text-blue-700 focus-visible:ring-2">← All application types</button>
          <h2 ref={titleRef} tabIndex={-1} className="text-2xl font-bold outline-none">{type.title}</h2>
          <ol aria-label="Application Progress" className="my-6 flex flex-wrap gap-2">{['Details & Documents', 'Review', 'Confirmation'].map((label, i) => <li key={label} aria-current={stage === i ? 'step' : undefined} className={`rounded-full px-3 py-2 text-xs ${stage === i ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600'}`}>{i + 1}. {label}</li>)}</ol>
          {stage === 0 ? <><div className="mb-6 rounded-lg bg-blue-50 p-4 text-sm leading-7 text-blue-900">{type.note}</div>
            <div className="grid gap-5">
              <label className="text-sm font-medium">Full Legal Name<input required value={name} onChange={e => setName(e.target.value)} className={field} autoComplete="name"/></label>
              <label className="text-sm font-medium">Email Address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} className={field} autoComplete="email"/></label>
              <label className="text-sm font-medium">Date of Birth<input required type="date" max={new Date().toLocaleDateString('en-CA')} value={birth} onChange={e => {
                const nextBirth = e.target.value;
                setBirth(nextBirth);
                if (selected === 0 && !isUnder18(nextBirth)) setDocuments(prev => {
                  const next = { ...prev };
                  delete next['Parent/Guardian Consent Form'];
                  delete next['Parent/Guardian Valid ID'];
                  return next;
                });
              }} className={field}/></label>
              {selected === 1 && <>
                <label className="text-sm font-medium">License Category<select value={category} onChange={e => setCategory(e.target.value)} className={field}><option>Non-professional</option><option>Professional</option></select></label>
                <label className="text-sm font-medium">Student Permit Issue Date<input required type="date" max={new Date().toLocaleDateString('en-CA')} value={permitIssueDate} onChange={e => setPermitIssueDate(e.target.value)} className={field}/><span className="mt-2 block text-xs font-normal text-slate-600">Your student permit must have been held for at least one month.</span></label>
              </>}
            </div>
            <h3 className="mb-4 mt-8 text-base font-semibold">Supporting Documents</h3><p className="mb-5 text-sm text-slate-600">PDF, JPG, or PNG, up to 5 MB per file.</p>
            <div className="space-y-4">{requiredDocuments.map(r => <label key={r} className="block rounded-lg border border-dashed border-slate-300 p-4 text-sm font-medium">{r}<input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-3 block min-h-11 w-full max-w-full text-sm file:mr-3 file:min-h-11 file:rounded file:border-0 file:bg-blue-50 file:px-3 file:text-blue-800" onChange={e => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 5 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(f.name)) { setError('Choose a PDF, JPG, or PNG no larger than 5 MB.'); e.target.value = ''; setDocuments(prev => { const next = { ...prev }; delete next[r]; return next; }); return; } setDocuments({ ...documents, [r]: f.name }); setError(''); }}/></label>)}</div>
            <button className={`${button} mt-7 bg-blue-700 text-white`} onClick={nextStage}>Review application <Icon name="arrow"/></button>
          </> : stage === 1 ? <>
            <dl className="space-y-4">{[['Application', type.title], ...(selected === 1 ? [['Category', category], ['Student permit issued', permitIssueDate]] : []), ['Applicant', name], ['Email', email], ['Date of birth', birth], ...requiredDocuments.map(document => [document, documents[document]])].map(([key, value]) => <div key={key} className="flex flex-wrap justify-between gap-3 border-b border-slate-100 pb-4 text-sm"><dt className="text-slate-600">{key}</dt><dd className="break-all font-medium">{value}</dd></div>)}</dl>
            <label className="my-6 flex min-h-11 items-start gap-3 text-sm leading-7"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1.5 h-4 w-4 shrink-0 accent-blue-700"/>I have reviewed my application and confirm that the details are correct.</label>
            <div className="mt-5"><PaymentBreakdown items={selected === 0 ? studentPermitFees : driverLicenseFees}/></div>
            <div className="flex flex-wrap gap-3"><button className={`${button} border border-slate-300`} onClick={() => move(0)}>Edit Details</button><button className={`${button} bg-blue-700 text-white`} onClick={submit}>Submit Application <Icon name="check"/></button></div>
          </> : <div className="space-y-5"><div className="rounded-xl bg-emerald-50 p-7 text-emerald-900"><Icon name="check" className="mb-4 h-9 w-9"/><h3 className="text-xl font-semibold">Application Submitted</h3><p className="mt-3 text-sm leading-7">Reference: <strong>{reference}</strong><br/>{type.title} · {name}<br/>Your application has been saved on this browser.</p></div><PaymentBreakdown items={selected === 0 ? studentPermitFees : driverLicenseFees}/></div>}
          {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        </div>}
    </section>
  );
}

function Licensing({ profile }: { profile: Profile }) {
  const [stage, setStage] = useState(0);
  const [form, setForm] = useState(profile);
  const [changes, setChanges] = useState({ transmission: false, personal: false, address: false });
  const [document, setDocument] = useState('');
  const [branch, setBranch] = useState(branches[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('9:00 AM');
  const [accepted, setAccepted] = useState(false);
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const municipalities = Object.keys(addressOptions[form.province] ?? {});
  const barangays = addressOptions[form.province]?.[form.municipality] ?? {};
  const changeLabels = [
    changes.transmission && 'Transmission type',
    changes.personal && 'Personal details',
    changes.address && 'Residential address',
  ].filter(Boolean) as string[];
  function move(next: number) {
    setStage(next);
    setError('');
    setTimeout(() => heading.current?.focus(), 0);
  }
  function updateAddress(province: string, municipality?: string, barangay?: string) {
    const cities = Object.keys(addressOptions[province] ?? {});
    const nextMunicipality = municipality ?? cities[0] ?? '';
    const areas = addressOptions[province]?.[nextMunicipality] ?? {};
    const nextBarangay = barangay ?? Object.keys(areas)[0] ?? '';
    setForm({ ...form, province, municipality: nextMunicipality, barangay: nextBarangay, zipCode: areas[nextBarangay] ?? '' });
  }
  function next() {
    if (stage === 0 && !Object.values(changes).some(Boolean)) return setError('Choose at least one type of license revision.');
    if (stage === 1) {
      if (changes.personal && (!form.first.trim() || !form.last.trim() || !form.gender || !form.civilStatus)) return setError('Complete the required personal details.');
      if (changes.address && (!form.houseNumber.trim() || !form.street.trim() || !form.province || !form.municipality || !form.barangay || !form.zipCode)) return setError('Complete every required address field.');
    }
    if (stage === 2 && !document) return setError('Upload a supporting document to continue.');
    if (stage === 3 && (!date || date < localDate())) return setError('Choose today or a future appointment date.');
    if (stage === 4) {
      if (!accepted) return setError('Confirm that you have reviewed the revision application.');
      const id = `REV-${Date.now().toString(36).toUpperCase()}`;
      try {
        const history = JSON.parse(localStorage.getItem('ltms-license-revisions') || '[]');
        localStorage.setItem('ltms-license-revisions', JSON.stringify([...history, { reference: id, changes, details: form, document, branch, date, time, fees: revisionFees, createdAt: new Date().toISOString() }]));
        setReference(id);
        move(5);
        return;
      } catch {
        return setError('Could not submit the revision in this browser. Please allow local storage and try again.');
      }
    }
    move(stage + 1);
  }
  const stages = ['Select Changes', 'Revision Details', 'Supporting Documents', 'Appointment', 'Review & Payment', 'Confirmation'];
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[.14em] text-blue-700">License Revision Application</p>
      <h2 ref={heading} tabIndex={-1} className="mt-2 text-2xl font-bold outline-none">{stages[stage]}</h2>
      <ol aria-label="Revision Application Progress" className="my-5 flex flex-wrap gap-2">{stages.map((label, index) => <li key={label} aria-current={stage === index ? 'step' : undefined} className={`rounded-full px-3 py-2 text-xs ${stage === index ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600'}`}>{index + 1}. {label}</li>)}</ol>
      {stage === 0 && <div className="space-y-3">
        <p className="mb-4 text-sm leading-6 text-slate-600">Select one or more details you want to revise. Your current profile will not change until the request is processed.</p>
        {([
          ['transmission', 'Transmission type', 'Request a change between automatic and manual transmission.'],
          ['personal', 'Personal details', 'Request a correction or update to your name, gender, or civil status.'],
          ['address', 'Residential address', 'Request an update to your house number, street, and location.'],
        ] as const).map(([key, title, description]) => <label key={key} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4"><input type="checkbox" checked={changes[key]} onChange={e => setChanges({ ...changes, [key]: e.target.checked })} className="mt-1 h-4 w-4 accent-blue-700"/><span><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{description}</span></span></label>)}
      </div>}
      {stage === 1 && <div className="space-y-5">
        {changes.transmission && <label className="block text-sm font-medium">Requested Transmission Type<select value={form.transmission} onChange={e => setForm({ ...form, transmission: e.target.value })} className={field}><option>Automatic</option><option>Manual</option></select></label>}
        {changes.personal && <section className="space-y-4 rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">Updated Personal Details</h3>
          <label className="block text-sm font-medium">First Name<input required value={form.first} onChange={e => setForm({ ...form, first: e.target.value })} className={field}/></label>
          <label className="block text-sm font-medium">Middle Name<input value={form.middle} onChange={e => setForm({ ...form, middle: e.target.value })} className={field}/></label>
          <label className="block text-sm font-medium">Last Name<input required value={form.last} onChange={e => setForm({ ...form, last: e.target.value })} className={field}/></label>
          <label className="block text-sm font-medium">Gender<select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} className={field}><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label>
          <label className="block text-sm font-medium">Civil Status<select value={form.civilStatus} onChange={e => setForm({ ...form, civilStatus: e.target.value })} className={field}><option>Single</option><option>Married</option><option>Widowed</option><option>Separated</option></select></label>
        </section>}
        {changes.address && <section className="space-y-4 rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">Updated Residential Address</h3>
          <label className="block text-sm font-medium">House Number<input required value={form.houseNumber} onChange={e => setForm({ ...form, houseNumber: e.target.value })} className={field}/></label>
          <label className="block text-sm font-medium">Street<input required value={form.street} onChange={e => setForm({ ...form, street: e.target.value })} className={field}/></label>
          <label className="block text-sm font-medium">Province<select value={form.province} onChange={e => updateAddress(e.target.value)} className={field}>{Object.keys(addressOptions).map(province => <option key={province}>{province}</option>)}</select></label>
          <label className="block text-sm font-medium">Municipality / City<select value={form.municipality} onChange={e => updateAddress(form.province, e.target.value)} className={field}>{municipalities.map(municipality => <option key={municipality}>{municipality}</option>)}</select></label>
          <label className="block text-sm font-medium">Barangay<select value={form.barangay} onChange={e => updateAddress(form.province, form.municipality, e.target.value)} className={field}>{Object.keys(barangays).map(barangay => <option key={barangay}>{barangay}</option>)}</select></label>
          <label className="block text-sm font-medium">ZIP Code<input readOnly value={barangays[form.barangay] ?? form.zipCode} className={`${field} bg-slate-100`}/></label>
        </section>}
      </div>}
      {stage === 2 && <div className="rounded-xl border border-dashed border-slate-300 p-4">
        <p className="text-sm leading-6 text-slate-600">Upload a supporting document related to your selected revision, such as identity or address evidence. PDF, JPG, or PNG, up to 5 MB.</p>
        <label className="mt-4 block text-sm font-medium">Supporting Document<input required type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-2 block min-h-11 w-full text-sm file:mr-3 file:min-h-11 file:rounded file:border-0 file:bg-blue-50 file:px-3 file:text-blue-800" onChange={e => {
          const file = e.target.files?.[0];
          if (!file) return;
          if (file.size > 5 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(file.name)) {
            setDocument('');
            setError('Choose a PDF, JPG, or PNG no larger than 5 MB.');
            e.target.value = '';
            return;
          }
          setDocument(file.name);
          setError('');
        }}/></label>
        {document && <p className="mt-3 text-sm text-emerald-800">Selected: {document}</p>}
      </div>}
      {stage === 3 && <div className="space-y-4">
        <p className="text-sm leading-6 text-slate-600">Choose a branch and appointment date to submit your revision request.</p>
        <label className="block text-sm font-medium">LTO Branch<select value={branch} onChange={e => setBranch(e.target.value)} className={field}>{branches.map(item => <option key={item}>{item}</option>)}</select></label>
        <label className="block text-sm font-medium">Appointment Date<input type="date" required min={localDate()} value={date} onChange={e => setDate(e.target.value)} className={field}/></label>
        <label className="block text-sm font-medium">Preferred Time<select value={time} onChange={e => setTime(e.target.value)} className={field}>{['9:00 AM', '10:00 AM', '1:00 PM', '2:00 PM'].map(item => <option key={item}>{item}</option>)}</select></label>
      </div>}
      {stage === 4 && <div className="space-y-5">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-3 border-b border-slate-100 pb-3"><dt className="text-slate-600">Revision Requested</dt><dd className="text-right font-medium">{changeLabels.join(', ')}</dd></div>
          {changes.transmission && <div className="flex justify-between gap-3 border-b border-slate-100 pb-3"><dt className="text-slate-600">Transmission</dt><dd className="font-medium">{form.transmission}</dd></div>}
          {changes.personal && <div className="flex justify-between gap-3 border-b border-slate-100 pb-3"><dt className="text-slate-600">Name</dt><dd className="font-medium">{[form.first, form.middle, form.last].filter(Boolean).join(' ')}</dd></div>}
          {changes.address && <div className="flex justify-between gap-3 border-b border-slate-100 pb-3"><dt className="text-slate-600">Address</dt><dd className="max-w-[65%] text-right font-medium">{[form.houseNumber, form.street, form.barangay, form.municipality, form.province, form.zipCode].filter(Boolean).join(', ')}</dd></div>}
          <div className="flex justify-between gap-3 border-b border-slate-100 pb-3"><dt className="text-slate-600">Supporting Document</dt><dd className="font-medium">{document}</dd></div>
          <div className="flex justify-between gap-3 border-b border-slate-100 pb-3"><dt className="text-slate-600">Appointment</dt><dd className="text-right font-medium">{branch}<br/>{date} · {time}</dd></div>
        </dl>
        <PaymentBreakdown items={revisionFees}/>
        <label className="flex min-h-11 items-start gap-3 text-sm leading-6"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-blue-700"/>I confirm these revision details are correct and understand the amount due.</label>
      </div>}
      {stage === 5 && <div className="space-y-5">
        <div className="rounded-xl bg-emerald-50 p-6 text-emerald-900"><Icon name="check" className="mb-3 h-8 w-8"/><h3 className="text-xl font-semibold">Revision Application Submitted</h3><p className="mt-2 text-sm leading-6">Reference: <strong>{reference}</strong><br/>Your current license details have not been changed. The revision is a request awaiting processing.</p></div>
        <PaymentBreakdown items={revisionFees}/>
      </div>}
      {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {stage < 5 && <div className="mt-6 flex justify-between gap-3 border-t border-slate-200 pt-4">
        <button className={`${button} border border-slate-300`} disabled={stage === 0} onClick={() => move(stage - 1)}>Back</button>
        <button className={`${button} bg-blue-700 text-white`} onClick={next}>{stage === 4 ? 'Submit Revision Application' : 'Continue'} <Icon name={stage === 4 ? 'check' : 'arrow'}/></button>
      </div>}
    </section>
  );
}

type Appointment = { id: string; service: string; branch: string; date: string; time: string; updated: string };
const branches = ['LTO Quezon City Licensing Center', 'LTO East Avenue Licensing Center', 'LTO San Juan Licensing Center'];
const localDate = () => new Date().toLocaleDateString('en-CA');
function Appointments({ onSelect, onChange, lockedService, serviceOptions }: { onSelect?: (appointment: Appointment) => void; onChange?: (records: Appointment[]) => void; lockedService?: string; serviceOptions?: string[] }) {
  const [records, setRecords] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('ltms-demo-appointments');
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every(r => r && typeof r.id === 'string' && typeof r.service === 'string' && typeof r.branch === 'string' && typeof r.date === 'string' && typeof r.time === 'string' && typeof r.updated === 'string')) return parsed;
      }
    } catch { /* Start with an empty list if local data is unavailable. */ }
    return [];
  });
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [service, setService] = useState(serviceOptions?.[0] ?? 'Driver’s License Renewal');
  const [branch, setBranch] = useState(branches[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('9:00 AM');
  const [deleting, setDeleting] = useState<string | null>(null);
  const [lastDeleted, setLastDeleted] = useState<Appointment | null>(null);
  const [message, setMessage] = useState('');
  const formRef = useRef<HTMLInputElement>(null);
  const visibleRecords = lockedService
    ? records.filter(record => record.service === lockedService)
    : serviceOptions
      ? records.filter(record => serviceOptions.includes(record.service))
      : records;
  function persist(next: Appointment[], message: string) {
    try { localStorage.setItem('ltms-demo-appointments', JSON.stringify(next)); setRecords(next); onChange?.(next); setMessage(message); return true; }
    catch { setMessage('Could not save changes. Enable browser storage and try again.'); return false; }
  }
  function start(record?: Appointment) {
    setEditing(record?.id ?? null); setService(lockedService ?? record?.service ?? serviceOptions?.[0] ?? 'Driver’s License Renewal');
    setBranch(record?.branch ?? branches[0]); setDate(record?.date ?? ''); setTime(record?.time ?? '9:00 AM');
    setOpen(true); setMessage(''); setDeleting(null);
    setTimeout(() => formRef.current?.focus(), 0);
  }
  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900"><strong>{lockedService ? 'Your Renewal Appointment' : 'Manage Your Schedule'}</strong><p className="mt-1">{lockedService ? 'Choose your branch, date, and time. The service is fixed to your license renewal.' : 'Create an appointment or update an existing schedule.'}</p></div>
      <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">Appointments <span className="text-sm text-slate-600">({visibleRecords.length})</span></h2><button onClick={() => start()} className={`${button} bg-blue-700 px-4 text-white`}>+ Create</button></div>
      {message && <div role="status" className="rounded-xl border border-slate-300 bg-white p-4 text-sm leading-6 text-slate-900"><p>{message}</p>{lastDeleted && <button className="mt-2 min-h-11 rounded-lg px-3 font-semibold text-blue-800 underline focus-visible:ring-2" onClick={() => { if (records.some(r => r.branch === lastDeleted.branch && r.date === lastDeleted.date && r.time === lastDeleted.time)) { setMessage('An appointment now uses this time. Edit or delete that appointment before restoring this one.'); return; } if (persist([...records, lastDeleted], 'Appointment restored locally.')) { setOpen(false); setEditing(null); setLastDeleted(null); } }}>Undo Deletion</button>}</div>}
      {open && <form onSubmit={e => {
        e.preventDefault();
        if (!date || date < localDate()) return setMessage('Choose today or a future date.');
        if (records.some(r => r.id !== editing && r.branch === branch && r.date === date && r.time === time)) return setMessage('You already have an appointment at that branch, date, and time.');
        const record = { id: editing ?? `APT-${Date.now().toString(36).toUpperCase()}`, service: lockedService ?? service, branch, date, time, updated: new Date().toISOString() };
        const next = editing ? records.map(r => r.id === editing ? record : r) : [...records, record];
        if (persist(next, editing ? 'Appointment details updated on this browser.' : 'Appointment details saved on this browser.')) { setOpen(false); setEditing(null); onSelect?.(record); }
      }} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-base font-semibold">{editing ? 'Edit Appointment' : 'Create Appointment'}</h3>
        <label className="block text-sm font-medium">Appointment Date<input ref={formRef} type="date" required min={localDate()} value={date} onChange={e => setDate(e.target.value)} className={field}/></label>
        <label className="block text-sm font-medium">Service{lockedService ? <><input value={lockedService} readOnly aria-describedby="locked-service-help" className={`${field} bg-slate-100 font-semibold`}/><span id="locked-service-help" className="mt-2 flex items-center gap-2 text-sm leading-6 text-slate-700"><Icon name="shield" className="h-4 w-4"/>Set by your selected renewal service.</span></> : <select value={service} onChange={e => setService(e.target.value)} className={field}>{(serviceOptions ?? ['Driver’s License Renewal', ...applicationTypes.map(t => t.title)]).map(s => <option key={s}>{s}</option>)}</select>}</label>
        <label className="block text-sm font-medium">LTO Branch<select value={branch} onChange={e => setBranch(e.target.value)} className={field}>{branches.map(b => <option key={b}>{b}</option>)}</select></label>
        <label className="block text-sm font-medium">Preferred Time<select value={time} onChange={e => setTime(e.target.value)} className={field}>{['9:00 AM', '10:00 AM', '1:00 PM', '2:00 PM'].map(t => <option key={t}>{t}</option>)}</select></label>
        <div className="flex flex-wrap gap-2"><button type="submit" className={`${button} bg-blue-700 px-4 text-white`}>{editing ? 'Save Changes' : 'Save Appointment'}</button><button type="button" className={`${button} border border-slate-300 px-4`} onClick={() => { setOpen(false); setEditing(null); }}>Cancel</button></div>
      </form>}
      {!visibleRecords.length && !open && <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-9 text-center"><Icon name="calendar" className="mx-auto mb-4 h-9 w-9 text-blue-700"/><h3 className="font-semibold">Your Schedule Starts Here</h3><p className="mt-2 text-sm leading-6 text-slate-600">Tap Create to add your appointment details.</p></div>}
      {visibleRecords.map(record => <article key={record.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="mb-3 flex items-center gap-2 text-xs font-semibold text-blue-700"><Icon name="calendar" className="h-4 w-4"/>APPOINTMENT DETAILS</div><h3 className="text-base font-semibold">{record.service}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{record.branch}</p><p className="mt-3 text-sm font-semibold">{record.date} · {record.time}</p><p className="mt-2 break-all text-xs leading-5 text-slate-600">{record.id.replace(/^DEMO-/, 'APT-')}<br/>Updated {new Date(record.updated).toLocaleString('en-PH')}</p>
        {deleting === record.id ? <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3"><p className="text-sm leading-6 text-red-900">Delete this appointment? You can undo this while you stay on this screen.</p><div className="mt-2 flex flex-wrap gap-2"><button className={`${button} bg-red-700 px-4 text-white`} onClick={() => { if (persist(records.filter(r => r.id !== record.id), 'Appointment deleted.')) { setLastDeleted(record); setDeleting(null); if (editing === record.id) { setOpen(false); setEditing(null); } } }}>Delete</button><button className={`${button} px-4`} onClick={() => setDeleting(null)}>Keep Appointment</button></div></div> : <div className="mt-4 flex flex-wrap gap-2"><button className={`${button} border border-slate-400 px-4`} onClick={() => start(record)}>Edit</button><button className={`${button} px-4 text-red-800`} onClick={() => setDeleting(record.id)}>Delete</button>{onSelect && record.service === 'Driver’s License Renewal' && <button disabled={record.date < localDate()} className={`${button} bg-blue-700 px-4 text-white disabled:bg-slate-200 disabled:text-slate-700`} onClick={() => onSelect(record)}>Use for Renewal</button>}</div>}
      </article>)}
    </section>
  );
}

function Portal() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [authView, setAuthView] = useState<'welcome' | 'login' | 'register'>('welcome');
  const [account, setAccount] = useState<DemoAccount | null>(null);
  const [userType, setUserType] = useState<UserType>('nonPro');
  const [step, setStep] = useState(0);
  const [view, setView] = useState('Overview');
  const [mobileNav, setMobileNav] = useState(false);
  const [details, setDetails] = useState(initialDetails);
  const [files, setFiles] = useState<Record<string, string>>({});
  const [branch, setBranch] = useState('LTO Quezon City Licensing Center');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('9:00 AM');
  const [accepted, setAccepted] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [finished, setFinished] = useState(false);
  const [appointmentId, setAppointmentId] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const today = new Date().toLocaleDateString('en-CA');
  const errors: Record<string, string> = {
    first: details.first.trim() ? '' : 'Enter your first name.',
    last: details.last.trim() ? '' : 'Enter your last name.',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) ? '' : 'Enter a valid email address.',
    phone: /^09\d{9}$/.test(details.phone.replace(/\s/g, '')) ? '' : 'Enter an 11-digit Philippine mobile number.',
    license: details.license.trim() ? '' : 'Enter your license number.',
    address: details.address.trim() ? '' : 'Enter your address.',
  };
  function syncAppointments(records: Appointment[]) {
    if (!appointmentId) return;
    const selected = records.find(record => record.id === appointmentId);
    if (!selected || selected.service !== 'Driver’s License Renewal') { setDate(''); setAppointmentId(''); return; }
    setBranch(selected.branch); setDate(selected.date); setTime(selected.time);
  }
  function navigate(next: number) { setStep(Math.min(Math.max(next, 0), steps.length - 1)); setError(''); setTimeout(() => heading.current?.focus(), 0); }
  function save() {
    try {
      localStorage.setItem('ltms-renewal-draft', JSON.stringify({ step, details, branch, date, time, files, ready, appointmentId }));
      setNotice('Draft saved on this browser.');
    } catch { setNotice('Your browser could not save this draft. Keep this page open to continue.'); }
  }
  function restore() {
    try {
      const raw = localStorage.getItem('ltms-renewal-draft');
      if (!raw) { setNotice('No saved draft yet. Start your renewal below.'); return; }
      const draft = JSON.parse(raw);
      const restoredDetails = { ...initialDetails, ...(draft.details ?? {}) };
      setDetails({ ...restoredDetails, email: restoredDetails.email === 'natasha.rosales@email.com' ? initialDetails.email : restoredDetails.email });
      setBranch(draft.branch ?? branches[0]); setDate(draft.date ?? ''); setTime(draft.time ?? '9:00 AM'); setFiles(draft.files ?? {}); setReady(Boolean(draft.ready)); setStep(Number.isInteger(draft.step) ? Math.min(Math.max(draft.step, 0), steps.length - 1) : 0); setAppointmentId(draft.appointmentId || '');
      if (draft.appointmentId) {
        const saved: Appointment[] = JSON.parse(localStorage.getItem('ltms-demo-appointments') || '[]');
        const current = saved.find(item => item.id === draft.appointmentId && item.service === 'Driver’s License Renewal');
        if (current) { setBranch(current.branch); setDate(current.date); setTime(current.time); }
        else { setDate(''); setAppointmentId(''); }
      }
      setView('License renewal'); setNotice('Your local draft has been restored.');
    } catch { setNotice('This draft could not be restored. Please start a new one.'); }
  }
  function next() {
    if (step === 0 && !ready) return setError('Please confirm that you have reviewed the requirements.');
    if (step === 1 && Object.values(errors).some(Boolean)) return setError('Please correct the highlighted details.');
    if (step === 2 && !requirements.every(item => Boolean(files[item.title]))) return setError('Please select a document for each requirement.');
    if (step === 3 && (!date || date < today)) return setError('Please choose today or a future appointment date.');
    if (step === 4) {
      if (!accepted) return setError('Please confirm that your application details are correct.');
      setFinished(true);
      try { localStorage.setItem('ltms-renewal-preview', JSON.stringify({ details, branch, date, time, fees: renewalFees, createdAt: new Date().toISOString() })); } catch { /* Confirmation remains available in the current session. */ }
    } else navigate(step + 1);
  }
  const navItems: { label: string; icon: IconName }[] = [
    { label: 'Overview', icon: 'grid' },
    ...(userType === 'student'
      ? [{ label: 'New application', icon: 'card' as IconName }]
      : [{ label: 'License renewal', icon: 'card' as IconName }, { label: 'Licensing', icon: 'card' as IconName }, { label: 'CDE learning', icon: 'book' as IconName }]),
    { label: 'Appointments', icon: 'calendar' }, { label: 'My transactions', icon: 'folder' },
  ];
  const bottomNavItems = userType === 'student'
    ? [{ label: 'Overview', view: 'Overview', icon: 'grid' as IconName }, { label: 'Apply', view: 'New application', icon: 'folder' as IconName }, { label: 'Schedule', view: 'Appointments', icon: 'calendar' as IconName }]
    : [{ label: 'Overview', view: 'Overview', icon: 'grid' as IconName }, { label: 'Renew', view: 'License renewal', icon: 'card' as IconName }, { label: 'Licensing', view: 'Licensing', icon: 'card' as IconName }, { label: 'CDE', view: 'CDE learning', icon: 'book' as IconName }, { label: 'Schedule', view: 'Appointments', icon: 'calendar' as IconName }];
  const appointmentServices = userType === 'student' ? [applicationTypes[0].title] : ['Driver’s License Renewal'];
  if (!loggedIn) {
    if (authView === 'register') return <Register onBack={() => setAuthView('welcome')} onLogin={() => setAuthView('login')} onRegister={newAccount => { setAccount(newAccount); setUserType('nonPro'); setDetails({ ...initialDetails, first: newAccount.first, last: newAccount.last, email: newAccount.email, phone: newAccount.phone }); setLoggedIn(true); setView('Overview'); }}/>;
    if (authView === 'login') return <Login onBack={() => setAuthView('welcome')} onRegister={() => setAuthView('register')} onLogin={(username, password) => {
      if (account && username.toLowerCase() === account.email.toLowerCase() && password === account.password) {
        setUserType('nonPro');
        setDetails({ ...initialDetails, first: account.first, last: account.last, email: account.email, phone: account.phone });
        setLoggedIn(true); setView('Overview'); return true;
      }
      if (username.toLowerCase() === 'student' && password === 'student123') {
        setUserType('student');
        setDetails({ ...initialDetails, first: 'Student', middle: '', last: 'Applicant', email: 'student', phone: '', license: '', address: '' });
        setLoggedIn(true); setView('Overview'); return true;
      }
      if (username === 'admin' && password === 'admin123') {
        setUserType('nonPro'); setDetails(initialDetails);
        setLoggedIn(true); setView('Overview'); return true;
      }
      return false;
    }}/>;
    return <Welcome onLogin={() => setAuthView('login')} onRegister={() => setAuthView('register')}/>;
  }
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f7fb] pb-24 font-sans text-[#172741]">
      <div>
        <header className="flex min-h-23 items-center justify-between gap-3 border-b border-slate-300 border-t-4 border-t-[#b3262e] bg-white px-4">
          <Brand/>
          <button aria-label={mobileNav ? 'Close Services Menu' : 'Open Services Menu'} aria-expanded={mobileNav} aria-controls="mobile-menu" onClick={() => setMobileNav(!mobileNav)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-400 text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-700"><Icon name="menu"/></button>
        </header>
        {mobileNav && <nav id="mobile-menu" aria-label="All Services" className="space-y-1 border-b border-slate-200 bg-white p-4">{navItems.map(item => <button key={item.label} onClick={() => { setView(item.label); setMobileNav(false); }} aria-current={view === item.label ? 'page' : undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-4 text-left text-sm font-medium focus-visible:ring-2 ${view === item.label ? 'bg-blue-50 text-blue-800' : 'text-slate-700'}`}><Icon name={item.icon}/>{text.title(item.label)}</button>)}<button onClick={() => { setView('Help center'); setMobileNav(false); }} className="flex min-h-12 w-full items-center gap-3 px-4 text-sm focus-visible:ring-2"><Icon name="help"/>Help Center</button><button onClick={() => { setLoggedIn(false); setAuthView('welcome'); setMobileNav(false); setNotice(''); }} className="flex min-h-12 w-full items-center gap-3 px-4 text-sm text-red-700 focus-visible:ring-2"><Icon name="logout"/>Sign Out</button></nav>}
        <main className="px-4 py-6">
          {notice && <div role="status" className="mb-5 flex items-center justify-between gap-4 rounded-lg border border-blue-200 bg-blue-50 px-5 py-3 text-sm text-blue-900">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification" className="min-h-11 min-w-11 text-xl">×</button></div>}
          <div className="mb-6"><p className="mb-3 text-xs font-semibold uppercase tracking-[.14em] text-blue-700">Your Mobile Workspace</p><h1 className="text-[26px] font-bold leading-tight tracking-tight">{text.title(view === 'License renewal' ? 'Driver’s license renewal' : view)}</h1><p className="mt-2 text-sm leading-6 text-slate-600">A simpler journey, one step at a time.</p></div>
          {view === 'License renewal' && <div className="mb-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"><Icon name="card" className="mt-0.5 h-5 w-5 text-blue-800"/><div><p className="text-sm font-semibold text-blue-900">Early Renewal</p><p className="mt-1 text-sm leading-6 text-slate-700">Current License Valid Until {licenseValidity}</p></div></div>}
          {view === 'Overview' ? (
            <section>
              <div className="mb-5 rounded-2xl bg-[#12366b] p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[.14em] text-blue-100">LTMS Dashboard</p>
                <h2 className="mt-2 text-2xl font-bold">Welcome {details.first}!</h2>
                <p className="mt-2 text-sm leading-6 text-blue-100">What would you like to do today?</p>
              </div>
              <h2 className="mb-3 text-base font-bold">Available Services</h2>
              <div className="space-y-3">
                {(userType === 'student'
                  ? [
                    { view: 'New application', title: 'Student Permit Application', description: 'Review requirements and apply for your student permit.', icon: 'folder' as IconName },
                    { view: 'Appointments', title: 'Appointments', description: 'Book, review, or update your LTO visit.', icon: 'calendar' as IconName },
                    { view: 'My transactions', title: 'My Applications', description: 'Keep track of your permit application activity.', icon: 'folder' as IconName },
                  ]
                  : [
                    { view: 'License renewal', title: 'License Renewal', description: 'Review requirements and continue your renewal.', icon: 'card' as IconName },
                    { view: 'Appointments', title: 'Appointments', description: 'Book, review, or update your LTO visit.', icon: 'calendar' as IconName },
                    { view: 'Licensing', title: 'Licensing', description: 'Update your transmission type and personal information.', icon: 'card' as IconName },
                    { view: 'CDE learning', title: 'CDE Exam', description: 'Prepare for your Comprehensive Driver’s Education exam.', icon: 'book' as IconName },
                    { view: 'My transactions', title: 'My Transactions', description: 'View your saved renewal and application activity.', icon: 'folder' as IconName },
                  ]).map(item => <button key={item.view} onClick={() => setView(item.view)} className="flex min-h-24 w-full items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon name={item.icon}/></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#172741]">{item.title}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{item.description}</span></span>
                  <Icon name="chevron" className="h-5 w-5 text-slate-500"/>
                </button>)}
              </div>
            </section>
          ) : view === 'Appointments' ? <Appointments onChange={syncAppointments} serviceOptions={appointmentServices}/> : view === 'Licensing' && userType === 'nonPro' ? <Licensing profile={details}/> : view === 'CDE learning' && userType === 'nonPro' ? <CdeExam learner={`${details.first} ${details.last}`}/> : view === 'New application' && userType === 'student' ? <NewApplication userType={userType}/> : view !== 'License renewal' ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <Icon name={view === 'My transactions' ? 'folder' : 'help'} className="mb-5 h-10 w-10 text-blue-700"/>
              <h2 className="text-2xl font-semibold">{view === 'My transactions' ? userType === 'student' ? 'Your application workspace' : 'Your renewal workspace' : 'How can we help?'}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{view === 'My transactions' ? userType === 'student' ? 'Track your student permit application and any related appointments.' : 'Continue your saved renewal draft or manage your appointment from Schedule.' : 'Prepare the required documents, review your personal details, and use your dashboard to continue with available LTMS services.'}</p>
              <div className="mt-7 flex flex-wrap gap-3"><button onClick={() => setView(userType === 'student' ? 'New application' : 'License renewal')} className={`${button} bg-blue-700 text-white hover:bg-blue-800`}>{userType === 'student' ? 'Go to application' : 'Go to license renewal'} <Icon name="arrow"/></button>{userType === 'nonPro' && <button onClick={restore} className={`${button} border border-slate-300 hover:bg-slate-50`}>Restore local draft</button>}</div>
            </section>
          ) : finished ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="text-center"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><Icon name="check" className="h-8 w-8"/></span><h2 className="mt-5 text-2xl font-bold">Renewal Request Confirmed</h2><p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">Your renewal details were saved on this browser. Review your appointment and amount due below.</p><div className="mx-auto my-6 max-w-lg rounded-xl bg-slate-50 p-5 text-sm leading-7"><p className="font-semibold">{branch}</p><p>{date} at {time}</p><p>Bring your original license and supporting documents.</p></div></div>
              <PaymentBreakdown items={renewalFees}/>
              <button className={`${button} mt-5 w-full bg-blue-700 text-white`} onClick={() => { setFinished(false); navigate(0); }}>Review Renewal Again <Icon name="arrow"/></button>
            </section>
          ) : <>
            <section aria-label="Renewal Guidance" className="mb-5 rounded-xl border border-blue-200 bg-blue-50 p-4">
              <div className="flex items-start gap-3"><Icon name="clock" className="mt-0.5 h-5 w-5 text-blue-900"/><div><h2 className="text-sm font-semibold text-blue-950">About 10–15 Minutes to Prepare</h2><p className="mt-1 text-sm leading-6 text-blue-950">Follow the five steps below. Review your information before confirming.</p></div></div>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-blue-200 pt-3"><button onClick={save} className="min-h-11 rounded-lg bg-white px-4 text-sm font-semibold text-blue-900 ring-1 ring-blue-300 focus-visible:ring-2 focus-visible:ring-blue-700">Save Draft</button><button onClick={restore} className="min-h-11 rounded-lg px-4 text-sm font-semibold text-blue-900 underline focus-visible:ring-2 focus-visible:ring-blue-700">Resume Saved Draft</button></div>
            </section>
            <section aria-label="Renewal Progress" className="mb-5 rounded-xl border border-slate-200 bg-white px-4 py-4">
              <div className="mb-3 flex justify-between gap-2 text-sm font-semibold"><span>{steps[step]}</span><span className="text-slate-700">{step + 1} of {steps.length}</span></div>
              <ol className="flex items-center justify-between gap-1">{steps.map((label, index) => <li key={label} className="flex min-w-0 flex-1 items-center"><button disabled={index > step} aria-label={`Step ${index + 1}: ${label}`} onClick={() => navigate(index)} aria-current={index === step ? 'step' : undefined} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-blue-500"><span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${index <= step ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600'}`}>{index < step ? <Icon name="check" className="h-4 w-4"/> : index + 1}</span></button>{index < 4 && <span className={`h-0.5 min-w-1 flex-1 ${index < step ? 'bg-blue-600' : 'bg-slate-200'}`}/>}</li>)}</ol>
              <p className="mt-3 text-sm leading-6 text-slate-700">{step < steps.length - 1 ? `Next: ${steps[step + 1]}` : 'Final step: Check your details before confirming.'}</p>
            </section>
            <div className="grid items-start gap-5">
              <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-5"><p className="mb-2 text-xs font-semibold tracking-wider text-blue-700">STEP {step + 1} OF {steps.length}</p><h2 ref={heading} tabIndex={-1} className="text-xl font-semibold tracking-tight outline-none">{text.title(['Let’s get you ready', 'Check your personal details', 'Add your supporting documents', 'Plan your LTO visit', 'One last look before you finish'][step])}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{['Here’s what you’ll need for a smooth renewal.', 'Make sure your contact and license information is up to date.', 'Select clear PDF, JPG, or PNG files, up to 5 MB each.', 'Create or select a Driver’s License Renewal appointment below.', 'Review your information before confirming.'][step]}</p></div>
                <div className="px-4 py-5">
                  {step === 0 && <><div className="mb-5 flex items-center gap-2 text-sm font-semibold"><Icon name="folder" className="h-4 w-4 text-blue-700"/>Your renewal checklist <span className="ml-auto text-xs font-normal text-slate-600">{requirements.length} requirements</span></div><div className="space-y-3">{requirements.map(item => <div key={item.title} className="flex items-start gap-4 rounded-xl border border-slate-200 p-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eef3fc] text-blue-700"><Icon name={item.icon}/></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold">{item.title}</h3><span className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">{item.tag}</span></div><p className="mt-1.5 text-sm leading-6 text-slate-600">{item.description}</p></div></div>)}</div><label className="mt-6 flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600"><input type="checkbox" checked={ready} onChange={e => setReady(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-blue-700"/>I’ve reviewed the requirements and I’m ready to begin.</label></>}
                  {step === 1 && <div className="grid gap-5">{renewalDetailFields.map(({ key, label, type }) => <label key={key} className="text-sm font-medium">{label}<input required value={details[key]} type={type} onChange={e => setDetails({ ...details, [key]: e.target.value })} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} className={`mt-2 min-h-12 w-full rounded-lg border bg-white px-3 text-sm font-normal outline-none focus:ring-2 focus:ring-blue-500 ${errors[key] ? 'border-red-600' : 'border-slate-300'}`}/>{errors[key] && <span id={`${key}-error`} className="mt-2 block text-sm font-normal text-red-700">{errors[key]}</span>}</label>)}</div>}
                  {step === 2 && <div className="space-y-5">{requirements.map(item => <div key={item.title} className="rounded-xl border border-dashed border-slate-300 p-5"><h3 className="text-sm font-semibold">{item.title}</h3><label className="mt-3 flex min-h-16 cursor-pointer items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm text-blue-700"><Icon name={files[item.title] ? 'check' : 'upload'}/><span className="min-w-0 flex-1 break-words">{files[item.title] || 'Choose a document'}<input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-2 block max-w-full text-xs text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-blue-100 file:px-3 file:py-2 file:text-blue-900" onChange={e => { const file = e.target.files?.[0]; if (!file) return; if (file.size > 5 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(file.name)) { setError('Choose a PDF, JPG, or PNG file smaller than 5 MB.'); e.target.value = ''; setFiles(prev => { const next = { ...prev }; delete next[item.title]; return next; }); return; } setFiles({ ...files, [item.title]: file.name }); setError(''); }}/></span></label></div>)}<p className="text-sm leading-6 text-slate-600">Choose clear, readable copies of all required documents.</p></div>}
                  {step === 3 && <div className="space-y-5">{date && <p role="status" className="rounded-lg bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"><strong>Selected Appointment</strong><br/>{branch}<br/>{date} · {time}<br/>Use another renewal appointment below to change it.</p>}<Appointments lockedService="Driver’s License Renewal" onChange={syncAppointments} onSelect={appointment => { if (appointment.service !== 'Driver’s License Renewal') { setError('Select a Driver’s License Renewal appointment to use in this flow.'); return; } setAppointmentId(appointment.id); setBranch(appointment.branch); setDate(appointment.date); setTime(appointment.time); setError(''); }}/></div>}
                  {step === 4 && <><dl className="space-y-4">{[['Applicant', `${details.first} ${details.last}`], ['License Number', details.license], ['Email Address', details.email], ['Valid Until', licenseValidity], ['Renewal Type', 'Early Renewal'], ['Documents', `${requirements.filter(item => Boolean(files[item.title])).length} of ${requirements.length} selected`], ['LTO Branch', branch], ['Preferred Appointment', `${date} · ${time}`]].map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-4 text-sm"><dt className="text-slate-600">{label}</dt><dd className="font-medium">{value}</dd></div>)}</dl><PaymentBreakdown items={renewalFees}/><label className="mt-6 flex min-h-11 items-start gap-3 text-sm leading-6"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-blue-700"/>I have reviewed my renewal details and confirm that they are correct.</label></>}
                  {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#fcfdff] px-4 py-4"><button onClick={step ? () => navigate(step - 1) : save} className={`${button} px-2 text-slate-600 hover:text-blue-700`}>{step ? 'Back' : 'Save for Later'}</button><button onClick={next} className={`${button} bg-[#2459c4] px-4 text-white shadow-sm hover:bg-blue-800`}>{step === 4 ? 'Confirm Details' : 'Continue'}<Icon name="arrow" className="h-4 w-4"/></button></div>
              </section>
              <aside className="space-y-5">
                <section className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4 text-sm font-semibold"><Icon name="card" className="h-4 w-4 text-blue-700"/>Your Current License</div><div className="p-5"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-semibold tracking-wider text-slate-600">NON-PROFESSIONAL</span><span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800">Early Renewal</span></div><p className="mt-5 text-lg font-semibold">{details.first} {details.last}</p><p className="mt-1 text-sm text-slate-600">{details.license}</p><p className="mt-1 break-all text-sm text-slate-600">{details.email}</p><div className="mt-5 grid grid-cols-[1fr_1.5fr] gap-3 border-t border-slate-100 pt-4"><div><p className="text-xs text-slate-600">License Codes</p><p className="mt-1.5 text-sm font-semibold">A, B</p></div><div><p className="text-xs text-slate-600">Valid Until</p><p className="mt-1.5 text-sm font-semibold">{licenseValidity}</p></div></div><p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm leading-6 text-blue-900">Preparing to renew before your current license expires.</p></div></section>
                <section className="rounded-xl border border-[#dce6f8] bg-[#edf3ff] p-5"><span className="flex items-center gap-2 text-sm font-semibold text-[#21478f]"><Icon name="help" className="h-4 w-4"/>Good to know</span><p className="mt-3 text-sm leading-6 text-[#415777]">Your medical certificate must come from an LTO-accredited clinic. Make sure your details match your LTMS account.</p><button onClick={() => setView('Help center')} className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700">View renewal guide <Icon name="arrow" className="h-4 w-4"/></button></section>
              </aside>
            </div>
          </>}
          <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs leading-5 text-slate-600"><p>© {new Date().getFullYear()} LTMS Portal</p><p>Designed for a better journey.</p></footer>
        </main>
        <nav aria-label="Mobile Navigation" className={`fixed bottom-0 left-1/2 z-20 grid w-full max-w-[480px] -translate-x-1/2 ${userType === 'student' ? 'grid-cols-3' : 'grid-cols-5'} border-t border-slate-200 bg-white px-2 pb-[max(12px,env(safe-area-inset-bottom))] pt-2 shadow-lg`}>
          {bottomNavItems.map(item => <button key={item.view} onClick={() => { setView(item.view); setMobileNav(false); window.scrollTo({ top: 0, behavior: 'instant' }); }} aria-label={item.view} aria-current={view === item.view ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-xl border-t-2 text-[10px] font-semibold focus-visible:ring-2 focus-visible:ring-blue-700 ${view === item.view ? 'border-blue-800 bg-blue-50 text-blue-900' : 'border-transparent text-slate-700'}`}><Icon name={item.icon} className="h-4 w-4"/>{item.label}</button>)}
        </nav>
      </div>
    </div>
  );
}
function App() {
  return <div className="min-h-screen bg-[#e7ecf4]"><div className="mx-auto min-h-screen w-full max-w-[480px] bg-[#f5f7fb] shadow-2xl"><Portal/></div></div>;
}
export default App;
