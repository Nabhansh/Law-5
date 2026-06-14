const Datastore = require('nedb');
const path = require('path');
const fs = require('fs');

const dbDir = path.join(process.cwd(), 'server/data');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = {
  appointments: new Datastore({
    filename: path.join(dbDir, 'appointments.db'),
    autoload: true
  }),
  testimonials: new Datastore({
    filename: path.join(dbDir, 'testimonials.db'),
    autoload: true
  }),
  blogPosts: new Datastore({
    filename: path.join(dbDir, 'blog.db'),
    autoload: true
  }),
  caseStudies: new Datastore({
    filename: path.join(dbDir, 'cases.db'),
    autoload: true
  }),
  contacts: new Datastore({
    filename: path.join(dbDir, 'contacts.db'),
    autoload: true
  })
};

// Seed default data if empty
function seedIfEmpty(datastore, data) {
  return new Promise((resolve) => {
    datastore.count({}, (err, count) => {
      if (!err && count === 0) {
        datastore.insert(data, resolve);
      } else {
        resolve();
      }
    });
  });
}

async function initDB() {
  await seedIfEmpty(db.testimonials, [
    {
      name: 'Priya S.',
      location: 'Pune, Maharashtra',
      practiceArea: 'Family Law',
      rating: 5,
      review: 'Adv. Mehta handled our divorce case with extraordinary sensitivity and professionalism. In one of the most difficult periods of my life, he gave me both legal clarity and genuine peace of mind.',
      approved: true,
      createdAt: new Date()
    },
    {
      name: 'Arvind K.',
      location: 'Mumbai, Maharashtra',
      practiceArea: 'Corporate Law',
      rating: 5,
      review: 'Our company was in a precarious contract dispute. The speed and precision with which LegalEdge resolved it — without going to trial — saved us both money and our business relationship.',
      approved: true,
      createdAt: new Date()
    },
    {
      name: 'Suresh & Meena R.',
      location: 'Aurangabad, Maharashtra',
      practiceArea: 'Civil Law',
      rating: 5,
      review: 'My property case had been stuck for years before I came to Adv. Mehta. Within 18 months, it was resolved in my favour. He has an extraordinary ability to cut through complexity.',
      approved: true,
      createdAt: new Date()
    },
    {
      name: 'Deepa N.',
      location: 'Nagpur, Maharashtra',
      practiceArea: 'Consumer Law',
      rating: 5,
      review: 'I had almost given up on my consumer complaint when a friend recommended LegalEdge. They took my case seriously, handled every detail, and we won. I am deeply grateful.',
      approved: true,
      createdAt: new Date()
    }
  ]);

  await seedIfEmpty(db.blogPosts, [
    {
      slug: 'ancestral-property-partition-rights',
      title: 'Understanding Your Rights in an Ancestral Property Partition',
      category: 'Property Law',
      excerpt: 'A clear guide to how the Hindu Succession Act governs partition of ancestral property, and what steps protect your legal claim.',
      content: 'When a family decides to partition ancestral property, the legal process can be complex. Under the Hindu Succession Act, every coparcener has an equal right to demand partition. This article breaks down the process step by step...\n\nFirst, it is important to understand who qualifies as a coparcener. Under the 2005 amendment to the Hindu Succession Act, daughters now have equal coparcenary rights as sons — a landmark change that many families are still navigating.\n\nThe partition process typically begins with a legal notice sent to all co-owners. From there, parties may proceed through mutual agreement (a partition deed) or through the courts (a suit for partition). Mediation is increasingly recommended as a first step, as it preserves family relationships while achieving legal clarity.',
      readTime: 6,
      emoji: '📜',
      published: true,
      createdAt: new Date('2025-02-10')
    },
    {
      slug: 'divorce-contested-vs-mutual-consent',
      title: 'Divorce in India: Contested vs. Mutual Consent — What You Need to Know',
      category: 'Family Law',
      excerpt: 'Breaking down the procedural and emotional differences between contested divorce and mutual consent proceedings under Indian law.',
      content: 'Divorce is one of the most significant legal events in a person\'s life. Indian law provides two main pathways — and understanding them is essential before you make any decisions.\n\nMutual Consent Divorce (Section 13B, Hindu Marriage Act) is available when both parties agree to the divorce and have been living separately for at least one year. It typically takes 6–18 months and is less adversarial. Two motions are required — the first after filing, the second after a statutory cooling-off period.\n\nContested Divorce is filed by one party on specific legal grounds: cruelty, desertion, adultery, conversion, mental disorder, or leprosy. It can take significantly longer (2–5 years in contested cases) and involves full trial proceedings. However, when one party refuses to cooperate, it is often the only option.',
      readTime: 7,
      emoji: '👨‍👩‍👧',
      published: true,
      createdAt: new Date('2025-03-05')
    },
    {
      slug: 'consumer-complaint-step-by-step',
      title: 'How to File a Consumer Complaint: A Step-by-Step Guide',
      category: 'Consumer Rights',
      excerpt: 'From identifying the right forum to assembling documentation — everything you need to successfully pursue a consumer rights claim.',
      content: 'India\'s Consumer Protection Act 2019 significantly strengthened the rights of consumers and introduced online complaint filing. Here is how to navigate it.\n\nStep 1 — Send a Legal Notice: Before filing, send a registered notice to the company giving them 15–30 days to resolve the issue. Many complaints are resolved at this stage.\n\nStep 2 — Identify the Right Forum: District Consumer Commission handles claims up to ₹1 crore; State Commission up to ₹10 crore; National Commission for higher amounts.\n\nStep 3 — Prepare Your Complaint: Include purchase proof, correspondence, the defect or deficiency, and the relief you are seeking.\n\nStep 4 — File (Online or In Person): Complaints can now be filed at consumerhelpline.gov.in or in person. Filing fees are nominal.\n\nStep 5 — Attend Hearings: You may appear personally or through an advocate. Bring all documents in triplicate.',
      readTime: 5,
      emoji: '🛡️',
      published: true,
      createdAt: new Date('2025-04-18')
    },
    {
      slug: 'fir-bail-rights-india',
      title: 'Arrested? Know Your Rights Under the CrPC',
      category: 'Criminal Law',
      excerpt: 'From the moment of arrest to bail application — a plain-language guide to your fundamental rights under Indian criminal procedure.',
      content: 'An arrest is one of the most frightening experiences a person can face. Knowing your rights from the first moment is critical.\n\nRight to Know the Grounds: You must be told immediately why you are being arrested (Article 22, Constitution of India).\n\nRight to Legal Counsel: You have the right to consult an advocate of your choice immediately after arrest. Do not waive this.\n\nRight Against Self-Incrimination: You cannot be compelled to be a witness against yourself.\n\nBail: For bailable offences, bail is a right. For non-bailable offences, it is a matter of judicial discretion — and experienced counsel makes a critical difference. A bail application should be filed promptly, ideally within 24 hours of arrest.',
      readTime: 8,
      emoji: '🏛️',
      published: true,
      createdAt: new Date('2025-05-01')
    }
  ]);

  await seedIfEmpty(db.caseStudies, [
    {
      category: 'Property Law',
      title: 'Contested Ancestral Property — Family Partition Dispute',
      description: 'A multi-generational dispute over ancestral property spanning 12 years had left the family in legal limbo, with competing claims from four heirs.',
      outcome: 'Successfully secured our client\'s rightful share through a combination of mediation and civil litigation. Full partition order obtained within 18 months.',
      status: 'Resolved',
      emoji: '🏡'
    },
    {
      category: 'Criminal Defence',
      title: 'False Accusation — Wrongful Arrest & Bail',
      description: 'A client was falsely accused under IPC sections carrying serious penalties. Swift legal intervention was critical to prevent irreversible damage.',
      outcome: 'Bail secured within 48 hours. Case systematically dismantled — client fully acquitted after trial. Zero convictions on record.',
      status: 'Acquitted',
      emoji: '⚖️'
    },
    {
      category: 'Corporate Law',
      title: 'Breach of Contract — Vendor Agreement Dispute',
      description: 'A mid-sized manufacturing firm faced significant financial exposure from a contractor\'s failure to deliver on a major supply agreement.',
      outcome: 'Full compensation recovered through strategic pre-litigation notice and negotiation. Matter settled without court proceedings, saving months of litigation costs.',
      status: 'Settled',
      emoji: '🤝'
    }
  ]);
}

initDB().then(() => {
  console.log('✅ Database initialized and seeded');
});

module.exports = db;
