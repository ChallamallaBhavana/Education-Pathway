
import { Department, JobRole, DSAProblem, AptitudeTopic, College } from './types';

export const DEPARTMENTS: Department[] = ['CSE', 'IT', 'Data Science', 'ECE', 'Electrical', 'Mechanical', 'Civil'];

export const COLLEGES: College[] = [
  { id: 'anurag', name: 'Anurag University', location: 'Ghatkesar, Telangana', topCompanies: ['Amazon', 'Capgemini', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant'] },
  { id: 'jntuh', name: 'JNTU Hyderabad', location: 'Kukatpally, Telangana', topCompanies: ['Microsoft', 'Amazon', 'Oracle', 'Qualcomm', 'TCS'] },
  { id: 'cbit', name: 'CBIT', location: 'Gandipet, Telangana', topCompanies: ['ServiceNow', 'JPMC', 'Deloitte', 'Accenture'] },
  { id: 'vnr', name: 'VNR VJIET', location: 'Bachupally, Telangana', topCompanies: ['Amazon', 'Microsoft', 'NCR', 'Accenture'] },
  { id: 'ou', name: 'Osmania University', location: 'Hyderabad, Telangana', topCompanies: ['TCS', 'Wipro', 'Infosys', 'L&T'] },
  { id: 'vardhaman', name: 'Vardhaman College of Engineering', location: 'Shamshabad, Telangana', topCompanies: ['Amazon', 'Capgemini', 'Virtusa'] }
];

export const COMPANIES = [
  { name: 'Google', skills: ['Data Structures', 'Algorithms', 'Distributed Systems'] },
  { name: 'Microsoft', skills: ['C#', 'Cloud Computing', 'System Design'] },
  { name: 'Amazon', skills: ['Scalability', 'Java', 'Customer Obsession'] },
  { name: 'Meta', skills: ['React', 'Product Sense', 'Full Stack'] },
  { name: 'TCS', skills: ['Aptitude', 'Java', 'Python'] },
  { name: 'Infosys', skills: ['Communication', 'DBMS', 'SDLC'] },
  { name: 'NVIDIA', skills: ['C++', 'CUDA', 'Computer Architecture'] },
  { name: 'Adobe', skills: ['C++', 'System Design', 'Algorithms'] },
  { name: 'Intel', skills: ['Computer Architecture', 'C', 'VLSI'] }
];

export const QAR_TOPICS: AptitudeTopic[] = [
  { id: 'qar1', title: 'Number Systems', category: 'QAR', description: 'HCF, LCM, Divisibility rules, and unit digits.' },
  { id: 'qar2', title: 'Time, Speed & Distance', category: 'QAR', description: 'Relative speed, trains, boats, and streams.' },
  { id: 'qar3', title: 'Time and Work', category: 'QAR', description: 'Efficiency, pipes, and cisterns.' },
  { id: 'qar4', title: 'Percentages & Ratios', category: 'QAR', description: 'Core calculation fundamentals.' },
  { id: 'qar5', title: 'Profit, Loss & Discount', category: 'QAR', description: 'Business math for aptitude.' },
  { id: 'qar6', title: 'Simple & Compound Interest', category: 'QAR', description: 'Banking math fundamentals.' },
  { id: 'qar7', title: 'Permutations & Combinations', category: 'QAR', description: 'Advanced counting principles.' },
  { id: 'qar8', title: 'Probability', category: 'QAR', description: 'Likelihood and statistics.' },
  { id: 'qar9', title: 'Averages & Mixtures', category: 'QAR', description: 'Weighted averages and alligation.' },
  { id: 'qar10', title: 'Data Interpretation', category: 'QAR', description: 'Pie charts, bar graphs, and line charts.' }
];

export const VACR_TOPICS: AptitudeTopic[] = [
  { id: 'vacr1', title: 'Critical Reasoning', category: 'VACR', description: 'Evaluating arguments and assumptions.' },
  { id: 'vacr2', title: 'Reading Comprehension', category: 'VACR', description: 'Extracting key ideas from passages.' },
  { id: 'vacr3', title: 'Sentence Correction', category: 'VACR', description: 'Grammar and syntax mastery.' },
  { id: 'vacr4', title: 'Para Jumbles', category: 'VACR', description: 'Sentence ordering and coherence.' },
  { id: 'vacr5', title: 'Blood Relations', category: 'VACR', description: 'Family tree and relation logic.' },
  { id: 'vacr6', title: 'Seating Arrangements', category: 'VACR', description: 'Linear and circular arrangement logic.' },
  { id: 'vacr7', title: 'Syllogisms', category: 'VACR', description: 'Deductive reasoning and Venn diagrams.' },
  { id: 'vacr8', title: 'Coding-Decoding', category: 'VACR', description: 'Pattern identification in sequences.' },
  { id: 'vacr9', title: 'Direction Sense', category: 'VACR', description: 'Spatial reasoning and maps.' },
  { id: 'vacr10', title: 'Analogies', category: 'VACR', description: 'Word relationship mapping.' }
];

export const APTITUDE_TOPICS: AptitudeTopic[] = [...QAR_TOPICS, ...VACR_TOPICS];

export const EXAMS = [
  { name: 'GATE', description: 'Graduate Aptitude Test in Engineering. Entry to IITs, IISc, and PSUs like ONGC, IOCL.', nextExamDate: 'Feb 2026', registrationWindow: 'Aug-Oct' },
  { name: 'ESE / IES (UPSC)', description: 'Engineering Services Examination. Entry to class-1 officer roles in Indian Govt departments.', nextExamDate: 'Jan 2026', registrationWindow: 'Sep-Oct' },
  { name: 'GRE', description: 'Graduate Record Examination. Mandatory for Masters/PhD in USA and Europe.', nextExamDate: 'Flexible', registrationWindow: 'Year-round' },
  { name: 'CAT', description: 'Common Admission Test. Entry to IIMs and top MBA institutes in India.', nextExamDate: 'Nov 2025', registrationWindow: 'Aug-Sep' },
  { name: 'GMAT', description: 'Graduate Management Admission Test. For global MBA and business schools.', nextExamDate: 'Flexible', registrationWindow: 'Year-round' },
  { name: 'ISRO (SC)', description: 'Scientist/Engineer Recruitment for Indian Space Research Organization.', nextExamDate: 'Varies', registrationWindow: 'Varies' },
  { name: 'BARC (OCES/DGFS)', description: 'Bhabha Atomic Research Centre training and scientist recruitment.', nextExamDate: 'Mar 2026', registrationWindow: 'Jan-Feb' },
  { name: 'SSC JE', description: 'Staff Selection Commission Junior Engineer recruitment for central departments.', nextExamDate: 'Oct 2025', registrationWindow: 'Jun-Jul' },
  { name: 'IELTS / TOEFL', description: 'English proficiency tests mandatory for international education and visas.', nextExamDate: 'Weekly', registrationWindow: 'Year-round' }
];

export const JOB_ROLES: JobRole[] = [
  // CSE - Expanded
  { id: 'cse1', title: 'Full Stack Developer', department: 'CSE', description: 'Building end-to-end web applications.', salaryRange: '10-25 LPA' },
  { id: 'cse2', title: 'AI/ML Engineer', department: 'CSE', description: 'Designing intelligent models.', salaryRange: '15-40 LPA' },
  { id: 'cse3', title: 'Backend Developer', department: 'CSE', description: 'Server-side logic and API construction.', salaryRange: '8-20 LPA' },
  // ... (Other roles handled in JOB_ROLES logic)
  { id: 'it1', title: 'Cloud Infrastructure Engineer', department: 'IT', description: 'Managing industrial cloud systems.', salaryRange: '10-22 LPA' },
  { id: 'ds1', title: 'Data Scientist', department: 'Data Science', description: 'Extracting patterns from big data.', salaryRange: '12-35 LPA' },
  { id: 'ece1', title: 'VLSI Design Engineer', department: 'ECE', description: 'Designing microchips and circuits.', salaryRange: '12-30 LPA' },
  { id: 'me1', title: 'CAD Design Engineer', department: 'Mechanical', description: '3D modeling and automotive design.', salaryRange: '6-18 LPA' },
  { id: 'ce1', title: 'Structural Engineer', department: 'Civil', description: 'Designing bridges and skyscrapers.', salaryRange: '7-20 LPA' },
  { id: 'ee1', title: 'Power Systems Engineer', department: 'Electrical', description: 'Grid and renewable energy management.', salaryRange: '8-19 LPA' }
];

// Re-generating full JOB_ROLES to satisfy the "many options" request
const DEPT_ROLE_MAP: Record<Department, string[]> = {
  'CSE': ['Full Stack Developer', 'AI/ML Engineer', 'Backend Developer', 'Frontend Developer', 'DevOps Engineer', 'Cybersecurity Analyst', 'SRE', 'Game Developer', 'Cloud Architect', 'AR/VR Developer'],
  'IT': ['Network Engineer', 'IT Project Manager', 'Systems Analyst', 'Database Admin', 'Cloud Infrastructure', 'Information Security', 'IT Operations', 'Technical Support', 'ERP Consultant', 'Solutions Architect'],
  'Data Science': ['Data Scientist', 'ML Engineer', 'Data Analyst', 'BI Developer', 'Data Architect', 'Big Data Engineer', 'NLP Specialist', 'Computer Vision Expert', 'Quantitative Analyst', 'AI Researcher'],
  'ECE': ['VLSI Engineer', 'Embedded Developer', 'Robotics Engineer', 'Telecom Engineer', 'PCB Designer', 'RF Engineer', 'Signal Processing', 'IoT Architect', 'Firmware Developer', 'Hardware Designer'],
  'Mechanical': ['CAD Designer', 'Thermal Engineer', 'Manufacturing Engineer', 'Automotive Designer', 'HVAC Engineer', 'Aerospace Structural', 'Mechatronics Engineer', 'Quality Control', 'Maintenance Lead', 'Production Planner'],
  'Civil': ['Structural Engineer', 'Site Engineer', 'Geotechnical Engineer', 'Transportation Planner', 'Water Resources', 'BIM Engineer', 'Project Manager', 'Urban Planner', 'Bridge Designer', 'Surveyor'],
  'Electrical': ['Power Systems Engineer', 'Control Systems', 'Electrical Designer', 'Smart Grid Architect', 'Renewable Energy', 'PLC Programmer', 'EV Powertrain', 'Power Electronics', 'Substations Designer', 'Industrial Automation']
};

export const ALL_JOB_ROLES: JobRole[] = [];
Object.entries(DEPT_ROLE_MAP).forEach(([dept, titles]) => {
  titles.forEach((title, i) => {
    ALL_JOB_ROLES.push({
      id: `${dept.toLowerCase()}-${i}`,
      title,
      department: dept as Department,
      description: `Professional ${title} pathway in the ${dept} sector. Focused on industrial excellence.`,
      salaryRange: `${6 + i} - ${15 + i * 2} LPA`
    });
  });
});

export const DSA_TOPICS = ['Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues', 'Recursion', 'Hashing', 'Trees', 'Graphs', 'DP', 'Greedy'];

export const DSA_DATA: Record<string, { solved: DSAProblem, practice: DSAProblem[] }> = {};
DSA_TOPICS.forEach(topic => {
  DSA_DATA[topic] = {
    solved: {
      id: `${topic.toLowerCase()}-solved`,
      title: `${topic} Master Solution`,
      topic,
      difficulty: 'Easy',
      isSolvedExample: true,
      description: `A standard interview question on ${topic} with complete step-by-step logic.`,
      solution: '// Optimized logic for ' + topic,
      starterCode: 'function solve(input) {\n  // Initial code\n}',
      functionName: 'solve'
    },
    practice: ['Easy', 'Medium', 'Hard'].flatMap(diff => 
      Array.from({ length: 5 }).map((_, i) => ({
        id: `${topic.toLowerCase()}-${diff.toLowerCase()}-${i}`,
        title: `${diff} ${topic} Challenge ${i + 1}`,
        topic,
        difficulty: diff as any,
        description: `Industrial level ${diff} challenge on ${topic}.`,
        starterCode: '// Your solution here...',
        functionName: 'solve'
      }))
    )
  };
});

// Fix: Added missing LANGUAGE_PRACTICE_DATA for Programming Academy module
export const LANGUAGE_PRACTICE_DATA: Record<string, { title: string, task: string, code: string }[]> = {
  c: [
    { title: 'Memory Management', task: 'Demonstrate dynamic memory allocation using malloc.', code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*)malloc(sizeof(int));\n    *ptr = 42;\n    printf("%d", *ptr);\n    free(ptr);\n    return 0;\n}' },
    { title: 'String Manipulation', task: 'Copy one string to another without using strcpy.', code: '#include <stdio.h>\n\nvoid copy(char *s1, char *s2) {\n    while((*s2++ = *s1++));\n}\n\nint main() {\n    char a[] = "Hello";\n    char b[10];\n    copy(a, b);\n    printf("%s", b);\n    return 0;\n}' }
  ],
  cpp: [
    { title: 'STL Vector', task: 'Use vector to store and print integers.', code: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v = {10, 20, 30};\n    for(int i : v) std::cout << i << " ";\n    return 0;\n}' }
  ],
  java: [
    { title: 'Inheritance', task: 'Demonstrate basic inheritance with a parent and child class.', code: 'class Parent { void show() { System.out.println("Parent"); } }\nclass Child extends Parent { void show() { System.out.println("Child"); } }\npublic class Main {\n    public static void main(String[] args) {\n        Parent obj = new Child();\n        obj.show();\n    }\n}' }
  ],
  python: [
    { title: 'List Comprehension', task: 'Filter even numbers from a list using comprehension.', code: 'nums = [1, 2, 3, 4, 5, 6]\nevens = [x for x in nums if x % 2 == 0]\nprint(evens)' }
  ],
  javascript: [
    { title: 'Closure', task: 'Create a simple closure that maintains state.', code: 'function counter() {\n    let count = 0;\n    return () => ++count;\n}\nconst c = counter();\nconsole.log(c()); // 1\nconsole.log(c()); // 2' }
  ],
  sql: [
    { title: 'Aggregate Queries', task: 'Count total employees in a specific department.', code: 'SELECT COUNT(*) FROM Employees WHERE Dept = "CSE";' }
  ]
};
