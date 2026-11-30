// The 12 practice areas. `slug` becomes services/<slug>.html.
// General information only. Reviewed against UAE legislation as of November 2026.
module.exports = [
  {
    slug: 'civil-law',
    icon: 'balance',
    title: 'Civil Law',
    short: 'Contractual disputes, compensation claims and civil proceedings before the UAE courts.',
    intro:
      'Civil disputes call for a precise reading of the facts and the applicable law. Since 1 June 2026, contracts and civil liability in the UAE are governed by the new Civil Transactions Law (Federal Decree-Law No. 25 of 2025). We assess the merits of your position under the correct legal framework and advise on the most efficient route to resolution, from formal notice through to judgment and enforcement.',
    helps: [
      'Assessment of claims for breach of contract, compensation and unjust enrichment',
      'Drafting and service of legal notices and settlement proposals',
      'Preparation and management of civil cases in Dubai, Sharjah, Ajman and Ras Al Khaimah',
      'Enforcement of judgments and settlement agreements through the execution courts',
    ],
    faqs: [
      ['Does the new Civil Transactions Law apply to my existing contract?', 'As a general rule, the new law does not apply retroactively to transactions concluded before 1 June 2026, unless it expressly provides otherwise. We will confirm which law governs your matter.'],
      ['Is a legal notice required before filing a claim?', 'For many civil and commercial claims a formal notice is required or strongly advisable. It establishes your demand on record and frequently leads to settlement without litigation.'],
    ],
  },
  {
    slug: 'corporate-law',
    icon: 'business_center',
    title: 'Corporate & Commercial',
    short: 'Company formation, shareholder arrangements, commercial contracts and corporate governance.',
    intro:
      'The UAE’s corporate framework has changed significantly. Amendments to the Commercial Companies Law (Federal Decree-Law No. 20 of 2025) introduced multiple share classes and redomiciliation, and a November 2026 decree widened mainland access for financial free zone entities. We advise founders, shareholders and management on structuring, documentation and disputes in this evolving environment.',
    helps: [
      'Structuring and formation on the mainland or in free zones',
      'Memoranda of association, shareholder and joint venture agreements',
      'Commercial, agency, distribution and supply contracts',
      'Shareholder disputes, exits, restructuring and redomiciliation',
    ],
    faqs: [
      ['Should I establish on the mainland or in a free zone?', 'The answer depends on your activity, customer base, ownership structure and regulatory requirements. Recent reforms have narrowed some of the differences; we set out the practical implications before you commit.'],
      ['Can you review a contract before I sign it?', 'Yes. A pre-signing review is among the most cost-effective forms of legal protection. We identify risks, ambiguities and missing protections and propose clear amendments.'],
    ],
  },
  {
    slug: 'real-estate',
    icon: 'domain',
    title: 'Real Estate',
    short: 'Tenancy and RERA matters, off-plan disputes, sale and purchase agreements and property claims.',
    intro:
      'Property matters frequently involve significant sums and strict procedural deadlines. We advise landlords, tenants, purchasers and investors on their rights and obligations, including rent increases under the Dubai rental index, eviction notices and disputes with developers.',
    helps: [
      'Tenancy disputes, rent increases and eviction matters before the Rental Disputes Centre',
      'Off-plan purchases, project delays, cancellations and refund claims',
      'Review of sale and purchase agreements and transfer documentation',
      'Joint ownership, service charge and owners’ association disputes',
    ],
    faqs: [
      ['My landlord has asked me to vacate. What are my rights?', 'Eviction in Dubai is permitted only on specific legal grounds and generally requires formal notice served in the prescribed manner. Bring your tenancy contract and any notices received so we can assess your position.'],
      ['How much can my rent be increased on renewal?', 'Increases are linked to the rental index and require at least 90 days’ notice before expiry. Whether an increase is permitted, and by how much, depends on how your current rent compares with the index average.'],
    ],
  },
  {
    slug: 'insurance',
    icon: 'shield',
    title: 'Insurance',
    short: 'Rejected and under-settled claims, policy disputes and commercial liability cover.',
    intro:
      'A rejected or under-settled claim can leave you bearing losses you reasonably expected to be covered. We review the policy wording, the insurer’s reasons and the supporting evidence, and pursue your entitlement through complaint, negotiation or proceedings.',
    helps: [
      'Analysis of policy terms, exclusions and grounds for rejection',
      'Formal complaints and claim submissions to insurers',
      'Motor, medical, property, liability and marine claims',
      'Insurance disputes for individuals and businesses',
    ],
    faqs: [
      ['My claim has been rejected. Can the decision be challenged?', 'Often, yes. Rejections are sometimes based on a narrow or incorrect reading of the policy. We assess whether there are grounds to challenge the decision and the most effective route.'],
      ['Which documents should I provide?', 'The policy schedule and wording, the claim form, all correspondence with the insurer, and any reports, invoices or photographs relating to the loss.'],
    ],
  },
  {
    slug: 'debt-collection',
    icon: 'payments',
    title: 'Debt Recovery',
    short: 'Amicable recovery, legal notices, payment orders and enforcement of returned cheques.',
    intro:
      'Outstanding receivables and returned cheques affect cash flow for businesses and individuals alike. We pursue recovery in measured stages, beginning with formal demands and negotiated settlements and escalating to payment orders and execution proceedings where necessary.',
    helps: [
      'Amicable recovery and structured repayment arrangements',
      'Formal legal notices and payment order applications',
      'Direct enforcement of returned cheques before the execution judge',
      'Asset attachment, travel ban applications and execution follow-up',
    ],
    faqs: [
      ['Does a returned cheque still lead to a criminal case?', 'In most cases a cheque returned for insufficient funds is no longer pursued criminally. The holder may instead apply for direct enforcement of the unpaid amount, which is often the faster route. Criminal liability remains in certain circumstances, such as bad faith.'],
      ['How long does recovery take?', 'Amicable recovery may conclude within weeks; court and execution proceedings take longer and depend on the debtor’s response and assets. We provide a realistic timeline at the outset.'],
    ],
  },
  {
    slug: 'family-law',
    icon: 'family_restroom',
    title: 'Family & Personal Status',
    short: 'Marriage, divorce, custody, maintenance and personal status matters, handled with discretion.',
    intro:
      'Family matters are deeply personal and require both legal precision and sensitivity. Since 15 April 2025, Muslim families are governed by the new Personal Status Law (Federal Decree-Law No. 41 of 2024), while non-Muslim residents may rely on the civil personal status framework. We explain which law applies to you and guide you through each stage in strict confidence.',
    helps: [
      'Divorce, separation and family guidance proceedings',
      'Custody, guardianship, visitation and maintenance',
      'Marriage contracts and recognition of foreign marriages and divorces',
      'Civil personal status matters for non-Muslim residents',
    ],
    faqs: [
      ['Which law applies to my family matter?', 'This depends on your religion, nationality and, in some cases, your choice of law. Non-Muslim residents may elect to apply the civil framework or, in certain cases, the law of their home country. We will clarify the position for you.'],
      ['Will my matter remain confidential?', 'Yes. Every consultation, document and communication is treated in the strictest confidence.'],
    ],
  },
  {
    slug: 'wills',
    icon: 'description',
    title: 'Wills & Succession',
    short: 'Will drafting and registration, guardianship of minors and estate administration.',
    intro:
      'Without a will registered in the UAE, the distribution of your local assets and the guardianship of your children may not reflect your wishes. We help you select the appropriate registry and prepare a will that is clear, valid and enforceable.',
    helps: [
      'Advice on the available will registries and their respective merits',
      'Drafting wills covering property, bank accounts and business interests',
      'Appointment of guardians for minor children',
      'Probate and estate administration support for families',
    ],
    faqs: [
      ['Is a will made in my home country sufficient?', 'For assets in the UAE it is often impractical to rely on a foreign will. A UAE-registered will is generally far simpler to enforce locally.'],
      ['Which registry should I choose?', 'The appropriate option depends on your assets, residence and family circumstances. We compare the alternatives with you before drafting.'],
    ],
  },
  {
    slug: 'banking',
    icon: 'account_balance',
    title: 'Banking & Finance',
    short: 'Loan restructuring, facility and guarantee disputes and regulatory compliance.',
    intro:
      'Financial difficulty, a dispute with a lender or a called-in guarantee requires prompt and informed action. We advise individuals and companies in their dealings with banks and finance companies and negotiate workable solutions wherever possible.',
    helps: [
      'Negotiated settlements and restructuring of loans and credit cards',
      'Facility, mortgage and guarantee disputes',
      'Responding to bank claims and related execution or travel ban matters',
      'Review of finance documentation and compliance obligations',
    ],
    faqs: [
      ['I am unable to meet my loan repayments. What should I do?', 'Act early. Engaging with the bank before proceedings are filed often opens settlement options that are later unavailable. We assess your position and negotiate on your behalf.'],
      ['Can a creditor pursue a guarantor directly?', 'Under the new Civil Transactions Law, a creditor must generally pursue the principal debtor before enforcing against a guarantor, subject to conditions. We review the guarantee and advise accordingly.'],
    ],
  },
  {
    slug: 'maritime',
    icon: 'directions_boat',
    title: 'Maritime & Shipping',
    short: 'Cargo claims, charterparty disputes, vessel arrest and shipping contracts.',
    intro:
      'The UAE is one of the world’s principal trading hubs. We assist shipowners, charterers, traders and cargo interests with disputes and contracts arising from the carriage of goods by sea, where time limits are frequently short.',
    helps: [
      'Cargo loss and damage claims',
      'Charterparty, freight and demurrage disputes',
      'Applications for precautionary vessel arrest and release',
      'Bills of lading, shipping and logistics contracts',
    ],
    faqs: [
      ['Can a vessel be arrested in a UAE port?', 'In qualifying circumstances a precautionary arrest may be sought to secure a maritime claim. Speed is critical, so please contact us as soon as the vessel’s movements are known.'],
      ['My cargo arrived damaged. What should I do first?', 'Preserve the evidence, record the damage on the delivery documents and notify the carrier promptly. Notice and limitation periods can be short.'],
    ],
  },
  {
    slug: 'cyber-crimes',
    icon: 'security',
    title: 'Cyber Crimes',
    short: 'Online fraud, defamation, privacy breaches and matters under the UAE Cybercrime Law.',
    intro:
      'Online fraud, account compromise, defamatory publications and privacy breaches are treated seriously under UAE law. Whether you are the victim of an offence or the subject of a complaint, we help you respond correctly and without delay.',
    helps: [
      'Complaints concerning online fraud, extortion and unauthorised access',
      'Defamation and insult matters on social media and messaging platforms',
      'Advice to individuals facing complaints under the cybercrime legislation',
      'Data protection guidance for individuals and businesses',
    ],
    faqs: [
      ['I have been defrauded online. What should I do?', 'Stop any further payments, preserve all messages, receipts and account details, and notify your bank immediately. We can then assist you in lodging a complaint with the competent authority.'],
      ['Can a message on WhatsApp or social media lead to a criminal complaint?', 'Yes. Messages and posts may give rise to complaints under UAE law. If you have received a summons, seek advice before responding.'],
    ],
  },
  {
    slug: 'criminal-law',
    icon: 'gavel',
    title: 'Criminal Law',
    short: 'Police and prosecution matters, bail, travel bans and criminal proceedings.',
    intro:
      'A police summons, arrest or travel ban is a serious matter, particularly when proceedings are conducted in an unfamiliar language. We explain each step clearly, protect your rights throughout, and work to bring the matter to a resolution as quickly as possible.',
    helps: [
      'Guidance at the police and public prosecution stages',
      'Bail and release applications',
      'Verification and lifting of travel bans',
      'Criminal proceedings and appeals',
    ],
    faqs: [
      ['How can I find out whether I have a travel ban?', 'Official channels are available to check, and we can assist. If a ban exists, we identify the underlying case and the steps required to lift it.'],
      ['A family member has been detained. How can you help?', 'Contact us immediately on WhatsApp. We will advise on next steps, including bail, and keep you informed in your preferred language.'],
    ],
  },
  {
    slug: 'labour-law',
    icon: 'work_outline',
    title: 'Employment & Labour',
    short: 'End-of-service entitlements, unfair dismissal, MOHRE complaints and employment contracts.',
    intro:
      'Employment relationships in the UAE are governed by Federal Decree-Law No. 33 of 2021, as amended in 2024. We advise employees and employers on contracts, wages, gratuity and termination, and on the MOHRE complaint process and subsequent court proceedings.',
    helps: [
      'Claims for unpaid wages, gratuity and end-of-service benefits',
      'Arbitrary dismissal claims',
      'MOHRE complaints and labour court proceedings',
      'Employment contracts, internal policies and termination advice for employers',
    ],
    faqs: [
      ['How is end-of-service gratuity calculated?', 'For full-time employees it is generally 21 days’ basic wage for each of the first five years of service and 30 days for each additional year, subject to a cap of two years’ total wage. We can calculate your entitlement from your contract and payslips.'],
      ['What happens after I file a complaint with MOHRE?', 'MOHRE first attempts an amicable settlement. For claims up to AED 50,000 it may issue a binding decision, which can be challenged before the Court of First Instance; larger claims are referred to the courts. Labour claims are generally subject to a two-year limitation period.'],
    ],
  },
];
