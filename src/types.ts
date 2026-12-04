export type ClassLevel = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';

export type CurriculumBoard = 'CBSE' | 'W.B. Board';

export type StreamType = 'General' | 'Science' | 'Commerce' | 'Arts';

export type BatchShift =
  | 'Morning Batch (6:30 AM - 9:00 AM)'
  | 'Evening Batch (4:00 PM - 8:30 PM)'
  | 'Saturday Evening Batch (3:00 PM - 8:30 PM)'
  | 'Sunday Morning Batch (6:30 AM - 11:30 AM)'
  | 'Sunday Evening Batch (3:00 PM - 8:30 PM)'
  | 'Weekend Intensive (Sat-Sun)';

export type Gender = 'Male' | 'Female' | 'Other';

export type FeeStatus = 'Paid' | 'Partial' | 'Overdue' | 'Due Soon';

export type PaymentMode = 'Cash' | 'UPI / GPay / PhonePe' | 'Net Banking' | 'Cheque' | 'Debit/Credit Card';

export type FeeHeadType =
  | 'Tuition Fee'
  | 'Admission Fee'
  | 'Exam Fee'
  | 'Study Material and Lab Fees'
  | 'Annual Development Fees and others'
  | 'Study Material & Lab Fee'
  | 'Annual Development Fee';

export interface FeeHeadBreakdownItem {
  head: string;
  amount: number;
  details?: string;
}

export type AdminRole =
  | 'Super Admin / Director'
  | 'Academic Administrator'
  | 'Accounts & Cashier'
  | 'Faculty Mentor';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatarUrl?: string;
  designation: string;
  lastLogin?: string;
}

export interface StaffCredential {
  id: string;
  username?: string;
  name: string;
  email: string;
  role: AdminRole;
  designation: string;
  password: string;
  description?: string;
  lastPasswordChangedAt?: string;
}

export type DisbursementLedgerCategory =
  | 'Salary'
  | 'Vendors'
  | 'Contractor'
  | 'Assets'
  | 'Grocery'
  | 'Utilities'
  | 'Marketing'
  | 'Miscellaneous';

export type DisbursementPaymentMode =
  | 'Bank NEFT / RTGS'
  | 'Corporate UPI / IMPS'
  | 'Cheque'
  | 'Cash Voucher'
  | 'Debit/Credit Card';

export type DisbursementStatus =
  | 'Disbursed'
  | 'Approved'
  | 'Pending Approval'
  | 'Cancelled';

export interface PaymentDisbursement {
  id: string; // e.g. "DISB-2026-001"
  voucherNo: string; // e.g. "PV-2026-8801"
  disbursementDate: string; // YYYY-MM-DD
  ledger: DisbursementLedgerCategory;
  subCategory: string; // e.g. "Senior Faculty Monthly Remuneration", "Biology Lab Equipment", "Electrical Repairs"
  payeeName: string; // Beneficiary / Payee
  payeeContact?: string;
  payeeAccountOrUpi?: string;
  amount: number; // Disbursed Amount in INR
  paymentMode: DisbursementPaymentMode;
  transactionRef?: string; // UTR Number / Cheque No / Cash Voucher No
  invoiceBillNo?: string; // Vendor invoice / bill ref
  authorizedBy: string; // Signatory (e.g. Director / Accounts Officer)
  purposeDescription: string;
  status: DisbursementStatus;
  notes?: string;
  createdAt: string;
}

export interface ProfitAndLossSummary {
  grossRevenue: number;
  totalDisbursed: number;
  pendingDisbursements: number;
  netOperatingProfit: number;
  profitMarginPercent: number;
  projectedAnnualRevenue: number;
  projectedAnnualProfit: number;
  monthlyDisbursementBudgetCap: number;
  minimumProfitReserveTarget: number;
  ledgerBreakdown: {
    ledger: DisbursementLedgerCategory;
    totalAmount: number;
    transactionCount: number;
    percentageOfTotalExpense: number;
    percentageOfRevenue: number;
  }[];
}

export interface InstitutionalAuthorizationConfig {
  // Director / Super Admin Authorization
  directorName: string;
  directorDesignation: string;
  directorAuthoritySubtext: string;

  // Academic Head & Evaluation Signatories
  academicHeadName: string;
  academicHeadDesignation: string;
  academicAuthoritySubtext: string;
  classMentorDefaultName: string;
  classMentorDefaultDesignation: string;

  // Accounts & Fee Receipt Signatories
  accountsSignatoryName: string;
  accountsSignatoryDesignation: string;
  accountsAuthoritySubtext: string;
  defaultCollectedBy: string;

