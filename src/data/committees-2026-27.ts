import type { CommitteeRecord, CommitteeWithMembers } from '@/types/database';

// Source: committee lists for 2026-2027 signed by the Principal and Director on 26 December 2026.
// Student members' phone numbers and emails are in those lists but are deliberately not published.

type Member = readonly [name: string, role: string, phone?: string, email?: string];
type CommitteeList = Pick<CommitteeRecord, 'slug' | 'name' | 'short_name' | 'description' | 'nodal_officer'> &
  Partial<Pick<CommitteeRecord, 'helpline' | 'ombudsman_info' | 'external_url'>> & {
    id: string;
    members: readonly Member[];
  };

const STUDENT = 'Student Member';
const maya = (role: string): Member => ['Dr. Maya Kulhalli', role, '9880946880', 'mayakulhalli@gmail.com'];
const sunil = (role: string): Member => ['Sri. Sunil Prathapan', role, '7899835837', 'sunil.pratapan@gmail.com'];
const gayatri = (role: string): Member => ['Dr. Gayatri K', role, '9902034075', 'drgayatri@gmail.com'];
const ulappa: Member = ['Sri. Ulappa P.', 'Member', '7795782928', 'ulappapaloti83@gmail.com'];
const sangmesh: Member = ['Sri. Sangmesh', 'Member', '9036991800', 'sangamesh.v.balaganur@gmail.com'];

