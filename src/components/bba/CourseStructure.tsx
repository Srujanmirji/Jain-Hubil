import { KUD_CREDIT_TABLE, KUD_SYLLABUS_URL, SEMESTER_NUMERALS } from '@/data/kud-bba-curriculum';

const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

export function CourseStructure() {
  const semesterTotals = SEMESTER_NUMERALS.map((_, i) => sum(KUD_CREDIT_TABLE.map(({ credits }) => credits[i])));
  const cell = 'px-2 py-2.5 text-center tabular-nums';

  return (
    <section
      id="course-structure"
      aria-labelledby="course-structure-heading"
      className="scroll-mt-24 border-t border-jain-border pt-5 sm:pt-7"
    >
      <h2 id="course-structure-heading" className="font-serif text-2xl font-bold text-jain-navy sm:text-3xl">
        Course Structure
      </h2>
      <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-700">
        {sum(semesterTotals)} credits over six semesters, from the Karnatak University, Dharwad BBA syllabus effective
        2024-25 and onwards. Most papers carry 100 marks: 20 for internal assessment and 80 for the semester-end
        examination.
      </p>
      <div className="relative mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Credits by semester">
        <table className="w-full min-w-[34rem] border-collapse text-sm text-slate-700">
          <thead>
            <tr className="bg-jain-navy text-white">
              <th scope="col" className="px-3 py-2.5 text-left font-semibold">Credits by category</th>
              {SEMESTER_NUMERALS.map((numeral) => (
                <th key={numeral} scope="col" className={`${cell} font-semibold`}>
                  <span className="sr-only">Semester </span>{numeral}
                </th>
              ))}
              <th scope="col" className={`${cell} font-semibold`}>Total</th>
            </tr>
          </thead>
          <tbody>
            {KUD_CREDIT_TABLE.map(({ category, credits }) => (
              <tr key={category} className="border-b border-jain-border">
                <th scope="row" className="px-3 py-2.5 text-left font-medium text-jain-navy">{category}</th>
                {credits.map((value, i) => (
                  <td key={SEMESTER_NUMERALS[i]} className={cell}>{value || '–'}</td>
                ))}
                <td className={`${cell} font-bold text-jain-navy`}>{sum(credits)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-jain-ice font-bold text-jain-navy">
              <th scope="row" className="px-3 py-2.5 text-left">Total</th>
              {semesterTotals.map((total, i) => (
                <td key={SEMESTER_NUMERALS[i]} className={cell}>{total}</td>
              ))}
              <td className={cell}>{sum(semesterTotals)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-700">
        Specialisations are the options listed by the university. Ask the college which ones it offers.{' '}
        <a href={KUD_SYLLABUS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-jain-royal underline">
          University syllabus page
        </a>
      </p>
    </section>
  );
}
