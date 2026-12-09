/**
 * EventSphere Initial Event Dataset
 * 10 community & campus events with realistic metadata:
 * - 4 Verified events (with active QR check-ins)
 * - 2 Pending verification events (for Admin review workflow)
 * - 2 Reported / Suspicious events (for Admin investigation workflow)
 * - 2 Completed events (for history & organizer track record)
 *
 * Event dates are computed relative to TODAY, so upcoming events never go
 * stale (the trust engine penalises past dates). Factory Demo Reset reseeds
 * from this file, so the dates refresh every time you reset.
 */

// Returns a YYYY-MM-DD string `n` days from today (negative = past), local time.
const dayOffset = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
};

export const INITIAL_EVENTS = [
  {
    id: 'ev-1',
    title: 'TechSphere 2026: Community Innovation Expo',
    description: 'The flagship annual expo where students showcase projects that solve real neighbourhood problems: waste tracking, road safety, elder care and water conservation. Includes live demos, mentor feedback from local industry volunteers, a startup corner and recognition awards for the most impactful community ideas.',
    category: 'Technology',
    date: dayOffset(10),
    startTime: '09:00',
    endTime: '17:00',
    venue: 'APJ Abdul Kalam Innovation Hub, Level 3',
    location: 'North Campus, Apex Institute of Technology',
    city: 'Bengaluru',
    registrationType: 'paid',
    registrationFee: 499,
    coordinates: [12.9716, 77.5946],
    organizerId: 'user-organizer-1',
    organizerName: 'IEEE Computer Society Student Chapter',
    organizerContact: 'kavya.sharma@eventsphere.edu',
    contactEmail: 'kavya.sharma@eventsphere.edu',
    contactPhone: '+91 98765 43210',
    posterUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80',
    status: 'Verified', // Verified by admin
    adminVerifiedBy: 'Dr. Evelyn Vance',
    adminVerifiedAt: '2026-11-05T14:00:00Z',
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'Dean_StudentAffairs_Auditorium_Approval_2026.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      documentType: 'Official College Dean Sanction Letter #DSA/2026/089',
      bookingProof: 'Innovation Hub Hall #301 reserved for the event day',
      contactInfo: 'IEEE Office Room 104, Student Activity Center'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-11-06T10:15:00Z', note: 'Verified with IEEE faculty advisor Dr. Raman.' },
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-11-06T11:20:00Z', note: 'Seen banners across central library.' },
      { userId: 'user-admin-1', userName: 'Dr. Evelyn Vance', timestamp: '2026-11-05T09:00:00Z', note: 'Official college department event.' },
      { userId: 'user-3', userName: 'Rohan Gupta', timestamp: '2026-11-07T08:30:00Z', note: 'Registration desk already active in quadrangle.' },
      { userId: 'user-4', userName: 'Sneha Rao', timestamp: '2026-11-07T12:00:00Z', note: 'Project demo stalls allocated.' },
      { userId: 'user-5', userName: 'Vikram Joshi', timestamp: '2026-11-08T15:45:00Z', note: 'Confirmed with HOD Computer Science.' },
      { userId: 'user-6', userName: 'Ananya Deshmukh', timestamp: '2026-11-08T16:10:00Z', note: 'Official IEEE chapter announcement.' },
      { userId: 'user-7', userName: 'Aditya Kulkarni', timestamp: '2026-11-09T09:30:00Z', note: 'Attending!' }
    ],
    reports: [],
    checkIns: [],
    qrCodeString: 'ES-CHECKIN-ev-1-TECHSPHERE-2026-SECRET',
    maxCapacity: 500,
    registrationRequired: true,
    featured: true,
    createdAt: '2026-11-04T10:00:00Z'
  },
  {
    id: 'ev-2',
    title: 'Dhruva 2026: Annual Inter-College Cultural Carnival',
    description: 'Experience an evening of electrifying energy with battle of the bands, classical fusion dance performances, street play competitions, art exhibits, and food trucks from across the city. Open to students and local residents. Special guest performance on the final night!',
    category: 'Cultural Events',
    date: dayOffset(14),
    startTime: '16:00',
    endTime: '22:30',
    venue: 'Open Air Amphitheatre & Central Lawns',
    location: 'Main Campus, Apex Institute of Technology',
    city: 'Bengaluru',
    coordinates: [12.9750, 77.5990],
    organizerId: 'user-organizer-1',
    organizerName: 'Student Cultural Committee',
    organizerContact: 'cultural.carnival@eventsphere.edu',
    contactEmail: 'cultural.carnival@eventsphere.edu',
    contactPhone: '+91 98765 77889',
    posterUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    status: 'Verified',
    adminVerifiedBy: 'Dr. Evelyn Vance',
    adminVerifiedAt: '2026-11-03T11:00:00Z',
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'Police_Clearance_And_Amphitheatre_Permit_Dhruva.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80',
      documentType: 'Inter-College Festival Sanction & Sound Permit',
      bookingProof: 'Amphitheatre + Open Lawns reserved for the festival',
      contactInfo: 'Cultural Room #202, Student Council'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-11-04T12:00:00Z', note: 'Dance auditions are currently underway.' },
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-11-04T15:30:00Z', note: 'I am part of the stage management team!' },
      { userId: 'user-3', userName: 'Rohan Gupta', timestamp: '2026-11-05T09:10:00Z', note: 'Flyers posted across college canteen.' },
      { userId: 'user-4', userName: 'Sneha Rao', timestamp: '2026-11-05T14:40:00Z', note: 'College circular published on portal.' },
      { userId: 'user-5', userName: 'Vikram Joshi', timestamp: '2026-11-06T18:00:00Z', note: 'Band slots announced.' },
      { userId: 'user-6', userName: 'Ananya Deshmukh', timestamp: '2026-11-07T11:25:00Z', note: 'Confirmed with Dean.' }
    ],
    reports: [],
    checkIns: [],
    qrCodeString: 'ES-CHECKIN-ev-2-DHRUVA-2026-SECRET',
    maxCapacity: 2000,
    registrationRequired: false,
    featured: true,
    createdAt: '2026-11-01T09:00:00Z'
  },
  {
    id: 'ev-3',
    title: 'Inter-Collegiate 7-a-Side Football Championship',
    description: '16 collegiate squads clash in a high-energy knockout tournament. Certified referees, live score commentary, medical staff on stand-by, and a trophy ceremony with local state-level athletes. Spectators from the neighbourhood are welcome.',
    category: 'Sports',
    date: dayOffset(8),
    startTime: '08:00',
    endTime: '18:00',
    venue: 'Apex Main Sports Arena & Floodlit Turf',
    location: 'West Campus Athletic Complex',
    city: 'Bengaluru',
    coordinates: [12.9680, 77.5890],
    organizerId: 'user-organizer-2',
    organizerName: 'Campus Athletics Council',
    organizerContact: 'sports.club@eventsphere.edu',
    contactEmail: 'sports.club@eventsphere.edu',
    contactPhone: '+91 98765 11223',
    posterUrl:' https://images.unsplash.com/photo-1762013315117-1c8005ad2b41?w=800&auto=format&fit=crop&q=80',
    status: 'Verified',
    adminVerifiedBy: 'Dr. Evelyn Vance',
    adminVerifiedAt: '2026-11-06T16:20:00Z',
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'Athletics_Board_Grounds_Booking_Championship.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
      documentType: 'Inter-Collegiate Sports Board Allotment Order',
      bookingProof: 'Main Turf & Pavilion Grounds reserved for the tournament',
      contactInfo: 'Sports Complex Director Office, Ground Floor'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-11-07T10:00:00Z', note: 'Our college team is practicing on the turf now.' },
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-11-07T14:15:00Z', note: 'Jerseys arriving this Wednesday.' },
      { userId: 'user-3', userName: 'Rohan Gupta', timestamp: '2026-11-08T09:00:00Z', note: 'Verified schedule with Coach Thomas.' },
      { userId: 'user-4', userName: 'Sneha Rao', timestamp: '2026-11-08T16:30:00Z', note: 'Brackets announced on sports board.' }
    ],
    reports: [],
    checkIns: [],
    qrCodeString: 'ES-CHECKIN-ev-3-FOOTBALL-2026-SECRET',
    maxCapacity: 800,
    registrationRequired: true,
    featured: false,
    createdAt: '2026-11-05T12:00:00Z'
  },
  {
    id: 'ev-4',
    title: 'Digital Skills Workshop for Local Small Businesses',
    description: 'A hands-on session where student volunteers teach neighbourhood shop owners and self-help groups how to use UPI safely, create a free online listing, and spot online payment scams. Laptops and printed guides provided. Open to the public, free of charge.',
    category: 'Workshops',
    date: dayOffset(5),
    startTime: '10:00',
    endTime: '16:00',
    venue: 'Seminar Hall 204, Department of Computing',
    location: 'North Campus, Apex Institute of Technology',
    city: 'Bengaluru',
    coordinates: [12.9730, 77.5920],
    organizerId: 'user-organizer-1',
    organizerName: 'IEEE Computer Society Student Chapter',
    organizerContact: 'kavya.sharma@eventsphere.edu',
    contactEmail: 'kavya.sharma@eventsphere.edu',
    contactPhone: '+91 98765 43210',
    posterUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
    status: 'Verified',
    adminVerifiedBy: 'Dr. Evelyn Vance',
    adminVerifiedAt: '2026-11-07T09:40:00Z',
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'HOD_CSE_Hall_Sanction_Digital_Skills_Workshop.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
      documentType: 'CSE Faculty Board Approval Letter #CSE/OUT/04',
      bookingProof: 'Seminar Hall 204 & Computing Lab B reserved',
      contactInfo: 'Lab Coordinator Prof. Rao (Ext: 4421)'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-11-08T10:00:00Z', note: 'Registered as a student volunteer trainer.' },
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-11-08T11:45:00Z', note: 'Prof. Rao mentioned it in morning lecture.' },
      { userId: 'user-3', userName: 'Rohan Gupta', timestamp: '2026-11-09T14:10:00Z', note: 'Training handouts are ready.' }
    ],
    reports: [],
    checkIns: [],
    qrCodeString: 'ES-CHECKIN-ev-4-DIGITALSKILLS-2026-SECRET',
    maxCapacity: 120,
    registrationRequired: true,
    featured: false,
    createdAt: '2026-11-06T15:00:00Z'
  },
  {
    id: 'ev-5',
    title: 'Green Bengaluru: Urban Lake Restoration & Tree Plantation Drive',
    description: 'Join over 200 student volunteers and environmentalists for a community clean-up, sapling plantation, and seed-ball casting at Hebbal Lake. Gloves, saplings, and refreshments will be provided to all registered participants.',
    category: 'Volunteering',
    date: dayOffset(9),
    startTime: '07:00',
    endTime: '11:30',
    venue: 'Hebbal Lake Promenade, East Gate Entrance',
    location: 'Hebbal, Outer Ring Road',
    city: 'Bengaluru',
    coordinates: [13.0450, 77.5900],
    organizerId: 'user-student-2',
    organizerName: 'Priya Nair (Campus EcoClub Co-Lead)',
    organizerContact: 'priya.nair@eventsphere.edu',
    contactEmail: 'priya.nair@eventsphere.edu',
    contactPhone: '+91 98765 33445',
    posterUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80',
    status: 'Pending Verification', // Awaiting Admin Review
    adminVerifiedBy: null,
    adminVerifiedAt: null,
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'BBMP_Lake_Authority_Volunteer_Permission_Letter.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      documentType: 'Civic Lake Authority Consent Letter #BBMP/ENV/721',
      bookingProof: 'Permission granted for volunteer gathering 07:00 - 12:00',
      contactInfo: 'EcoClub Desk, Students Activity Center'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-11-09T10:00:00Z', note: 'Joined WhatsApp coordination group with 60 students.' },
      { userId: 'user-3', userName: 'Rohan Gupta', timestamp: '2026-11-09T14:30:00Z', note: 'Faculty advisor Dr. Meera approved volunteer hours.' }
    ],
    reports: [],
    checkIns: [],
    qrCodeString: 'ES-CHECKIN-ev-5-ECODRIVE-2026',
    maxCapacity: 250,
    registrationRequired: true,
    featured: false,
    createdAt: '2026-11-08T18:00:00Z'
  },
  {
    id: 'ev-6',
    title: 'Acoustic Sunset: Indie Music & Poetry Unplugged',
    description: 'An intimate evening of original indie songwriting, poetry recitation, and acoustic storytelling under the campus banyan tree. Open mic slots available for student singer-songwriters, poets and local community artists.',
    category: 'Music',
    date: dayOffset(12),
    startTime: '17:30',
    endTime: '20:30',
    venue: 'Heritage Banyan Tree Quadrangle, Arts Block',
    location: 'South Campus, Apex Institute of Technology',
    city: 'Bengaluru',
    coordinates: [12.9690, 77.5950],
    organizerId: 'user-organizer-1',
    organizerName: 'Campus Literary & Music Club',
    organizerContact: 'kavya.sharma@eventsphere.edu',
    contactEmail: 'kavya.sharma@eventsphere.edu',
    contactPhone: '+91 98765 43210',
    posterUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
    status: 'Pending Verification',
    adminVerifiedBy: null,
    adminVerifiedAt: null,
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'Estate_Officer_Acoustic_Decibel_Permission.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80',
      documentType: 'Arts Block Courtyard Booking Slip',
      bookingProof: 'Low decibel acoustic performance approved till 20:30',
      contactInfo: 'Music Room #12, Fine Arts Building'
    },
    confirmations: [
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-11-09T16:00:00Z', note: 'I heard the guitar rehearsals yesterday.' }
    ],
    reports: [],
    checkIns: [],
    qrCodeString: 'ES-CHECKIN-ev-6-MUSICUNPLUGGED-2026',
    maxCapacity: 150,
    registrationRequired: false,
    featured: false,
    createdAt: '2026-11-09T11:00:00Z'
  },
  {
    id: 'ev-7',
    title: 'Exclusive VIP Bitcoin & Forex Overnight Rich Masterclass',
    description: 'Guaranteed 500% returns in 3 days! Learn the secret crypto algorithmic bots used by Wall Street elites. Free iPhone giveaways for the first 50 attendees. Mandatory ₹2000 registration deposit at the door.',
    category: 'Community Meetups',
    date: dayOffset(4),
    startTime: '20:00',
    endTime: '23:00',
    venue: 'Basement Parking Lot C (Behind Canteen)',
    location: 'Off-Campus Industrial Zone / Unmarked Basement',
    city: 'Bengaluru',
    coordinates: [12.9550, 77.5800],
    organizerId: 'suspicious-user-99',
    organizerName: 'CryptoAlpha Syndicate (Anonymous Organizer)',
    organizerContact: 'crypto.king777@gmail.com',
    contactEmail: 'crypto.king777@gmail.com',
    contactPhone: '+91 99999 00000',
    posterUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800&auto=format&fit=crop&q=80',
    status: 'Reported', // Flagged by community, under Admin investigation
    adminVerifiedBy: null,
    adminVerifiedAt: null,
    evidence: {
      hasPoster: true,
      hasDocuments: false,
      documentName: null,
      documentUrl: null,
      documentType: null,
      bookingProof: null,
      contactInfo: 'Telegram: @crypto_rich_admin'
    },
    confirmations: [],
    reports: [
      {
        id: 'rep-1',
        userId: 'user-student-1',
        userName: 'Aarav Patel',
        timestamp: '2026-11-09T12:00:00Z',
        category: 'Suspected Scam / Pyramid Scheme',
        reason: 'Promising 500% financial returns with mandatory upfront cash deposits. Not affiliated with any campus club or faculty.'
      },
      {
        id: 'rep-2',
        userId: 'user-student-2',
        userName: 'Priya Nair',
        timestamp: '2026-11-09T14:15:00Z',
        category: 'Unsafe Venue',
        reason: 'Venue is listed as an unlit basement parking lot late at night. Clear safety risk.'
      },
      {
        id: 'rep-3',
        userId: 'user-3',
        userName: 'Rohan Gupta',
        timestamp: '2026-11-09T17:30:00Z',
        category: 'Fake Event Listing',
        reason: 'Organizer refuses to share college ID or official registration documentation.'
      }
    ],
    checkIns: [],
    qrCodeString: null,
    maxCapacity: 50,
    registrationRequired: true,
    featured: false,
    createdAt: '2026-11-08T09:00:00Z'
  },
  {
    id: 'ev-8',
    title: 'Secret Moonlight Rooftop EDM Rave',
    description: 'Unlicensed high-energy rooftop party with laser show and secret DJ lineup. Address will only be revealed via private Instagram DM 2 hours before the party starts.',
    category: 'Cultural Events',
    date: dayOffset(6),
    startTime: '22:00',
    endTime: '03:00',
    venue: 'Secret Rooftop, Koramangala 5th Block',
    location: 'Koramangala Commercial Sector',
    city: 'Bengaluru',
    coordinates: [12.9352, 77.6245],
    organizerId: 'suspicious-user-88',
    organizerName: 'NightPulse Underground',
    organizerContact: 'nightpulse@protonmail.com',
    contactEmail: 'nightpulse@protonmail.com',
    contactPhone: '+91 91234 56789',
    posterUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
    status: 'Reported',
    adminVerifiedBy: null,
    adminVerifiedAt: null,
    evidence: {
      hasPoster: true,
      hasDocuments: false,
      documentName: null,
      documentUrl: null,
      documentType: null,
      bookingProof: null,
      contactInfo: 'Instagram DM only'
    },
    confirmations: [],
    reports: [
      {
        id: 'rep-4',
        userId: 'user-student-1',
        userName: 'Aarav Patel',
        timestamp: '2026-11-09T18:00:00Z',
        category: 'Misleading / Unverified Location',
        reason: 'Venue is undisclosed and rooftop has no police or fire safety permits.'
      },
      {
        id: 'rep-5',
        userId: 'user-organizer-2',
        userName: 'Marcus Chen',
        timestamp: '2026-11-10T08:15:00Z',
        category: 'Safety Violation',
        reason: 'Targeting freshers with misleading promotions and no college authorization.'
      }
    ],
    checkIns: [],
    qrCodeString: null,
    maxCapacity: 100,
    registrationRequired: true,
    featured: false,
    createdAt: '2026-11-07T21:00:00Z'
  },
  {
    id: 'ev-9',
    title: 'Neighbourhood Tech Help Desk: Senior Citizens Edition',
    description: 'Student volunteers helped senior residents set up smartphones, video calling, digital payments and government service apps in one-on-one sessions. Held in the college computing center with refreshments for all attendees.',
    category: 'Technology',
    date: dayOffset(-22),
    startTime: '14:00',
    endTime: '17:30',
    venue: 'Computing Center 1, Turing Hall',
    location: 'North Campus, Apex Institute of Technology',
    city: 'Bengaluru',
    coordinates: [12.9720, 77.5930],
    organizerId: 'user-organizer-1',
    organizerName: 'IEEE Computer Society Student Chapter',
    organizerContact: 'kavya.sharma@eventsphere.edu',
    contactEmail: 'kavya.sharma@eventsphere.edu',
    contactPhone: '+91 98765 43210',
    posterUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    status: 'Completed', // Historical completed event
    adminVerifiedBy: 'Dr. Evelyn Vance',
    adminVerifiedAt: '2026-10-15T10:00:00Z',
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'CSE_Dept_Computing_Center_Permission.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      documentType: 'Official Department Lab Requisition',
      bookingProof: 'Turing Hall reserved for 120 attendees',
      contactInfo: 'IEEE Chapter Lead'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-10-18T11:00:00Z', note: 'Volunteered and helped 6 residents set up UPI!' },
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-10-18T12:00:00Z', note: 'Great event, snacks provided.' },
      { userId: 'user-3', userName: 'Rohan Gupta', timestamp: '2026-10-19T09:00:00Z', note: 'Well organized.' }
    ],
    reports: [],
    checkIns: [
      { userId: 'user-student-1', userName: 'Aarav Patel', scannedAt: '2026-10-25T13:45:00Z' },
      { userId: 'user-student-2', userName: 'Priya Nair', scannedAt: '2026-10-25T13:50:00Z' },
      { userId: 'user-3', userName: 'Rohan Gupta', scannedAt: '2026-10-25T13:55:00Z' }
    ],
    qrCodeString: 'ES-CHECKIN-ev-9-TECHHELPDESK-COMPLETED',
    maxCapacity: 120,
    registrationRequired: true,
    featured: false,
    createdAt: '2026-10-10T10:00:00Z'
  },
  {
    id: 'ev-10',
    title: 'Campus Blood Donation & Health Screening Camp',
    description: 'In partnership with the Red Cross Blood Bank and Apex Medical Sciences. Free blood pressure checks, hemoglobin testing, and certified donor certificates with nutrition packs for all donors.',
    category: 'College Events',
    date: dayOffset(-35),
    startTime: '09:00',
    endTime: '15:00',
    venue: 'Student Activity Center Auditorium & Medical Wing',
    location: 'Central Campus, Apex Institute of Technology',
    city: 'Bengaluru',
    coordinates: [12.9710, 77.5960],
    organizerId: 'user-organizer-2',
    organizerName: 'Youth Red Cross Campus Wing',
    organizerContact: 'sports.club@eventsphere.edu',
    contactEmail: 'sports.club@eventsphere.edu',
    contactPhone: '+91 98765 11223',
    posterUrl: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&auto=format&fit=crop&q=80',
    status: 'Completed',
    adminVerifiedBy: 'Dr. Evelyn Vance',
    adminVerifiedAt: '2026-10-02T11:00:00Z',
    evidence: {
      hasPoster: true,
      hasDocuments: true,
      documentName: 'Red_Cross_Blood_Bank_MoU_Sanction.pdf',
      documentUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
      documentType: 'Official Red Cross Society Tie-up Letter',
      bookingProof: 'Activity Center Auditorium Medical Setup',
      contactInfo: 'Chief Medical Officer Dr. Shenoy'
    },
    confirmations: [
      { userId: 'user-student-1', userName: 'Aarav Patel', timestamp: '2026-10-05T10:00:00Z', note: 'Donated blood, received certificate.' },
      { userId: 'user-student-2', userName: 'Priya Nair', timestamp: '2026-10-05T12:00:00Z', note: 'Well maintained hygiene.' }
    ],
    reports: [],
    checkIns: [
      { userId: 'user-student-1', userName: 'Aarav Patel', scannedAt: '2026-10-12T09:30:00Z' },
      { userId: 'user-student-2', userName: 'Priya Nair', scannedAt: '2026-10-12T10:15:00Z' }
    ],
    qrCodeString: 'ES-CHECKIN-ev-10-BLOODDONATION-COMPLETED',
    maxCapacity: 300,
    registrationRequired: false,
    featured: false,
    createdAt: '2026-09-28T09:00:00Z'
  }
];

export const EVENT_CATEGORIES = [
  'All Categories',
  'College Events',
  'Workshops',
  'Cultural Events',
  'Sports',
  'Technology',
  'Music',
  'Volunteering',
  'Community Meetups'
];

export const EVENT_STATUSES = [
  'All Statuses',
  'Verified',
  'Pending Verification',
  'Reported',
  'Rejected',
  'Completed'
];