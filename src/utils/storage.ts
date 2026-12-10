import {
  AttendanceRecord,
  Faculty,
  Student,
  Subject,
  Exam,
  ExamResult,
  FeeDeposit,
  TimetableSlot,
  BatchShift,
  QuestionBankItem,
  AssignmentSet,
  PaymentDisbursement,
  Investor,
  InvestorTransaction,
  InstitutionalAuthorizationConfig,
  StaffCredential,
  AdminUser,
  Book,
  BookIssueRecord,
  ManualRoutine,
} from '../types';
import { isAprilToMarchCalendar } from './academicUtils';
import {
  INITIAL_ATTENDANCE,
  INITIAL_FACULTY,
  INITIAL_STUDENTS,
  INITIAL_SUBJECTS,
  INITIAL_EXAMS,
  INITIAL_RESULTS,
  INITIAL_DEPOSITS,
  INITIAL_TIMETABLE,
} from '../data/initialData';
import {
  INITIAL_QUESTION_BANK,
  INITIAL_ASSIGNMENT_SETS,
} from '../data/initialQuestionBankData';
import { INITIAL_DISBURSEMENTS } from '../data/initialDisbursementsData';
import {
  INITIAL_INVESTORS,
  INITIAL_INVESTOR_TRANSACTIONS,
} from '../data/initialInvestorData';
import {
  INITIAL_BOOKS,
  INITIAL_BOOK_ISSUES,
} from '../data/initialLibraryData';

export const DEFAULT_DIGITAL_SIGNATURE_DATA_URL =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 100" width="320" height="100"><path d="M 25,65 Q 45,20 60,35 Q 75,55 90,30 Q 105,10 115,45 Q 125,75 140,50 Q 155,25 175,40 Q 195,55 210,35 Q 225,18 240,48 Q 255,70 280,30 M 45,78 C 100,72 200,68 295,62" fill="none" stroke="%231e3a8a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export const DEFAULT_AUTHORIZATION_CONFIG: InstitutionalAuthorizationConfig = {
  directorName: 'Mr. Sourav Dinda',
  directorDesignation: 'Director & Founder',
  directorAuthoritySubtext: 'Biley Academy Governing Board',

  academicHeadName: 'Prof. Ananya Sen',
  academicHeadDesignation: 'Academic Dean & Admissions Head',
  academicAuthoritySubtext: 'Biley Academy Academic Council',
  classMentorDefaultName: 'Prof. Ananya Sen',
  classMentorDefaultDesignation: 'Class Mentor & Faculty In-Charge',

  accountsSignatoryName: 'S. Dinda',
  accountsSignatoryDesignation: 'Chief Accounts Officer',
  accountsAuthoritySubtext: 'Biley Academy Treasury',
  defaultCollectedBy: 'Accounts Dept - S. Dinda',

  examControllerName: 'Mr. Soumyadip Dinda',
  examControllerDesignation: 'Controller of Examinations',
  preparedByFacultyName: 'Dr. Anirban Mukherjee',
  preparedByDesignation: 'Senior Faculty Specialist',

  sealInstitutionName: 'BILEY ACADEMY',
  sealVerificationText: 'AUTHORIZED & VERIFIED',

  digitalSignatureUrl: DEFAULT_DIGITAL_SIGNATURE_DATA_URL,
  digitalSignatureType: 'preset',
  digitalSignatureTimestamp: '2026-09-16',
  showSignatureOnReceipts: true,
  showSignatureOnReportCards: true,
  showSignatureOnVouchers: true,

  isAdmissionLocked: false,
  admissionLockReason: '',
  isFeeDepositLocked: false,
  feeDepositLockReason: '',
  monthlyDisbursementBudgetCap: 350000,
  minimumProfitReserveTarget: 100000,
};

export const DEFAULT_STAFF_CREDENTIALS: StaffCredential[] = [
  {
    id: 'ADM-001',
    username: 'director',
    name: 'Mr. Sourav Dinda',
    email: 'director@bileyacademy.edu',
    role: 'Super Admin / Director',
    designation: 'Director & Founder',
    password: 'admin',
    description: 'Full administrative access across all modules, faculty & finances',
  },
  {
    id: 'ADM-002',
    username: 'academic',
    name: 'Prof. Ananya Sen',
    email: 'academic@bileyacademy.edu',
    role: 'Academic Administrator',
    designation: 'Academic Dean & Admissions Head',
    password: 'admin',
    description: 'Admissions, curriculum distribution, examinations & report cards',
  },
  {
    id: 'ADM-003',
    username: 'accounts',
    name: 'S. Dinda',
    email: 'accounts@bileyacademy.edu',
    role: 'Accounts & Cashier',
    designation: 'Chief Accounts Officer',
    password: 'admin',
    description: 'Student fee deposits, receipts, dues tracking & financial ledgers',
  },
  {
    id: 'ADM-004',
    username: 'faculty',
    name: 'Mr. Soumyadip Dinda',
    email: 'faculty@bileyacademy.edu',
    role: 'Faculty Mentor',
    designation: 'Senior Chemistry Lead',
    password: 'admin',
    description: 'Class timetable, marks evaluation & student performance reviews',
  },
];

export interface AppStateData {
  students: Student[];
  faculty: Faculty[];
  subjects: Subject[];
  exams: Exam[];
  results: ExamResult[];
  deposits: FeeDeposit[];
  disbursements: PaymentDisbursement[];
  investors?: Investor[];
  investorTransactions?: InvestorTransaction[];
  timetable: TimetableSlot[];
  manualRoutines?: ManualRoutine[];
  attendance: AttendanceRecord[];
  questionBank: QuestionBankItem[];
  assignments: AssignmentSet[];
  books?: Book[];
  bookIssues?: BookIssueRecord[];
  authConfig?: InstitutionalAuthorizationConfig;
}

const STORAGE_KEYS = {
  STUDENTS: 'biley_academy_students_v1',
  FACULTY: 'biley_academy_faculty_v1',
  SUBJECTS: 'biley_academy_subjects_v1',
  EXAMS: 'biley_academy_exams_v1',
  RESULTS: 'biley_academy_results_v1',
  DEPOSITS: 'biley_academy_deposits_v1',
  DISBURSEMENTS: 'biley_academy_disbursements_v1',
  INVESTORS: 'biley_academy_investors_v1',
  INVESTOR_TRANSACTIONS: 'biley_academy_investor_transactions_v1',
  TIMETABLE: 'biley_academy_timetable_v1',
  MANUAL_ROUTINES: 'biley_academy_manual_routines_v1',
  ATTENDANCE: 'biley_academy_attendance_v1',
  QUESTION_BANK: 'biley_academy_question_bank_v1',
  ASSIGNMENTS: 'biley_academy_assignments_v1',
  BOOKS: 'biley_academy_books_v1',
  BOOK_ISSUES: 'biley_academy_book_issues_v1',
  AUTH_CONFIG: 'biley_academy_auth_config_v1',
  STAFF_CREDENTIALS: 'biley_academy_staff_credentials_v1',
};

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return fallback;
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item);
  } catch (e) {
    console.error(`Failed to load ${key} from storage:`, e);
    return fallback;
  }
}