  // Question Papers & Examination Cell Authorization
  examControllerName: string;
  examControllerDesignation: string;
  preparedByFacultyName: string;
  preparedByDesignation: string;

  // Official Stamp & Academy Seal
  sealInstitutionName: string;
  sealVerificationText: string;

  // Digital Signature Authorization
  digitalSignatureUrl?: string; // Base64 Data URL or image path for official digital signature
  digitalSignatureType?: 'drawn' | 'uploaded' | 'preset' | 'none';
  digitalSignatureTimestamp?: string;
  directorSignatureUrl?: string; // Optional director-specific signature (defaults to digitalSignatureUrl)
  accountsSignatureUrl?: string; // Optional accounts-specific signature (defaults to digitalSignatureUrl)
  showSignatureOnReceipts?: boolean;
  showSignatureOnReportCards?: boolean;
  showSignatureOnVouchers?: boolean;

  // Institutional Operational Restrictions & Counters
  isAdmissionLocked?: boolean;
  admissionLockReason?: string;
  isFeeDepositLocked?: boolean;
  feeDepositLockReason?: string;
  monthlyDisbursementBudgetCap?: number;
  minimumProfitReserveTarget?: number;
}

export type NavigationTab =
  | 'dashboard'
  | 'students'
  | 'subjects'
  | 'faculty'
  | 'attendance'
  | 'exams'
  | 'results'
  | 'fees'
  | 'disbursements'
  | 'investors'
  | 'question-bank'
  | 'library'
  | 'student-portal';

export interface Investor {
  id: string; // e.g. "INV-2026-001"
  investorCode: string; // e.g. "INV-001"
  name: string;
  email: string;
  phone: string;
  panNumber?: string;
  aadhaarNumber?: string;
  bankAccountOrUpi?: string;
  bankName?: string;
  address?: string;
  status: 'Active' | 'Inactive' | 'Settled';
  targetRoiPercent?: number; // e.g. 8.5% p.a.
  investmentPurpose?: string; // e.g. "Working Capital & Academy Expansion"
  notes?: string;
  joinedDate: string; // YYYY-MM-DD
  createdAt: string;
}

export type InvestorTransactionType = 'Investment' | 'Withdrawal';

export type InvestorTransactionHead =
  | 'Working Capital Infusion'
  | 'Infrastructure & Smart Classroom Fund'
  | 'Emergency Liquidity Cushion'
  | 'General Academy Investment'
  | 'Principal Capital Withdrawal'
  | 'ROI / Profit Share Withdrawal'
  | 'Full Account Liquidation / Settlement';

export interface InvestorTransaction {
  id: string; // e.g. "INV-TXN-2026-001"
  voucherNo: string; // e.g. "INV-VCH-8801"
  investorId: string;
  investorName: string;
  transactionType: InvestorTransactionType;
  head: InvestorTransactionHead;
  amount: number;
  date: string; // YYYY-MM-DD
  paymentMode: PaymentMode | DisbursementPaymentMode;
  transactionRef?: string; // UTR Number / Cheque No / Transfer Ref
  authorizedBy: string; // Signatory (Director / Chief Accounts Officer)
  status: 'Realized' | 'Pending' | 'Cancelled';
  purposeDescription?: string;
  notes?: string;
  createdAt: string;
}

export interface InvestorAccountSummary {
  investor: Investor;
  totalInvested: number;
  totalWithdrawn: number;
  netActiveInvestment: number;
  lastTransactionDate?: string;
  transactionsCount: number;
  status: 'Active' | 'Inactive' | 'Settled';
}

export interface Student {
  id: string; // e.g. "BA-2026-0501"
  rollNo: string;
  name: string;
  avatarUrl?: string;
  classLevel: ClassLevel;
  curriculum: CurriculumBoard; // 'CBSE' | 'W.B. Board'
  stream: StreamType; // General for 5-10; Science/Commerce/Arts for 11-12
  batch: BatchShift;
  gender: Gender;
  dob: string;
  admissionDate: string;
  guardianName: string;
  guardianRelation: 'Father' | 'Mother' | 'Guardian';
  contactNumber: string;
  alternateNumber?: string;
  email: string;
  address: string;
  previousSchool?: string;
  previousScorePercentage?: number;
  scholarshipPercent: number; // e.g., 0%, 15%, 25%
  status: 'Active' | 'Inactive' | 'Passed Out';
  bloodGroup?: string;
  emergencyContact?: string;
  notes?: string;
  academicSession?: '2026' | '2027' | string; // Academic session: W.B. Board Classes 1–10 operate Jan-Dec ("2026", "2027"); CBSE (Classes 1–12) & W.B. Board Classes 11–12 (WBCHSE) operate Apr-Mar ("2026" = Apr 2026-Mar 2027, "2027" = Apr 2027-Mar 2028)
  enrolledSubjectIds?: string[]; // Coaching subjects enrolled (Single subject e.g. Math, or multiple subjects)
  subjectEnrollments?: StudentSubjectEnrollment[]; // Individual subject enrollment months and details
  enrollmentType?: 'Single Subject' | 'Multiple Subjects' | 'All Subjects Combo';
  enrollmentMonth?: string; // Earliest subject enrollment month fallback (e.g. "April 2026", "January 2027", "April 2027")
  subjectEnrollmentDate?: string;
}

