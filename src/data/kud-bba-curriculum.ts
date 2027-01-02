import type { BbaSemester, BbaSubject } from '@/types/database';

// Source: Karnatak University, Dharwad, "Syllabus, Bachelor of Business Administration, from the
// Academic Year 2024-25" (Revised NEP, effective 2024-25 and onwards; Faculty of Management, 4 July 2024),
// downloaded from the page below. Checked on 2 January 2027: no newer BBA syllabus was listed there
// or among the university's 2026-27 notices.
export const KUD_SYLLABUS_URL = 'https://www.kud.ac.in/neprevised.php';

export const SEMESTER_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

const subject = (
  code: string,
  name: string,
  category: BbaSubject['category'],
  credits = 4,
): BbaSubject => ({ code, name, category, credits });
const language = (numeral: string): BbaSubject => subject('', `Language ${numeral}`, 'Language', 3);

const semester = (number: number, title: string, credits: number, subjects: BbaSubject[]): BbaSemester => ({
  id: `66666666-6666-4666-8666-66666666660${number}`,
  semester_number: number,
  title,
  credits,
  subjects,
});

export const KUD_BBA_SEMESTERS: BbaSemester[] = [
  semester(1, 'First Semester', 24, [
    subject('D1BBA1T1', 'Principles of Management', 'Core'),
    subject('D1BBA1T2', 'Business Communication', 'Core'),
    subject('D1BBA1T3', 'Human Resource Management', 'Core'),
    subject('D1BBA1T4', 'Introduction to Business Accounting', 'Core'),
    language('I'),
    language('II'),
    subject('', 'Constitutional Values I', 'Compulsory', 2),
  ]),
  semester(2, 'Second Semester', 24, [
    subject('D2BBA1T1', 'Business Environment', 'Core'),
    subject('D2BBA1T2', 'Financial Management', 'Core'),
    subject('D2BBA1T3', 'Elements of Marketing', 'Core'),
    subject('D2BBA1T4', 'Advanced Accounting', 'Core'),
    language('III'),
    language('IV'),
    subject('', 'Constitutional Values II', 'Compulsory', 2),
  ]),
  semester(3, 'Third Semester', 25, [
    subject('D3BBA1T1', 'Financial Markets and Services', 'Core'),
    subject('D3BBA1T2', 'Cost and Management Accounting', 'Core'),
    subject('D3BBA1T3', 'Marketing Management', 'Core'),
    subject('D3BBA2T1', 'Entrepreneurship and Start-ups', 'Elective'),
    language('V'),
    language('VI'),
    subject('', 'Business Data Analysis I', 'Skill Enhancement', 3),
  ]),
  semester(4, 'Fourth Semester', 25, [
    subject('D4BBA1T1', 'Organizational Behaviour', 'Core'),
    subject('D4BBA1T2', 'Service Marketing', 'Core'),
    subject('D4BBA1T3', 'Introduction to Logistics', 'Core'),
    subject('D4BBA2T1', 'Business Data Analysis II', 'Elective'),
    language('VII'),
    language('VIII'),
    subject('D0BBA4P1', 'Information Communication Technology for Business', 'Skill Enhancement', 3),
  ]),
  semester(5, 'Fifth Semester', 24, [
    subject('D5BBA1T1', 'Production and Operations Management', 'Core'),
    subject('D5BBA1T2', 'Business Ethics and Corporate Governance', 'Core'),
    subject('', 'Group A, choose one: Consumer Behaviour; Income Tax; Training and Development; Warehouse Management', 'Specialisation'),
    subject('', 'Group B, choose one: Integrated Marketing Communication; Investment Analysis and Portfolio Management; Compensation and Reward Management; Multimodal Transportation', 'Specialisation'),
    subject('', 'Group C, choose one: Sales and Distribution Management; Stock Market Operations; Performance Appraisal and Counselling; Inventory Management', 'Specialisation'),
    subject('D5BBA11T1', 'Research Methodology', 'Compulsory'),
  ]),
  semester(6, 'Sixth Semester', 24, [
    subject('D6BBA1T1', 'Strategic Management', 'Core'),
    subject('D6BBA1T2', 'Project Management', 'Core'),
    subject('', 'Group A, choose one: Brand Management; Derivatives and Risk Management; Managerial Effectiveness and Leadership; Freight Forwarding, Ocean and Air Cargo', 'Specialisation'),
    subject('', 'Group B, choose one: Retail Management; International Financial Management; Organizational Development and Change Management; Surface Transportation', 'Specialisation'),
    subject('', 'Group C, choose one: Digital Marketing and CRM; Goods and Services Tax; Cultural Diversity at Workplace; International Logistics Management', 'Specialisation'),
    subject('', 'Internship, Project or Dissertation', 'Project'),
  ]),
];

/** Credits per semester by category, from the university's credit distribution table. */
export const KUD_CREDIT_TABLE: { category: string; credits: number[] }[] = [
  { category: 'Discipline core', credits: [16, 16, 12, 12, 8, 8] },
  { category: 'Discipline elective', credits: [0, 0, 4, 4, 0, 0] },
  { category: 'Discipline specialisation', credits: [0, 0, 0, 0, 12, 12] },
  { category: 'Languages', credits: [6, 6, 6, 6, 0, 0] },
  { category: 'Compulsory papers', credits: [2, 2, 3, 3, 4, 0] },
  { category: 'Project, internship or dissertation', credits: [0, 0, 0, 0, 0, 4] },
];

/** Replaces stored semesters that still hold the placeholder codes (BBA-101, VEP-201); staff edits are kept. */
export function withCurrentSemesters(stored: BbaSemester[]): BbaSemester[] {
  return stored.map((item) => {
    const isPlaceholder = item.subjects.some(({ code }) => /^(BBA|VEP)-\d{3}$/.test(code));
    const current = KUD_BBA_SEMESTERS.find(({ semester_number }) => semester_number === item.semester_number);
    return isPlaceholder && current ? { ...current, id: item.id } : item;
  });
}