const lists: CommitteeList[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'anti-ragging',
    name: 'Anti-Ragging Squad 2026-2027',
    short_name: 'Anti-Ragging',
    description:
      "The Anti-Ragging Cell shall be headed by the Principal & Director. The body also has representatives of faculty members, representatives of Student's Union with a diverse mix of membership in terms of levels as well as gender. The Committee meets at least once in every semester to discuss on the progress of making the college premise a ragging free zone by close surveillance and recommending preventing measures. The cell also conducts itself well by monitoring any activities which can be called as Ragging and examining the offence if any, reported.",
    nodal_officer: 'Dr. Maya Kulhalli (Chairperson)',
    helpline: '1800-180-5522 (24x7 National Anti-Ragging Helpline)',
    external_url: 'https://www.antiragging.in/',
    members: [
      maya('Chairperson'),
      ulappa,
      ['Sri Yesu Pillay', 'Member', '9845563394', 'yesu.pillay@gmail.com'],
      ['Dr. Praveen J', 'Member', '9741269604', 'praveen.jakkali.23@gmail.com'],
      sangmesh,
      ['Pooja Jain', STUDENT],
      ['Mr. Prateek Patil', STUDENT],
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'sgrc',
    name: 'Grievance Redressal Committee 2026-2027',
    short_name: 'SGRC & Ombudsman',
    description:
      "College Grievance Redressal Committee established under KUD Guidelines to Protection of human rights is essential for all around development of an individual's personality. As per the guidelines of UGC, College Grievance Redressal Committee is constituted to address and effectively resolve grievances of the students and staff; and secures civil liberties for everybody.",
    nodal_officer: 'Dr. Maya Kulhalli (Principal and Director)',
    helpline: '+91 836 4850394 / Online Grievance Portal (/grievance)',
    ombudsman_info: 'Mr. C. B. Hulagur, 9945609836, channa.bh@gmail.com',
    external_url: '/grievance',
    members: [
      maya('Principal and Director'),
      ['Mr. C. B. Hulagur', 'Ombudsman', '9945609836', 'channa.bh@gmail.com'],
      ['Mr. Anand Ijarad', 'Member', '9964329231', 'acc.jch123@gmail.com'],
      ['Mrs. Kavita Dharwad', 'Member', '9916557949', 'kavitamanjunath08@gmail.com'],
      ['Mrs. Nayana Nagasampagi', 'Member', '9242046494', 'pratima29shirur@gmail.com'],
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: 'icc',
    name: 'Internal Complaint Committee 2026-2027',
    short_name: 'ICC (POSH)',
    description:
      'As per section 4 of the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013. The College Internal Complaints Committee (ICC) is mandatory body established in our institute to prevent, prohibit, and redress sexual harassment of women employees and students. Mandated by the UGC Regulations 2015, the committee investigates complaints, ensures a safe, gender-neutral, and inclusive campus, and conducts awareness campaigns.',
    nodal_officer: 'Dr. Maya Kulhalli (Chairman)',
    helpline: '+91 836 4850394',
    members: [
      maya('Chairman'),
      ['Dr. Tanuja B', 'Member', '9538134258', 'tanuja_b_73@yahoo.com'],
      ['Smt. Madhumati', 'Member', '8618858217', 'madhumatishettar76@gmail.com'],
      ['Smt. Renuka N', 'Member', '7019236048', 'renukanadakarni87@gmail.com'],
      ['Ms. Sakshi Jain', STUDENT],
      ['Ms. Krishika Jain', STUDENT],
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    slug: 'sc-st-cell',
    name: 'SC/ST Cell 2026-2027',
    short_name: 'SC/ST Cell',
    description:
      'A college SC/ST Cell is established under University Grants Commission (UGC) and Karnatak University guidelines to ensure equity, prevent caste-based discrimination, and promote the academic and social welfare of Scheduled Caste (SC) and Scheduled Tribe (ST) students and staff.',
    nodal_officer: 'Dr. Maya Kulhalli (Chairperson)',
    helpline: '+91 836 4850394',
    members: [
      maya('Chairperson'),
      sunil('Member'),
      ulappa,
      ['Ms. Rajeshwari Pujari', STUDENT],
      ['Abhishek N P', STUDENT],
      ['Sukanya Gondi', STUDENT],
      ['Nitin Hutagi', STUDENT],
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111106',
    slug: 'counseling',
    name: 'Counseling Committee 2026-2027',
    short_name: 'Counseling',
    description: '',
    nodal_officer: 'Dr. Maya Kulhalli (Chairman)',
    members: [
      maya('Chairman'),
      ['Dr. Tanuja B', 'Coordinator', '9482126804', 'tanuja_b_73@yahoo.com'],
      ['Dr. Shilpa P', 'Member', '7899819509', 'drshilpa140223@gmail.com'],
      gayatri('Member'),
      // The list spells this member's email "@gmial.com", so it is left out until the college confirms it.
      ['Smt. Vedika A', 'Member', '8296883575'],
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111107',
    slug: 'student-counselor',
    name: 'Student Counselor 2026-2027',
    short_name: 'Student Counselor',
    description:
      'A degree college student counselor supports undergraduate students with their academic progress, career planning, and mental well-being. This role combines one-on-one psychological support with campus-wide wellness and guidance programs.',
    nodal_officer: 'Mrs. Vedika Aralikatti (Student Counselor)',
    members: [['Mrs. Vedika Aralikatti', 'Student Counselor, Assistant Professor', '8296883575']],
  },
  {
    id: '11111111-1111-4111-8111-111111111108',
    slug: 'nss',
    name: 'Social/NSS Committee 2026-2027',
    short_name: 'NSS',
    description:
      'The Programme Officer is one of the important person in NSS Organization, he plays pivotal role and responsible for the organization of NSS Unit, implementation of NSS Programme under the supervision and direction of Chairman and Principal of the College. He will be responsible to carry out the instructions issued by the Programme Co-ordinator of the University. NSS Regional Centre and State Liaison Officer for the implementation of NSS activities as per the Action Plan given by the Programme Coordinator, the Programme Officer plays the role of an organizer, an educator, as a motivator, a Coordinator, a supervision, an administrator, and public relation officer to improve the quality and magnitude of NSS Programmes in our institution.',
    nodal_officer: 'Sri Rajashekar B (NSS Programme Officer)',
    members: [
      maya('President'),
      ['Sri Rajashekar B', 'NSS Programme Officer', '9845764365', 'rajashekharbb@gmail.com'],
      sunil('Assistant NSS Programme Officer'),
      ['Yaseen Khan', STUDENT],
      ['Anmol Totad', STUDENT],
      ['Lisha Jain', STUDENT],
      ['Pavan Batakurki', STUDENT],
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111109',
    slug: 'uba',
    name: 'Unnat Bharat Abhiyan (UBA) Committee 2026-2027',
    short_name: 'UBA',
    description:
      'Unnat Bharat Abhiyan (UBA) is a flagship programme of the Ministry of Education, Government of India, aimed at connecting Higher Educational Institutions with rural communities to identify development challenges and provide sustainable solutions through knowledge, technology, and innovation. The programme promotes inclusive rural development while sensitizing students and faculty towards societal needs.',
    nodal_officer: 'Dr. Gayatri K (Nodal Officer)',
    members: [
      maya('President'),
      gayatri('Nodal Officer'),
      sunil('Assistant Nodal Officer'),
      sangmesh,
      ['Mallika Peerzade', STUDENT],
      ['Jayna Jain', STUDENT],
      ['Lavya Jain', STUDENT],
      ['Balaji Naragund', STUDENT],
    ],
  },
];

const designation = (name: string): string =>
  name === 'Dr. Maya Kulhalli' ? 'Principal and Director' : name === 'Dr. Tanuja B' ? 'Professor, BBA' : 'BBA';

export const COMMITTEES_2026_27: CommitteeWithMembers[] = lists.map(({ members, ...committee }) => {
  const order = Number(committee.id.slice(-2));
  return {
    helpline: null,
    ombudsman_info: null,
    external_url: null,
    nodal_email: 'info.hbl@jaincollege.ac.in',
    nodal_phone: '+91 836 4850394',
    is_active: true,
    sort_order: order,
    ...committee,
    members: members.map(([name, role, phone = null, email = null], index) => ({
      id: `55555555-5555-4555-8555-5555555${String(order * 100 + index + 1).padStart(5, '0')}`,
      committee_id: committee.id,
      name,
      role,
      designation: designation(name),
      phone,
      email,
      sort_order: index + 1,
    })),
    documents: [],
  };
});