export interface StudentSubjectEnrollment {
  subjectId: string;
  enrollmentMonth: string; // e.g. "January 2026", "April 2026", "July 2026"
  enrollmentDate?: string; // e.g. "2026-04-10"
  status?: 'Active' | 'Dropped' | 'Completed';
}

export interface Subject {
  id: string; // e.g. "SUB-10-MATH"
  code: string;
  name: string;
  classLevel: ClassLevel;
  curriculum: CurriculumBoard; // 'CBSE' | 'W.B. Board'
  stream: StreamType;
  weeklyHours: number;
  facultyId?: string; // Assigned faculty ID
  teachingMode?: 'Online' | 'Offline' | 'Hybrid';
  description?: string;
  totalChapters?: number;
  completedChapters?: number;
  textbook?: string;
}

export interface Faculty {
  id: string; // e.g. "FAC-01"
  name: string;
  avatarUrl?: string;
  designation: 'Senior Faculty' | 'Subject Lead' | 'Assistant Faculty' | 'Guest Lecturer' | 'Computer Instructor' | 'Computer Senior Faculty';
  qualification: string; // e.g. "M.Sc. Physics (IIT Kharagpur)", "M.Com, B.Ed"
  email: string;
  phone: string;
  joiningDate: string;
  experienceYears: number;
  assignedSubjectIds: string[]; // Subject IDs taught
  curriculumFocus?: 'CBSE' | 'W.B. Board' | 'Both';
  teachingMode?: 'Online' | 'Offline' | 'Hybrid' | 'Both';
  maxWeeklyHours: number;
  bio?: string;
}

export type ExamType = 'Unit Test 1' | 'Mid-Term Exam' | 'Unit Test 2' | 'Pre-Board Exam' | 'Annual Final Exam' | 'Weekly Assessment';

export interface Exam {
  id: string; // e.g. "EX-2026-01"
  title: string;
  examType: ExamType;
  classLevel: ClassLevel;
  curriculum: CurriculumBoard; // 'CBSE' | 'W.B. Board'
  stream: StreamType;
  startDate: string;
  endDate: string;
  academicYear: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Results Published';
  subjectsSchedule: {
    subjectId: string;
    subjectName: string;
    date: string;
    time: string;
    maxMarks: number;
    passMarks: number;
    roomNo: string;
  }[];
}

export interface StudentSubjectScore {
  subjectId: string;
  subjectName: string;
  marksObtained: number;
  maxMarks: number;
  passMarks: number;
  remarks?: string;
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  classLevel: ClassLevel;
  curriculum?: CurriculumBoard;
  scores: StudentSubjectScore[];
  totalMarksObtained: number;
  totalMaxMarks: number;
  percentage: number;
  grade: string; // A1, A2, B1, B2, C1, C2, D, E
  rankInClass?: number;
  status: 'Passed' | 'Failed' | 'Compartment';
  attendancePercentage: number;
  overallRemarks: string;
  publishedDate: string;
}

export interface FeeStructure {
  classLevel: ClassLevel;
  curriculum?: CurriculumBoard; // 'CBSE' | 'W.B. Board'
  stream: StreamType;
  admissionFee: number;
  monthlyTuitionFee: number; // Full package rate for all subjects
  perSubjectMonthlyFee: number; // Rate per individual enrolled coaching subject
  examFeePerTerm: number;
  materialsFee: number;
  annualDevelopmentFee?: number;
}

export interface FeeDeposit {
  id: string; // Receipt number e.g. "REC-2026-8801"
  receiptNo: string;
  studentId: string;
  depositDate: string;
  amountPaid: number;
  feeHead: FeeHeadType;
  selectedFeeHeads?: string[];
  headBreakdown?: FeeHeadBreakdownItem[];
  monthsCovered?: string[]; // e.g. ["April 2026", "May 2026"]
  paymentMode: PaymentMode;
  transactionRef?: string;
  collectedBy: string;
  remarks?: string;
  discountApplied?: number;
}