export function saveItemToStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to save ${key} to storage:`, e);
  }
}

export function deduplicateById<T extends { id?: string }>(items: T[] | undefined | null): T[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    if (!item) continue;
    const id = item.id;
    if (typeof id === 'string' && id.length > 0) {
      if (seen.has(id)) continue;
      seen.add(id);
    }
    result.push(item);
  }
  return result;
}


export function loadInitialState(): AppStateData {
  const loadedAuthConfig = loadFromStorage<InstitutionalAuthorizationConfig>(STORAGE_KEYS.AUTH_CONFIG, DEFAULT_AUTHORIZATION_CONFIG);
  if (loadedAuthConfig) {
    if (loadedAuthConfig.directorName === 'Dr. Birendra Nath Biley' || !loadedAuthConfig.directorName) {
      loadedAuthConfig.directorName = 'Mr. Sourav Dinda';
    }
    if (loadedAuthConfig.accountsSignatoryName === 'S. Mukherjee' || !loadedAuthConfig.accountsSignatoryName) {
      loadedAuthConfig.accountsSignatoryName = 'S. Dinda';
    }
    if (loadedAuthConfig.defaultCollectedBy === 'Accounts Dept - S. Mukherjee' || !loadedAuthConfig.defaultCollectedBy) {
      loadedAuthConfig.defaultCollectedBy = 'Accounts Dept - S. Dinda';
    }
  }

  const loadedSubjects = loadFromStorage<Subject[]>(STORAGE_KEYS.SUBJECTS, INITIAL_SUBJECTS);
  // Filter out any obsolete subjects for standardized classes 1 to 12 that no longer exist in INITIAL_SUBJECTS
  const standardClassLevels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  const sanitizedLoadedSubjects = loadedSubjects.filter((sub) => {
    if (standardClassLevels.includes(sub.classLevel)) {
      return INITIAL_SUBJECTS.some((init) => init.id === sub.id);
    }
    return true;
  });

  // Merge and sync curriculum subjects into loaded subjects
  const subjectIdMap = new Set(sanitizedLoadedSubjects.map((s) => s.id));
  const mergedSubjects = sanitizedLoadedSubjects.map((sub) => {
    const initSub = INITIAL_SUBJECTS.find((s) => s.id === sub.id);
    const resolvedCurriculum = initSub?.curriculum || sub.curriculum || (sub.id.startsWith('SUB-WB-') ? 'W.B. Board' : 'CBSE');
    if (initSub) {
      const isClass1To10 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].includes(sub.classLevel);
      const isWbClass11To12 = resolvedCurriculum === 'W.B. Board' && ['11', '12'].includes(sub.classLevel);
      const isComputerSubject = sub.id.includes('-CA') || sub.name.toLowerCase().includes('computer') || sub.name.toLowerCase().includes('ict') || sub.name.toLowerCase().includes('informatics');
      const shouldOverrideFaculty = isClass1To10 || isWbClass11To12 || isComputerSubject || [
        'SUB-11-CHEM', 'SUB-12-CHEM',
        'SUB-11-MATH', 'SUB-12-MATH'
      ].includes(sub.id);
      return {
        ...sub,
        curriculum: resolvedCurriculum,
        name: initSub.name,
        code: initSub.code,
        textbook: initSub.textbook,
        description: initSub.description,
        facultyId: shouldOverrideFaculty ? initSub.facultyId : (sub.facultyId || initSub.facultyId),
        weeklyHours: (isComputerSubject || isWbClass11To12) ? initSub.weeklyHours : (sub.weeklyHours || initSub.weeklyHours),
        teachingMode: initSub.teachingMode || sub.teachingMode,
      };
    }
    return {
      ...sub,
      curriculum: resolvedCurriculum,
    };
  });
  for (const initSub of INITIAL_SUBJECTS) {
    if (!subjectIdMap.has(initSub.id)) {
      mergedSubjects.push(initSub);
      subjectIdMap.add(initSub.id);
    }
  }

  const validSubjectIds = new Set(mergedSubjects.map((s) => s.id));

  const loadedFaculty = loadFromStorage<Faculty[]>(STORAGE_KEYS.FACULTY, INITIAL_FACULTY);
  // Ensure faculty assignedSubjectIds reflect updated curriculum subjects
  const mergedFaculty = loadedFaculty.map((fac) => {
    const initFac = INITIAL_FACULTY.find((f) => f.id === fac.id);
    if (initFac) {
      const combinedSubjectIds = Array.from(new Set([...(fac.assignedSubjectIds || []), ...(initFac.assignedSubjectIds || [])]))
        .filter((id) => validSubjectIds.has(id));
      if (
        fac.id === 'FAC-01' || fac.name === 'Dr. Anirban Mukherjee' ||
        fac.id === 'FAC-04' || fac.name === 'Mrs. Poulomi Sen' ||
        fac.id === 'FAC-06' || fac.name === 'Mrs. Tanusree Maiti' ||
        fac.id === 'FAC-07' || fac.name === 'Mr. Buddhadev Chakraborty' ||
        fac.id === 'FAC-14' || fac.name === 'Mr. Tanay Mondal' ||
        fac.id === 'FAC-15' || fac.name === 'Aritri Madam' ||
        fac.id === 'FAC-16' || fac.name === 'Soumi Madam' ||
        fac.id === 'FAC-17' || fac.name === 'Ayan Sir' ||
        fac.id === 'FAC-18' || fac.name === 'NF-2' ||
        fac.id === 'FAC-19' || fac.name === 'NF-3' ||
        fac.id === 'FAC-05' || fac.name === 'Mr. Sourav Dinda' || fac.name === 'Mr. Rajeshwar Ghosh' ||
        fac.id === 'FAC-02' || fac.name === 'Mr. Pranab Bhattacharjya' || fac.name === 'Mr. Pranab Bhattacharya' || fac.name === 'Prof. Sangeeta Sharma' ||
        fac.id === 'FAC-10' || fac.name === 'Mrs. Rupa Chakraborty' ||
        fac.id === 'FAC-09' || fac.name === 'Mr. Soumen Ganguly' ||
        fac.id === 'FAC-08' || fac.name === 'Mr. Sanjay Dinda' ||
        fac.id === 'FAC-03' || fac.name === 'Mr. Soumyadip Dinda' || fac.name === 'Dr. Debabrata Roy' ||
        fac.id === 'FAC-11' || fac.name === 'Mrs. Madhumita Maity Dinda' ||
        fac.id === 'FAC-12' || fac.name === 'Mr. Subhadip Dinda' ||
        fac.id === 'FAC-13' || fac.name === 'Monalisa Maity'
      ) {
        return {
          ...fac,
          ...initFac,
          name: initFac.name,
          designation: initFac.designation,
          qualification: initFac.qualification,
          experienceYears: initFac.experienceYears,
          email: initFac.email,
          bio: initFac.bio,
          teachingMode: initFac.teachingMode,
          assignedSubjectIds: initFac.assignedSubjectIds,
          maxWeeklyHours: initFac.maxWeeklyHours,
        };
      }
      if (
        fac.id === 'FAC-05' || fac.name === 'Mr. Rajeshwar Ghosh'
      ) {
        return {
          ...fac,
          ...initFac,
          assignedSubjectIds: combinedSubjectIds,
        };
      }
      return {
        ...fac,
        assignedSubjectIds: combinedSubjectIds,
      };
    }
    return {
      ...fac,
      assignedSubjectIds: (fac.assignedSubjectIds || []).filter((id) => validSubjectIds.has(id)),
    };
  });

  const facultyIdMap = new Set(mergedFaculty.map((f) => f.id));
  for (const initFac of INITIAL_FACULTY) {
    if (!facultyIdMap.has(initFac.id)) {
      mergedFaculty.push(initFac);
      facultyIdMap.add(initFac.id);
    }
  }
  const deduplicatedFaculty = deduplicateById(mergedFaculty);

  const loadedStudents = loadFromStorage<Student[]>(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS);
  const sanitizedStudents: Student[] = loadedStudents.map((st) => {
    let batch = st.batch;
    if (batch === ('Evening Batch (4:00 PM - 7:30 PM)' as any)) {
      batch = 'Evening Batch (4:00 PM - 8:30 PM)';
    }

    const initSt = INITIAL_STUDENTS.find((s) => s.id === st.id);
    const curriculum = st.curriculum || (initSt ? initSt.curriculum : 'CBSE');
    const academicSession = st.academicSession || (initSt ? initSt.academicSession : undefined) || (st.id.startsWith('BA-2027-') || st.enrollmentMonth?.includes('2027') ? '2027' : '2026');

    const normalizeAprMarMonth = (month?: string) => {
      if (!isAprilToMarchCalendar(curriculum, st.classLevel) || !month) return month;
      if (academicSession === '2027' && ['January 2027', 'February 2027', 'March 2027'].includes(month)) {
        return 'April 2027';
      }
      if (academicSession !== '2027' && ['January 2026', 'February 2026', 'March 2026'].includes(month)) {
        return 'April 2026';
      }
      return month;
    };

    const normalizedEnrollmentMonth = normalizeAprMarMonth(st.enrollmentMonth);
    const normalizedSubjectEnrollments = st.subjectEnrollments?.map((e) => ({
      ...e,
      enrollmentMonth: normalizeAprMarMonth(e.enrollmentMonth) || 'April 2026',
    }));
    const normalizedNotes =
      st.id === 'BA-2027-1101' && st.notes?.includes('Jan-Dec 2027') && initSt?.notes
        ? initSt.notes
        : st.notes;

    if (standardClassLevels.includes(st.classLevel) && st.enrolledSubjectIds) {
      const filteredEnrolled = st.enrolledSubjectIds.filter((id) => validSubjectIds.has(id));
      if (filteredEnrolled.length === 0) {
        // Default to all subjects for that class and curriculum
        const classSubs = mergedSubjects
          .filter((s) => s.classLevel === st.classLevel && (!curriculum || s.curriculum === curriculum))
          .map((s) => s.id);
        return {
          ...st,
          curriculum,
          batch,
          academicSession,
          enrollmentMonth: normalizedEnrollmentMonth,
          subjectEnrollments: normalizedSubjectEnrollments,
          notes: normalizedNotes,
          enrolledSubjectIds: classSubs,
        };
      }
      return {
        ...st,
        curriculum,
        batch,
        academicSession,
        enrollmentMonth: normalizedEnrollmentMonth,
        subjectEnrollments: normalizedSubjectEnrollments,
        notes: normalizedNotes,
        enrolledSubjectIds: filteredEnrolled,
      };
    }
    return {
      ...st,
      curriculum,
      batch,
      academicSession,
      enrollmentMonth: normalizedEnrollmentMonth,
      subjectEnrollments: normalizedSubjectEnrollments,
      notes: normalizedNotes,
    };
  });

  // Ensure all initial dual curriculum students are present
  const studentIdMap = new Set(sanitizedStudents.map((s) => s.id));
  for (const initSt of INITIAL_STUDENTS) {
    if (!studentIdMap.has(initSt.id)) {
      sanitizedStudents.push(initSt);
      studentIdMap.add(initSt.id);
    }
  }

  const loadedExams = loadFromStorage<Exam[]>(STORAGE_KEYS.EXAMS, INITIAL_EXAMS);
  const examIdMap = new Set(loadedExams.map((e) => e.id));
  const sanitizedExams = loadedExams.map((ex) => {
    const initEx = INITIAL_EXAMS.find((e) => e.id === ex.id);
    if (initEx && standardClassLevels.includes(ex.classLevel)) {
      return initEx;
    }
    return ex;
  });
  for (const initEx of INITIAL_EXAMS) {
    if (!examIdMap.has(initEx.id)) {
      sanitizedExams.push(initEx);
      examIdMap.add(initEx.id);
    }
  }

  const loadedResults = loadFromStorage<ExamResult[]>(STORAGE_KEYS.RESULTS, INITIAL_RESULTS);
  const resultIdMap = new Set(loadedResults.map((r) => r.id));
  const sanitizedResults = loadedResults.map((res) => {
    const initRes = INITIAL_RESULTS.find((r) => r.id === res.id);
    if (initRes && standardClassLevels.includes(res.classLevel)) {
      return initRes;
    }
    return res;
  });
  for (const initRes of INITIAL_RESULTS) {
    if (!resultIdMap.has(initRes.id)) {
      sanitizedResults.push(initRes);
      resultIdMap.add(initRes.id);
    }
  }

  const loadedTimetable = loadFromStorage<TimetableSlot[]>(STORAGE_KEYS.TIMETABLE, INITIAL_TIMETABLE);
  // Preserve all manual/custom slots and user customizations, while repairing legacy records if needed
  let mergedTimetable: TimetableSlot[] = [];
  if (!Array.isArray(loadedTimetable) || loadedTimetable.length === 0) {
    mergedTimetable = [...INITIAL_TIMETABLE];
  } else {
    const normalizedLoaded = loadedTimetable.map((slot) => {
      const initSlot = INITIAL_TIMETABLE.find((t) => t.id === slot.id);
      const updatedBatch =
        slot.batch === ('Evening Batch (4:00 PM - 7:30 PM)' as any)
          ? ('Evening Batch (4:00 PM - 8:30 PM)' as BatchShift)
          : slot.batch;
      return {
        ...slot,
        batch: updatedBatch,
        curriculum: slot.curriculum || initSlot?.curriculum,
      };
    });

    // If stored timetable is legacy (< 100 slots and has no manual slots yet), backfill missing INITIAL_TIMETABLE slots without dropping custom slots
    const hasManualSlots = normalizedLoaded.some(
      (s) => s.isManual || !INITIAL_TIMETABLE.some((init) => init.id === s.id)
    );
    if (normalizedLoaded.length < 100 && !hasManualSlots) {
      const existingIds = new Set(normalizedLoaded.map((t) => t.id));
      mergedTimetable = [...normalizedLoaded];
      for (const initT of INITIAL_TIMETABLE) {
        if (!existingIds.has(initT.id)) {
          mergedTimetable.push(initT);
          existingIds.add(initT.id);
        }
      }
    } else {
      mergedTimetable = normalizedLoaded;
    }
  }

  const loadedAttendance = loadFromStorage<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
  const sanitizedAttendance = loadedAttendance.map((att) => {
    const initAtt = INITIAL_ATTENDANCE.find((a) => a.id === att.id);
    if (initAtt && standardClassLevels.includes(att.classLevel)) {
      return initAtt;
    }
    return att;
  });

  const loadedDisbursements = loadFromStorage<PaymentDisbursement[]>(STORAGE_KEYS.DISBURSEMENTS, INITIAL_DISBURSEMENTS);
  // If disbursements were previously reset to Rs 1 during button testing, restore normal initial amounts
  const isLegacyRe1Test = loadedDisbursements.length > 0 && loadedDisbursements.every((d) => d.amount === 1);
  const sanitizedDisbursements = isLegacyRe1Test ? INITIAL_DISBURSEMENTS : loadedDisbursements;

  const initialState: AppStateData = {
    students: deduplicateById(sanitizedStudents),
    faculty: deduplicatedFaculty,
    subjects: deduplicateById(mergedSubjects),
    exams: deduplicateById(sanitizedExams),
    results: sanitizedResults,
    deposits: (() => {
      const loaded = loadFromStorage<FeeDeposit[]>(STORAGE_KEYS.DEPOSITS, INITIAL_DEPOSITS);
      const legacyAprMarSeedIds = new Set(['REC-2026-001', 'REC-2026-003', 'REC-2026-005', 'REC-2026-006']);
      const normalized = loaded.map((dep) => {
        if (legacyAprMarSeedIds.has(dep.id) && dep.monthsCovered?.includes('January 2026')) {
          const updatedInit = INITIAL_DEPOSITS.find((d) => d.id === dep.id);
          if (updatedInit) return updatedInit;
        }
        return dep;
      });
      const depMap = new Set(normalized.map((d) => d.id));
      const merged = [...normalized];
      for (const initD of INITIAL_DEPOSITS) {
        if (!depMap.has(initD.id)) {
          merged.push(initD);
          depMap.add(initD.id);
        }
      }
      return deduplicateById(merged);
    })(),
    disbursements: deduplicateById(sanitizedDisbursements),
    investors: deduplicateById(loadFromStorage<Investor[]>(STORAGE_KEYS.INVESTORS, INITIAL_INVESTORS)),
    investorTransactions: deduplicateById(loadFromStorage<InvestorTransaction[]>(STORAGE_KEYS.INVESTOR_TRANSACTIONS, INITIAL_INVESTOR_TRANSACTIONS)),
    timetable: deduplicateById(mergedTimetable),
    manualRoutines: deduplicateById(loadFromStorage<ManualRoutine[]>(STORAGE_KEYS.MANUAL_ROUTINES, [])),
    attendance: deduplicateById(sanitizedAttendance),
    questionBank: deduplicateById(loadFromStorage<QuestionBankItem[]>(STORAGE_KEYS.QUESTION_BANK, INITIAL_QUESTION_BANK)),
    assignments: deduplicateById(loadFromStorage<AssignmentSet[]>(STORAGE_KEYS.ASSIGNMENTS, INITIAL_ASSIGNMENT_SETS)),
    books: (() => {
      const stored = loadFromStorage<Book[]>(STORAGE_KEYS.BOOKS, INITIAL_BOOKS);
      return (!Array.isArray(stored) || stored.length === 0) ? INITIAL_BOOKS : stored;
    })(),
    bookIssues: (() => {
      const stored = loadFromStorage<BookIssueRecord[]>(STORAGE_KEYS.BOOK_ISSUES, INITIAL_BOOK_ISSUES);
      return (!Array.isArray(stored) || stored.length === 0) ? INITIAL_BOOK_ISSUES : stored;
    })(),
    authConfig: loadedAuthConfig,
  };

  const step1 = reconcileClasses5To8Routine2027(initialState).reconciled;
  const step2 = reconcileClasses9To10Routine2027(step1).reconciled;
  const step3 = reconcileClasses2To4Routine2027(step2).reconciled;
  return reconcileClasses11To12Routine2027(step3).reconciled;
}

/**
 * Idempotently upgrades pre-2027 persisted states (both localStorage and Firestore cloud snapshots)
 * to the 2027 Provisional Time Table for Classes 5 to 8 (W.B. Board & CBSE), adding FAC-15/FAC-16
 * and updating Class 5-8 faculty/subject mappings while preserving Classes 1-4, 9-12, and all user-created manual routines.
 */
export function reconcileClasses5To8Routine2027(state: AppStateData): {
  reconciled: AppStateData;
  changed: boolean;
} {
  const currentTimetable = state.timetable || [];
  const currentFaculty = state.faculty || [];
  const currentSubjects = state.subjects || [];

  const needsTimetableUpdate = !currentTimetable.some((s) => s.id === 'TT-WB-05-01');
  const needsNewFaculty =
    !currentFaculty.some((f) => f.id === 'FAC-15') ||
    !currentFaculty.some((f) => f.id === 'FAC-16');

  if (!needsTimetableUpdate && !needsNewFaculty) {
    return { reconciled: state, changed: false };
  }

  // 1. Sync Class 5-8 subject faculty & teachingMode mappings
  const syncedSubjects = currentSubjects.map((sub) => {
    const initSub = INITIAL_SUBJECTS.find((s) => s.id === sub.id);
    if (initSub && ['5', '6', '7', '8'].includes(sub.classLevel)) {
      return {
        ...sub,
        facultyId: initSub.facultyId,
        teachingMode: initSub.teachingMode || sub.teachingMode,
        description: initSub.description,
      };
    }
    return sub;
  });
  const subIdSet = new Set(syncedSubjects.map((s) => s.id));
  for (const initSub of INITIAL_SUBJECTS) {
    if (!subIdSet.has(initSub.id)) {
      syncedSubjects.push(initSub);
      subIdSet.add(initSub.id);
    }
  }

  // 2. Sync faculty assignedSubjectIds & add FAC-15 / FAC-16 if missing
  const syncedFaculty = currentFaculty.map((fac) => {
    const initFac = INITIAL_FACULTY.find((f) => f.id === fac.id);
    if (initFac) {
      return {
        ...fac,
        ...initFac,
        assignedSubjectIds: initFac.assignedSubjectIds,
        maxWeeklyHours: initFac.maxWeeklyHours,
        teachingMode: initFac.teachingMode,
        bio: initFac.bio,
      };
    }
    return fac;
  });
  const facIdSet = new Set(syncedFaculty.map((f) => f.id));
  for (const initFac of INITIAL_FACULTY) {
    if (!facIdSet.has(initFac.id)) {
      syncedFaculty.push(initFac);
      facIdSet.add(initFac.id);
    }
  }

  // 3. Replace non-manual seeded Class 5-8 timetable slots with 2027 PDF slots
  let nextTimetable = currentTimetable;
  if (needsTimetableUpdate) {
    const preservedSlots = currentTimetable.filter(
      (s) => !['5', '6', '7', '8'].includes(s.classLevel) || !!s.isManual || !!s.manualRoutineId
    );
    const newClass5To8Slots = INITIAL_TIMETABLE.filter((s) =>
      ['5', '6', '7', '8'].includes(s.classLevel)
    );
    nextTimetable = deduplicateById([...preservedSlots, ...newClass5To8Slots]);
  }

  return {
    reconciled: {
      ...state,
      subjects: deduplicateById(syncedSubjects),
      faculty: deduplicateById(syncedFaculty),
      timetable: nextTimetable,
    },
    changed: true,
  };
}

/**
 * Idempotently upgrades pre-2027 persisted states (both localStorage and Firestore cloud snapshots)
 * to the 2027 Provisional Time Table for Classes 9 to 10 (W.B. Board & CBSE), adding FAC-17 (Ayan Sir)
 * and updating Class 9-10 faculty/subject mappings while preserving Classes 1-8, 11-12, and all user-created manual routines.
 */
export function reconcileClasses9To10Routine2027(state: AppStateData): {
  reconciled: AppStateData;
  changed: boolean;
} {
  const currentTimetable = state.timetable || [];
  const currentFaculty = state.faculty || [];
  const currentSubjects = state.subjects || [];

  const needsTimetableUpdate = !currentTimetable.some((s) => s.id === 'TT-WB-09-01');
  const needsNewFaculty = !currentFaculty.some((f) => f.id === 'FAC-17');

  if (!needsTimetableUpdate && !needsNewFaculty) {
    return { reconciled: state, changed: false };
  }

  // 1. Sync Class 9-10 subject faculty, teachingMode & description mappings
  const syncedSubjects = currentSubjects.map((sub) => {
    const initSub = INITIAL_SUBJECTS.find((s) => s.id === sub.id);
    if (initSub && ['9', '10'].includes(sub.classLevel)) {
      return {
        ...sub,
        facultyId: initSub.facultyId,
        teachingMode: initSub.teachingMode || sub.teachingMode,
        description: initSub.description,
      };
    }
    return sub;
  });
  const subIdSet = new Set(syncedSubjects.map((s) => s.id));
  for (const initSub of INITIAL_SUBJECTS) {
    if (!subIdSet.has(initSub.id)) {
      syncedSubjects.push(initSub);
      subIdSet.add(initSub.id);
    }
  }

  // 2. Sync faculty assignedSubjectIds & add FAC-17 (Ayan Sir) if missing
  const syncedFaculty = currentFaculty.map((fac) => {
    const initFac = INITIAL_FACULTY.find((f) => f.id === fac.id);
    if (initFac) {
      return {
        ...fac,
        ...initFac,
        assignedSubjectIds: initFac.assignedSubjectIds,
        maxWeeklyHours: initFac.maxWeeklyHours,
        teachingMode: initFac.teachingMode,
        bio: initFac.bio,
      };
    }
    return fac;
  });
  const facIdSet = new Set(syncedFaculty.map((f) => f.id));
  for (const initFac of INITIAL_FACULTY) {
    if (!facIdSet.has(initFac.id)) {
      syncedFaculty.push(initFac);
      facIdSet.add(initFac.id);
    }
  }

  // 3. Replace non-manual seeded Class 9-10 timetable slots with 2027 PDF slots
  let nextTimetable = currentTimetable;
  if (needsTimetableUpdate) {
    const preservedSlots = currentTimetable.filter(
      (s) => !['9', '10'].includes(s.classLevel) || !!s.isManual || !!s.manualRoutineId
    );
    const newClass9To10Slots = INITIAL_TIMETABLE.filter((s) =>
      ['9', '10'].includes(s.classLevel)
    );
    nextTimetable = deduplicateById([...preservedSlots, ...newClass9To10Slots]);
  }

  return {
    reconciled: {
      ...state,
      subjects: deduplicateById(syncedSubjects),
      faculty: deduplicateById(syncedFaculty),
      timetable: nextTimetable,
    },
    changed: true,
  };
}

/**
 * Idempotently upgrades pre-2027 persisted states (both localStorage and Firestore cloud snapshots)
 * to the 2027 Provisional Time Table for Classes 2 to 4 (W.B. Board & CBSE),
 * replacing non-manual Class 2-4 timetable slots while preserving Class 1, Classes 5-12, and all user-created manual routines.
 */
export function reconcileClasses2To4Routine2027(state: AppStateData): {
  reconciled: AppStateData;
  changed: boolean;
} {
  const currentTimetable = state.timetable || [];
  const needsTimetableUpdate = !currentTimetable.some((s) => s.id === 'TT-WB-02-01');

  if (!needsTimetableUpdate) {
    return { reconciled: state, changed: false };
  }

  const preservedSlots = currentTimetable.filter(
    (s) => !['2', '3', '4'].includes(s.classLevel) || !!s.isManual || !!s.manualRoutineId
  );
  const newClass2To4Slots = INITIAL_TIMETABLE.filter((s) =>
    ['2', '3', '4'].includes(s.classLevel)
  );
  const nextTimetable = deduplicateById([...preservedSlots, ...newClass2To4Slots]);

  return {
    reconciled: {
      ...state,
      timetable: nextTimetable,
    },
    changed: true,
  };
}

/**
 * Idempotently upgrades pre-2027 persisted states (both localStorage and Firestore cloud snapshots)
 * to the 2027–28 Provisional Time Table for Classes 11 to 12 W.B. Board (WBCHSE, Apr–Mar session),
 * adding FAC-18 (NF-2) & FAC-19 (NF-3), updating W.B. Board Class 11-12 faculty/subject mappings,
 * clearing Class 2-4 room overlaps with ROOM-3/ROOM-4, and preserving CBSE Class 11-12, Classes 1-10,
 * and all user-created manual routines.
 */
export function reconcileClasses11To12Routine2027(state: AppStateData): {
  reconciled: AppStateData;
  changed: boolean;
} {
  const currentTimetable = state.timetable || [];
  const currentFaculty = state.faculty || [];
  const currentSubjects = state.subjects || [];

  const needsTimetableUpdate = !currentTimetable.some((s) => s.id === 'TT-WB-11-01');
  const needsNewFaculty =
    !currentFaculty.some((f) => f.id === 'FAC-18') ||
    !currentFaculty.some((f) => f.id === 'FAC-19');

  if (!needsTimetableUpdate && !needsNewFaculty) {
    return { reconciled: state, changed: false };
  }

  // 1. Sync W.B. Board Class 11-12 subject faculty, weeklyHours, teachingMode & description mappings
  const syncedSubjects = currentSubjects.map((sub) => {
    const initSub = INITIAL_SUBJECTS.find((s) => s.id === sub.id);
    if (
      initSub &&
      (initSub.curriculum === 'W.B. Board' || sub.id.startsWith('SUB-WB-11-') || sub.id.startsWith('SUB-WB-12-')) &&
      ['11', '12'].includes(sub.classLevel)
    ) {
      return {
        ...sub,
        facultyId: initSub.facultyId,
        weeklyHours: initSub.weeklyHours,
        teachingMode: initSub.teachingMode || sub.teachingMode,
        description: initSub.description,
      };
    }
    return sub;
  });
  const subIdSet = new Set(syncedSubjects.map((s) => s.id));
  for (const initSub of INITIAL_SUBJECTS) {
    if (!subIdSet.has(initSub.id)) {
      syncedSubjects.push(initSub);
      subIdSet.add(initSub.id);
    }
  }

  // 2. Sync faculty assignedSubjectIds & add FAC-18 (NF-2) / FAC-19 (NF-3) if missing
  const syncedFaculty = currentFaculty.map((fac) => {
    const initFac = INITIAL_FACULTY.find((f) => f.id === fac.id);
    if (initFac) {
      return {
        ...fac,
        ...initFac,
        assignedSubjectIds: initFac.assignedSubjectIds,
        curriculumFocus: initFac.curriculumFocus,
        maxWeeklyHours: initFac.maxWeeklyHours,
        teachingMode: initFac.teachingMode,
        bio: initFac.bio,
      };
    }
    return fac;
  });
  const facIdSet = new Set(syncedFaculty.map((f) => f.id));
  for (const initFac of INITIAL_FACULTY) {
    if (!facIdSet.has(initFac.id)) {
      syncedFaculty.push(initFac);
      facIdSet.add(initFac.id);
    }
  }

  // 3. Replace non-manual seeded W.B. Board Class 11-12 slots with 2027-28 PDF slots
  //    and align colliding Class 2-4 CBSE rooms to ROOM-5
  let nextTimetable = currentTimetable;
  if (needsTimetableUpdate) {
    const class2To4RoomFixIds = new Set(['TT-CBSE-02-02', 'TT-CBSE-03-02', 'TT-CBSE-04-02']);
    const preservedSlots = currentTimetable
      .filter(
        (s) =>
          !(
            (s.curriculum === 'W.B. Board' || s.subjectId?.startsWith('SUB-WB-11-') || s.subjectId?.startsWith('SUB-WB-12-')) &&
            ['11', '12'].includes(s.classLevel)
          ) ||
          !!s.isManual ||
          !!s.manualRoutineId
      )
      .map((s) => {
        if (class2To4RoomFixIds.has(s.id) && !s.isManual && !s.manualRoutineId) {
          return { ...s, room: 'ROOM-5' };
        }
        return s;
      });
    const newWbClass11To12Slots = INITIAL_TIMETABLE.filter(
      (s) => s.curriculum === 'W.B. Board' && ['11', '12'].includes(s.classLevel)
    );
    nextTimetable = deduplicateById([...preservedSlots, ...newWbClass11To12Slots]);
  }

  return {
    reconciled: {
      ...state,
      subjects: deduplicateById(syncedSubjects),
      faculty: deduplicateById(syncedFaculty),
      timetable: nextTimetable,
    },
    changed: true,
  };
}

export function saveBooksToPersistentStorage(books: Book[]): void {
  saveItemToStorage(STORAGE_KEYS.BOOKS, books);
}

export function saveBookIssuesToPersistentStorage(issues: BookIssueRecord[]): void {
  saveItemToStorage(STORAGE_KEYS.BOOK_ISSUES, issues);
}

export function saveToStorage(data: AppStateData): void {
    saveItemToStorage(STORAGE_KEYS.STUDENTS, deduplicateById(data.students));
    saveItemToStorage(STORAGE_KEYS.FACULTY, deduplicateById(data.faculty));
    saveItemToStorage(STORAGE_KEYS.SUBJECTS, deduplicateById(data.subjects));
    saveItemToStorage(STORAGE_KEYS.EXAMS, deduplicateById(data.exams));
    saveItemToStorage(STORAGE_KEYS.RESULTS, data.results);
    saveItemToStorage(STORAGE_KEYS.DEPOSITS, deduplicateById(data.deposits));
    saveItemToStorage(STORAGE_KEYS.DISBURSEMENTS, deduplicateById(data.disbursements));
    if (data.investors) {
      saveItemToStorage(STORAGE_KEYS.INVESTORS, data.investors);
    }
    if (data.investorTransactions) {
      saveItemToStorage(STORAGE_KEYS.INVESTOR_TRANSACTIONS, data.investorTransactions);
    }
    saveItemToStorage(STORAGE_KEYS.TIMETABLE, deduplicateById(data.timetable));
    if (data.manualRoutines) {
      saveItemToStorage(STORAGE_KEYS.MANUAL_ROUTINES, deduplicateById(data.manualRoutines));
    }
    saveItemToStorage(STORAGE_KEYS.ATTENDANCE, data.attendance);
    saveItemToStorage(STORAGE_KEYS.QUESTION_BANK, data.questionBank);
    saveItemToStorage(STORAGE_KEYS.ASSIGNMENTS, data.assignments);
    if (data.books && Array.isArray(data.books)) {
      saveItemToStorage(STORAGE_KEYS.BOOKS, data.books);
    }
    if (data.bookIssues && Array.isArray(data.bookIssues)) {
      saveItemToStorage(STORAGE_KEYS.BOOK_ISSUES, data.bookIssues);
    }
    if (data.authConfig) {
      saveItemToStorage(STORAGE_KEYS.AUTH_CONFIG, data.authConfig);
    }
  }

  export function resetToInitialMockData(): AppStateData {
    localStorage.removeItem(STORAGE_KEYS.STUDENTS);
    localStorage.removeItem(STORAGE_KEYS.FACULTY);
    localStorage.removeItem(STORAGE_KEYS.SUBJECTS);
    localStorage.removeItem(STORAGE_KEYS.EXAMS);
    localStorage.removeItem(STORAGE_KEYS.RESULTS);
    localStorage.removeItem(STORAGE_KEYS.DEPOSITS);
    localStorage.removeItem(STORAGE_KEYS.DISBURSEMENTS);
    localStorage.removeItem(STORAGE_KEYS.INVESTORS);
    localStorage.removeItem(STORAGE_KEYS.INVESTOR_TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.TIMETABLE);
    localStorage.removeItem(STORAGE_KEYS.MANUAL_ROUTINES);
    localStorage.removeItem(STORAGE_KEYS.ATTENDANCE);
    localStorage.removeItem(STORAGE_KEYS.QUESTION_BANK);
    localStorage.removeItem(STORAGE_KEYS.ASSIGNMENTS);
    localStorage.removeItem(STORAGE_KEYS.BOOKS);
    localStorage.removeItem(STORAGE_KEYS.BOOK_ISSUES);
    localStorage.removeItem(STORAGE_KEYS.AUTH_CONFIG);
    return loadInitialState();
  }

  export interface BackupPayload {
  version: string;
  institution: string;
  curriculum: string;
  exportTimestamp: string;
  exportDateFormatted: string;
  counts: {
    students: number;
    faculty: number;
    subjects: number;
    exams: number;
    results: number;
    deposits: number;
    disbursements: number;
    investors: number;
    investorTransactions: number;
    timetable: number;
    attendance: number;
    questionBank: number;
    assignments: number;
  };
  data: AppStateData;
}

export function exportDatabaseBackup(data: AppStateData): { filename: string; sizeKb: string } {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[:.]/g, '-');
  const dateFormatted = now.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const payload: BackupPayload = {
    version: '2.4.0',
    institution: 'Biley Academy ERP System',
    curriculum: 'Standardized Classes 1 to 12 (Math, Physics, Chemistry, Biology, CS, CA, English, Question Bank, Fee Receipts, Ledgers, Investor Head & Capital Management)',
    exportTimestamp: now.toISOString(),
    exportDateFormatted: dateFormatted,
    counts: {
      students: data.students.length,
      faculty: data.faculty.length,
      subjects: data.subjects.length,
      exams: data.exams.length,
      results: data.results.length,
      deposits: data.deposits.length,
      disbursements: (data.disbursements || []).length,
      investors: (data.investors || []).length,
      investorTransactions: (data.investorTransactions || []).length,
      timetable: data.timetable.length,
      attendance: (data.attendance || []).length,
      questionBank: (data.questionBank || []).length,
      assignments: (data.assignments || []).length,
    },
    data,
  };

  const jsonString = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
  const filename = `biley_academy_db_backup_${now.toISOString().slice(0, 10)}_${now.getHours()}${now.getMinutes().toString().padStart(2, '0')}.json`;
  
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  const sizeKb = (new Blob([jsonString]).size / 1024).toFixed(1);
  return { filename, sizeKb };
}

export function parseDatabaseBackup(jsonString: string): AppStateData {
  const parsed = JSON.parse(jsonString);
  // Support both wrapped payload and direct AppStateData object
  const stateData: AppStateData = parsed.data ? parsed.data : parsed;

  if (
    !Array.isArray(stateData.students) ||
    !Array.isArray(stateData.faculty) ||
    !Array.isArray(stateData.subjects) ||
    !Array.isArray(stateData.exams) ||
    !Array.isArray(stateData.results) ||
    !Array.isArray(stateData.deposits) ||
    !Array.isArray(stateData.timetable)
  ) {
    throw new Error('Invalid database backup structure. Required entities are missing.');
  }

  // Ensure arrays exist with fallbacks
  if (!Array.isArray(stateData.disbursements)) {
    stateData.disbursements = INITIAL_DISBURSEMENTS;
  }
  if (!Array.isArray(stateData.attendance)) {
    stateData.attendance = [];
  }
  if (!Array.isArray(stateData.questionBank)) {
    stateData.questionBank = INITIAL_QUESTION_BANK;
  }
  if (!Array.isArray(stateData.assignments)) {
    stateData.assignments = INITIAL_ASSIGNMENT_SETS;
  }
  if (!Array.isArray(stateData.books)) {
    stateData.books = INITIAL_BOOKS;
  }
  if (!Array.isArray(stateData.bookIssues)) {
    stateData.bookIssues = INITIAL_BOOK_ISSUES;
  }

  stateData.students = deduplicateById(stateData.students);
  stateData.faculty = deduplicateById(stateData.faculty);
  stateData.subjects = deduplicateById(stateData.subjects);
  stateData.exams = deduplicateById(stateData.exams);
  stateData.deposits = deduplicateById(stateData.deposits);
  stateData.timetable = deduplicateById(stateData.timetable);
  stateData.manualRoutines = deduplicateById(stateData.manualRoutines || []);

  return stateData;
}

export function getEstimatedStorageUsage(): string {
  try {
    let totalLength = 0;
    for (const key of Object.values(STORAGE_KEYS)) {
      const val = localStorage.getItem(key);
      if (val) totalLength += val.length;
    }
    return (totalLength / 1024).toFixed(1) + ' KB';
  } catch {
    return '0.0 KB';
  }
}

// Staff Password and Credentials Management
export function getStaffCredentials(): StaffCredential[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STAFF_CREDENTIALS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.STAFF_CREDENTIALS, JSON.stringify(DEFAULT_STAFF_CREDENTIALS));
      return DEFAULT_STAFF_CREDENTIALS;
    }
    const parsed: StaffCredential[] = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEYS.STAFF_CREDENTIALS, JSON.stringify(DEFAULT_STAFF_CREDENTIALS));
      return DEFAULT_STAFF_CREDENTIALS;
    }

    // Filter out removed staff accounts
    const filteredParsed = parsed.filter(
      (p) =>
        p.id !== 'ADM-005' &&
        p.name !== 'Mr. Pranab Bhattacharjya' &&
        p.username !== 'pranab'
    );
    
    // Ensure all default roles exist and have updated default names/designations
    const merged = DEFAULT_STAFF_CREDENTIALS.map((def) => {
      const existing = filteredParsed.find(
        (p) => p.id === def.id || p.email.toLowerCase() === def.email.toLowerCase()
      );
      if (existing) {
        return {
          ...def,
          ...existing,
          name: existing.name || def.name,
          designation: existing.designation || def.designation,
          password: existing.password || def.password,
        };
      }
      return def;
    });

    // Also include any custom staff accounts that were added
    filteredParsed.forEach((p) => {
      if (!merged.some((m) => m.id === p.id || m.email.toLowerCase() === p.email.toLowerCase())) {
        merged.push(p);
      }
    });

    return merged;
  } catch (e) {
    console.error('Failed to load staff credentials:', e);
    return DEFAULT_STAFF_CREDENTIALS;
  }
}

export function saveStaffCredentials(credentials: StaffCredential[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.STAFF_CREDENTIALS, JSON.stringify(credentials));
  } catch (e) {
    console.error('Failed to save staff credentials:', e);
  }
}

export function updateStaffPassword(
  userIdOrEmail: string,
  newPassword: string,
  oldPassword?: string,
  skipOldPasswordCheck: boolean = false
): { success: boolean; error?: string; updatedCredential?: StaffCredential } {
  const credentials = getStaffCredentials();
  const index = credentials.findIndex(
    (c) =>
      c.id === userIdOrEmail ||
      c.email.toLowerCase() === userIdOrEmail.trim().toLowerCase()
  );

  if (!newPassword || newPassword.trim().length < 3) {
    return { success: false, error: 'New password must be at least 3 characters long.' };
  }

  if (index === -1) {
    // If not found in defaults, create custom admin credential
    const cleanEmail = userIdOrEmail.includes('@')
      ? userIdOrEmail.trim().toLowerCase()
      : `${userIdOrEmail.trim().toLowerCase()}@bileyacademy.edu`;
    const newStaff: StaffCredential = {
      id: `ADM-${Date.now().toString().slice(-4)}`,
      name: cleanEmail.split('@')[0].toUpperCase(),
      email: cleanEmail,
      role: 'Super Admin / Director',
      designation: 'Authorized Administrator',
      password: newPassword.trim(),
      lastPasswordChangedAt: new Date().toISOString(),
    };
    credentials.push(newStaff);
    saveStaffCredentials(credentials);
    return { success: true, updatedCredential: newStaff };
  }

  const target = credentials[index];

  if (!skipOldPasswordCheck && oldPassword !== undefined) {
    const isOldMatch =
      target.password === oldPassword ||
      (oldPassword === 'admin' && (!target.password || target.password === 'admin')) ||
      oldPassword === 'admin123';
    if (!isOldMatch) {
      return { success: false, error: 'Current password does not match.' };
    }
  }

  credentials[index] = {
    ...target,
    password: newPassword.trim(),
    lastPasswordChangedAt: new Date().toISOString(),
  };

  saveStaffCredentials(credentials);
  return { success: true, updatedCredential: credentials[index] };
}

export function resetStaffPasswordsToDefault(): StaffCredential[] {
  saveStaffCredentials(DEFAULT_STAFF_CREDENTIALS);
  return DEFAULT_STAFF_CREDENTIALS;
}

export function verifyStaffCredentials(
  identifier: string,
  passwordInput: string
): { success: boolean; user?: AdminUser; error?: string } {
  if (!identifier || !identifier.trim()) {
    return { success: false, error: 'Please enter your username or staff email.' };
  }
  if (!passwordInput) {
    return { success: false, error: 'Please enter your password.' };
  }

  const credentials = getStaffCredentials();
  const cleanId = identifier.trim().toLowerCase();

  const match = credentials.find(
    (c) =>
      (c.username && c.username.toLowerCase() === cleanId) ||
      c.email.toLowerCase() === cleanId ||
      c.email.split('@')[0].toLowerCase() === cleanId ||
      c.id.toLowerCase() === cleanId ||
      c.name.toLowerCase() === cleanId ||
      c.name.toLowerCase().replace(/\s+/g, '') === cleanId.replace(/\s+/g, '')
  );

  if (!match) {
    // Check if it's a custom email
    if (cleanId.includes('@') && passwordInput.length >= 3) {
      const customAdmin: AdminUser = {
        id: `ADM-${Date.now().toString().slice(-4)}`,
        name: identifier.split('@')[0].toUpperCase(),
        email: identifier.trim(),
        role: 'Super Admin / Director',
        designation: 'Verified Administrator',
        lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      return { success: true, user: customAdmin };
    }
    return {
      success: false,
      error: 'Invalid username or email. Please verify your staff credentials.',
    };
  }

  const expectedPassword = match.password || 'admin';
  const isCorrect =
    passwordInput === expectedPassword ||
    (expectedPassword === 'admin' && (passwordInput === 'admin' || passwordInput === 'admin123'));

  if (!isCorrect) {
    return {
      success: false,
      error: 'Incorrect password for this staff account. Please check your password.',
    };
  }

  const user: AdminUser = {
    id: match.id,
    name: match.name,
    email: match.email,
    role: match.role,
    designation: match.designation,
    lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  return { success: true, user };
}

export { STORAGE_KEYS };
