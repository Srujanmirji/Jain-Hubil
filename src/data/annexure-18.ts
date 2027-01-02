export const annexureTopics = [
  'Institution name and address',
  'Trust, society or company and trustees',
  'Principal and Director contact details',
  'Affiliating university',
  'Governance',
  'Programmes',
  'Faculty',
  'Leadership and faculty profiles',
  'Fees',
  'Admission',
  'Admission procedure',
  'Admission criteria and weightages',
  'List of applicants',
  'Management and vacant-seat admission results',
  'Infrastructure and other resources',
  'Student enrolment and placements over the last three years',
  'Research projects and consultancy',
  'Industry memoranda of understanding',
] as const;

// 18.1, 18.2 and 18.4: AICTE Extension of Approval 2026-27, F.No. South-West/1-46281246370/2026/EOA.
export const annexureRecords = [
  {
    number: 1,
    details: [
      ['Name of the institution', 'Shri. Bhagawan Mahaveer Jain Educational and Cultural Trust Jain College of B.B.A'],
      [
        'Institution address',
        'Suvidha Plaza, CTS No. 2927/A-6, Bailappanavar Nagar, Behind KIMS, Vidyanagar, Hubballi, Dharwad, Karnataka 580029',
      ],
      ['Institution type', 'Private-Self Financing'],
      ['Year of establishment', '2009'],
    ],
  },
  {
    number: 2,
    details: [
      ['Name of the society/trust', 'Sri. Bhagawan Mahaveer Jain Educational and Cultural Trust'],
      [
        'Society/trust address',
        'No. 285, IInd Floor, Easwari Mansion, Avenue Road, Bangalore, Bangalore Urban, Karnataka 560002',
      ],
    ],
  },
  {
    number: 3,
    details: [
      ['Principal and Director', 'Dr. Maya Kulhalli'],
      ['Phone', '+91 836 4850394 / 95'],
      ['Email', 'info.hbl@jaincollege.ac.in'],
    ],
  },
  { number: 4, details: [['Affiliating university', 'Karnatak University, Dharwad (KUD)']] },
] as const;