export interface StudentFeeSummary {
  studentId: string;
  totalAnnualFee: number;
  totalTuitionFee?: number;
  totalNonTuitionFee?: number;
  totalDiscount: number;
  netPayable: number;
  totalPaid: number;
  dueAmount: number;
  feeStatus: FeeStatus;
  lastPaymentDate?: string;
  monthlyTuitionFee: number;
  enrolledSubjectCount: number;
  coachingMode: 'Single Subject' | 'Multiple Subjects' | 'All Subjects Combo';
  enrollmentMonth?: string;
  applicableMonthsCount?: number;
  sessionEndMonth?: string;
  applicableMonths?: string[];
  subjectEnrollments?: StudentSubjectEnrollment[];
  monthWiseTuitionBreakdown?: {
    month: string;
    activeCount: number;
    activeSubjectNames: string[];
    monthlyTuition: number;
    isPreEnrollment: boolean;
  }[];
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  timeSlot: string; // e.g. "06:30 AM - 07:30 AM"
  classLevel: ClassLevel;
  curriculum?: CurriculumBoard; // 'CBSE' | 'W.B. Board'
  stream: StreamType;
  batch: BatchShift;
  subjectId: string;
  facultyId: string;
  room: string;
  teachingMode?: 'Online' | 'Offline' | 'Hybrid';
  customSubjectName?: string;
  customFacultyName?: string;
  isManual?: boolean;
  manualRoutineId?: string;
  academicSession?: string;
}

export interface ManualRoutineSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  timeSlot: string;
  subjectId?: string;
  subjectName: string;
  facultyId?: string;
  facultyName: string;
  room: string;
  batch: BatchShift | string;
  curriculum?: CurriculumBoard;
  teachingMode?: 'Online' | 'Offline' | 'Hybrid';
}

export interface ManualRoutine {
  id: string;
  title: string;
  routineType: 'class' | 'faculty' | 'custom';
  classLevel?: ClassLevel;
  stream?: StreamType;
  curriculum?: 'CBSE' | 'W.B. Board' | 'Combined';
  facultyId?: string;
  academicSession?: string;
  effectiveFrom?: string;
  notes?: string;
  slots: ManualRoutineSlot[];
  createdAt: string;
  updatedAt: string;
  syncedToTimetable?: boolean;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused';

export interface AttendanceRecord {
  id: string; // e.g. "ATT-2026-08-19-SUB-10-MATH-BA-2026-1001"
  studentId: string;
  subjectId: string;
  classLevel: ClassLevel;
  curriculum?: CurriculumBoard; // 'CBSE' | 'W.B. Board'
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  facultyId?: string;
  topicCovered?: string;
  remarks?: string;
  recordedAt?: string;
}

export interface SubjectAttendanceStat {
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  facultyName?: string;
  totalClasses: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  excusedCount: number;
  percentage: number;
}

export interface StudentAttendanceSummary {
  studentId: string;
  totalClasses: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  excusedCount: number;
  attendancePercentage: number;
  status: 'Excellent' | 'Good' | 'Average' | 'Critical Shortage';
  subjectWise: SubjectAttendanceStat[];
  recentLogs: AttendanceRecord[];
}

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export type QuestionType =
  | 'Multiple Choice (MCQ)'
  | 'Short Answer'
  | 'Long Answer'
  | 'Numerical / Problem'
  | 'Fill in the Blanks'
  | 'True / False';

export type QuestionLanguageMode = 'en' | 'bn' | 'bilingual' | 'original';

export interface QuestionBankItem {
  id: string; // e.g. "QB-10-MATH-001"
  code: string;
  classLevel: ClassLevel;
  stream: StreamType;
  subjectId: string;
  subjectName: string;
  chapterName: string;
  topicTags: string[]; // e.g. ["Trigonometry", "Identities", "Calculus"]
  difficulty: DifficultyLevel; // 'Easy' | 'Medium' | 'Hard'
  questionType: QuestionType;
  questionText: string;
  options?: string[]; // For MCQ (e.g. ["A) Option 1", "B) Option 2", "C) Option 3", "D) Option 4"])
  correctAnswer?: string; // e.g. "Option C: 120 N" or "x = 4, y = -2"
  answerExplanation?: string; // Model answer / detailed step-by-step solution
  // Bilingual / Language Conversion Fields
  questionTextBn?: string;
  optionsBn?: string[];
  correctAnswerBn?: string;
  answerExplanationBn?: string;
  questionTextEn?: string;
  optionsEn?: string[];
  correctAnswerEn?: string;
  answerExplanationEn?: string;
  marks: number;
  authorFacultyId?: string;
  authorFacultyName?: string;
  sourceOrYear?: string; // e.g. "CBSE Board 2024", "NCERT Exemplar", "Advanced Mock"
  createdAt: string;
  updatedAt?: string;
}

export type AssignmentType =
  | 'Assignment'
  | 'Practice Question Set'
  | 'Daily Practice Paper (DPP)'
  | 'Sample Paper'
  | 'Homework';

export interface CustomAssignmentQuestion {
  id: string;
  questionText: string;
  questionType: QuestionType;
  difficulty: DifficultyLevel;
  marks: number;
  topicTags?: string[];
  options?: string[];
  correctAnswer?: string;
  answerExplanation?: string;
  // Bilingual / Language Conversion Fields
  questionTextBn?: string;
  optionsBn?: string[];
  correctAnswerBn?: string;
  answerExplanationBn?: string;
  questionTextEn?: string;
  optionsEn?: string[];
  correctAnswerEn?: string;
  answerExplanationEn?: string;
}

export interface AssignmentSet {
  id: string; // e.g. "ASG-2026-101"
  title: string;
  type: AssignmentType;
  classLevel: ClassLevel;
  stream: StreamType;
  subjectId: string;
  subjectName: string;
  chapter: string;
  totalMarks: number;
  timeAllowedMinutes?: number;
  dueDate?: string;
  instructions?: string;
  difficulty: DifficultyLevel | 'Mixed';
  topicTags: string[];
  questionIds: string[]; // Linked QuestionBankItem IDs
  customQuestions?: CustomAssignmentQuestion[];
  attachmentFileName?: string;
  attachmentFileType?: string;
  attachmentData?: string; // Base64 data or text payload
  attachmentSize?: string;
  uploadedAt?: string;
  createdBy: string;
  createdAt: string;
  status: 'Published' | 'Draft' | 'Archived';
  submissionCount?: number;
}

// ==========================================
// INSTITUTIONAL LIBRARY & DIGITAL REPOSITORY
// ==========================================

export type BookCategory =
  | 'NCERT & Core Textbooks'
  | 'Reference & Practice Guides'
  | 'Board & Competitive PYQs'
  | 'Foundation JEE & NEET'
  | 'Literature & Language'
  | 'Science Experiments & Lab Manuals';

export interface Book {
  id: string; // e.g. "BK-10-MATH-01"
  isbn: string; // e.g. "978-93-5292-123-4"
  title: string;
  author: string;
  publisher: string;
  editionYear: string;
  category: BookCategory;
  classLevel: ClassLevel | 'All';
  stream?: StreamType;
  subjectName: string;
  shelfLocation: string; // e.g. "Rack B-2, Shelf 3"
  totalCopies: number;
  availableCopies: number;
  description: string;
  coverColor: 'indigo' | 'emerald' | 'amber' | 'rose' | 'blue' | 'purple' | 'cyan';
  digitalAvailable: boolean;
  digitalPdfUrl?: string; // Digital chapter / synopsis
  digitalPagesCount?: number;
  tags: string[];
  addedDate: string;
}

export type BorrowerType = 'Student' | 'Faculty' | 'Staff';
export type BookIssueStatus = 'Active' | 'Returned' | 'Overdue' | 'Lost';

export interface BookIssueRecord {
  id: string; // e.g. "ISSUE-2026-001"
  issueNo: string; // e.g. "LIB-2026-8801"
  bookId: string;
  bookTitle: string;
  bookIsbn: string;
  borrowerType: BorrowerType;
  borrowerId: string; // studentId or facultyId or staffId
  borrowerName: string;
  borrowerContact: string;
  borrowerDetails: string; // e.g. "Class 10 • Roll 04" or "Senior Faculty • Physics"
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  returnDate?: string; // YYYY-MM-DD
  status: BookIssueStatus;
  issuedByStaffName: string;
  remarks?: string;
  fineAmount?: number;
}

export type LibraryUserRole = 'Student' | 'Faculty' | 'Staff';

export interface LibrarySessionUser {
  role: LibraryUserRole;
  id: string; // studentId or facultyId or adminUser id
  name: string;
  subTitle: string; // e.g. "Class 10 (Roll 04)" or "Subject Lead - Physics" or "Super Admin / Director"
  contactNumber: string;
  avatarUrl?: string;
  authenticatedAt: string;
}

