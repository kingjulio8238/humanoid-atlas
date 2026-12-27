export type Country = 'US' | 'CN' | 'JP' | 'DE' | 'CH' | 'KR' | 'TW' | 'NL' | 'IL' | 'NO' | 'AU' | 'AT' | 'CA' | 'PL' | 'SE' | 'IN' | 'ES' | 'FR' | 'GB' | 'BR' | 'GLOBAL';

export type EntityType = 'oem' | 'tier1_supplier' | 'component_maker' | 'raw_material' | 'ai_compute';

export interface RobotSpecs {
  status: 'Prototype' | 'In Production';
  launchDate: string;
  shipments2025?: number;
  shipmentShare?: string;
  targetUse: string[];
  mass: string;
  height: string;
  speed: string;
  totalDOF: string;
  operatingTime: string;
  payloadCapacity: string;
  endEffector: string;
  tactileSensing: boolean | null;
  locomotion: string;
  materials: string;
  motor: string;
  actuatorBody: string;
  actuatorHand: string;
  transmission: string;
  externalSensors: string;
  internalSensors: string;
  compute: string;
  battery: string;
  charging: string;
  aiPartner: string;
  aiPartnerIds?: string[];
  software: string;
  dataCollection: string;
  bom?: string;
  price?: string;
}

export interface Company {
  id: string;
  name: string;
  type: EntityType;
  country: Country;
  description: string;
  marketShare?: string;
  plyModel?: string;
  robotImage?: string;
  robotSpecs?: RobotSpecs;
  website?: string;
  ticker?: string;
}

export interface SupplyRelationship {
  id: string;
  from: string;
  to: string;
  component: string;
  componentCategoryId?: string;
  bomPercent?: number;
  costPercent?: number;
  description?: string;
}

export interface ComponentCategory {
  id: string;
  name: string;
  description: string;
  plyModel?: string;
  plyModel2?: string;
  avgCostPercent?: number;
  bottleneck: boolean;
  bottleneckReason?: string;
  keyMetrics?: Record<string, string>;
}

export type RewardModelType = 'trained' | 'zero-shot' | 'code-gen';

export interface RewardModelSourceRef {
  label: string;
  url: string;
}

export interface RewardModel {
  id: string;
  name: string;
  developer: string;
  country: Country;
  modelType: RewardModelType;
  description: string;
  backbone: string;
  params: string;
  release: string;
  venue: string;
  availability: string;
  focus: string;
  sources: RewardModelSourceRef[];
}

export interface VLASourceRef {
  label: string;
  url: string;
}

export type VLAEntryRelationshipType = 'proprietary' | 'partner' | 'open' | 'ecosystem';
export type VLACompanyRelationshipType = 'proprietary' | 'partner';

export interface VLACompanyLink {
  companyId: string;
  relationship: VLACompanyRelationshipType;
  sources: VLASourceRef[];
}

export type WorldModelType = 'video-generation' | 'latent-dynamics' | 'rl-imagination' | 'foundation-platform';

export interface WorldModelSourceRef {
  label: string;
  url: string;
}

export interface WorldModel {
  id: string;
  name: string;
  developer: string;
  developerCompanyIds?: string[];
  country: Country;
  modelType: WorldModelType;
  description: string;
  backbone?: string;
  params?: string;
  trainingData?: string;
  release: string;
  venue: string;
  availability: string;
  focus: string;
  sources: WorldModelSourceRef[];
}

export type FaceDisplayType = 'oled-screen' | 'status-screen' | 'led-indicator' | 'no-display' | 'concealed';

export interface HeadDesignSourceRef {
  label: string;
  url: string;
}

export interface HeadDesign {
  id: string;
  name: string;
  developer: string;
  developerCompanyId?: string;
  country: Country;
  faceType: FaceDisplayType;
  description: string;
  displayTech: string;
  headCameras: string;
  totalCameras: string;
  depthApproach: string;
  lidar: string;
  audioSystem: string;
  interactiveFeatures: string;
  sources: HeadDesignSourceRef[];
}

export type VizToolType = 'platform' | '3d-viewer' | 'time-series' | 'data-analytics';

export interface VizToolSourceRef {
  label: string;
  url: string;
}

export interface VizTool {
  id: string;
  name: string;
  developer: string;
  country: Country;
  toolType: VizToolType;
  description: string;
  language: string;
  frameworks: string;
  deployment: string;
  license: string;
  release: string;
  focus: string;
  sources: VizToolSourceRef[];
}

// ── Funding ──────────────────────────────────────────────────

export type FundingStatus = 'private' | 'public' | 'ipo-filed' | 'acquired' | 'subsidiary';

export interface FundingSourceRef {
  label: string;
  url: string;
}

export interface FundingRound {
  name: string;          // e.g. "Series B", "Seed", "IPO"
  date: string;          // e.g. "2025-02", "2024-01"
  amountM?: number;      // amount in millions USD (null if undisclosed)
  valuationM?: number;   // post-money valuation in millions USD
  lead?: string;         // lead investor name
  notes?: string;        // e.g. "oversubscribed from $350M"
}

export interface CompanyFunding {
  companyId: string;           // matches Company.id
  name: string;                // display name
  country: Country;
  status: FundingStatus;
  ticker?: string;             // e.g. "9880.HK", "TSLA"
  totalRaisedM?: number;       // total raised in millions USD
  latestValuationM?: number;   // latest valuation in millions USD
  latestValuationNote?: string; // e.g. "IPO target", "analyst est."
  ipoPlans?: string;           // e.g. "STAR Market Q2 2026"
  ipoRaiseTargetM?: number;    // IPO raise target in millions USD
  revenue2025M?: number;       // 2025 revenue in millions USD
  netProfit2025M?: number;     // 2025 net profit in millions USD
  keyInvestors: string[];      // top investor names
  keyInvestorIds?: string[];   // resolved topInvestors[].id values
  rounds: FundingRound[];
  sources: FundingSourceRef[];
}

export interface InvestorProfile {
  id: string;
  name: string;
  country: Country;
  type: string;               // e.g. "Corporate VC", "VC", "Sovereign Wealth", "Personal"
  portfolioCompanyIds: string[]; // matches companyFunding[].companyId
  description: string;
  sources: FundingSourceRef[];
}

// ── Factories ─────────────────────────────────────────────────

export type FactoryStatus = 'operational' | 'under-construction' | 'planned' | 'pre-production' | 'trials';

export type MfgModel = 'in-house' | 'contract' | 'partner' | 'vertically-integrated';

export interface FactorySourceRef {
  label: string;
  url: string;
}

export interface Factory {
  id: string;
  name: string;                // e.g. "RoboFab", "BotQ", "Giga Texas Optimus"
  companyId: string;           // matches Company.id or descriptive id
  companyName: string;
  country: Country;
  location: string;            // e.g. "Salem, OR", "Shanghai"
  status: FactoryStatus;
  sizeSqft?: string;           // e.g. "70,000 sqft", "10,000+ sqm"
  mfgModel: MfgModel;
  notes?: string;
  sources: FactorySourceRef[];
}

export interface CompanyProduction {
  companyId: string;
  name: string;
  country: Country;
  mfgModel: MfgModel;
  annualCapacity?: number;     // announced capacity in units/year
  capacityNote?: string;       // e.g. "by 2028", "target"
  shipped2025?: number;        // actual 2025 shipments
  shipped2025Note?: string;    // e.g. "internal use only", "estimate"
  target2026?: string;         // e.g. "20,000", "scale to 10K/yr"
  target2027?: string;
  sources: FactorySourceRef[];
}

export interface ManufacturingPartner {
  id: string;
  name: string;
  country: Country;
  type: string;               // e.g. "EMS", "Automotive", "Industrial"
  partnerCompanyIds: string[];
  description: string;
  sources: FactorySourceRef[];
}

// ── Sim Platforms ─────────────────────────────────────────────

export type SimPlatformType = 'physics-engine' | 'rl-framework' | 'environment' | 'world-model';

export interface SimPlatformSourceRef {
  label: string;
  url: string;
}

export interface SimCompanyLink {
  companyId: string;
  notes?: string;
}

export interface SimPlatform {
  id: string;
  name: string;
  developer: string;
  country: Country;
  platformType: SimPlatformType;
  description: string;
  physicsEngine: string;
  license: string;           // e.g. "Apache 2.0", "BSD 3-Clause", "Proprietary"
  language: string;          // e.g. "Python, C++"
  latestVersion?: string;
  // Capability flags
  gpuAccelerated: boolean;
  openSource: boolean;
  humanoidModels: boolean;
  simToReal: boolean;
  differentiable: boolean;
  multiPhysics: boolean;
  ros2: boolean;
  sources: SimPlatformSourceRef[];
  companyLinks: SimCompanyLink[];
}

// ── Safety & Standards ────────────────────────────────────────

export type StandardStatus = 'published' | 'in-force' | 'fdis' | 'working-draft' | 'framework' | 'released';

export interface SafetySourceRef {
  label: string;
  url: string;
}

export interface SafetyStandard {
  id: string;
  name: string;
  scope: string;
  issuingBody: string;
  region: string;          // e.g. "International", "US", "EU", "CN"
  status: StandardStatus;
  statusLabel: string;     // e.g. "Published Oct 2025", "Working Draft"
  expectedDate?: string;   // e.g. "2026-2027", "Jan 2027"
  description: string;
  sources: SafetySourceRef[];
}

export type SafetyComplianceLevel = 'certified' | 'in-progress' | 'claimed' | 'not-disclosed';

export interface OemSafetyProfile {
  id: string;
  companyId: string;
  name: string;
  country: Country;
  complianceLevel: SafetyComplianceLevel;
  complianceSummary: string;  // e.g. "NRTL certified · CAT1 stop · Safety PLC"
  description: string;
  // Safety design capability flags
  forceLimiting: boolean;
  eStop: boolean;
  speedLimiting: boolean;
  collisionDetection: boolean;
  compliantActuators: boolean;
  fallProtection: boolean;
  cyberSecurity: boolean;
  sources: SafetySourceRef[];
}

export interface VLAModel {
  id: string;
  name: string;
  developer: string;
  country: Country;
  relationshipType: VLAEntryRelationshipType;
  description: string;
  release: string;
  focus: string;
  availability: string;
  sources: VLASourceRef[];
  companyLinks: VLACompanyLink[];
}

// ── Arena Scenarios ────────────────────────────────────────

export type ScenarioCategory = 'supply_disruption' | 'policy_shift' | 'market_event' | 'tech_breakthrough';

export interface Scenario {
  id: string;
  title: string;
  category: ScenarioCategory;
  description: string;
  affectedCategories: string[];   // component category IDs
  affectedCountries: Country[];
}

// ── Reward Comparisons ──────────────────────────────────────

export interface RewardModelScores {
  id: string;        // matches rewardModels.ts id where applicable
  name: string;
  color: string;
  dashPattern: number[];  // [] = solid, [8,3] = dashed, etc.
  scores: number[];       // progress 0-1, one per frame
  voc: number;
}

export interface RewardComparison {
  id: string;
  instruction: string;
  videoUrl: string;
  numFrames: number;
  models: RewardModelScores[];
}

// ── Competitions ────────────────────────────────────────────
// Event ids are kebab-case (/competitions/whrg-2025). robotId, when set,
// is a Company.id with type 'oem' for that exact model. There is no parent
// OEM id: unitree is the G1, unitree_h2 is the H2.

/** Same shape as RewardModelSourceRef / FundingSourceRef. */
export interface SourceRef {
  label: string;
  url: string;
}

export type CompetitionMedal = 'gold' | 'silver' | 'bronze';

export type ResultStatus =
  | 'finished'
  | 'dnf'
  | 'dq'
  | 'dns'
  | 'preliminary'
  | 'exhibition';

export type AutonomyMode = 'autonomous' | 'remote' | 'mixed' | 'unknown';

export type DisciplineCategory =
  | 'track'
  | 'field'
  | 'combat'
  | 'football'
  | 'performance'
  | 'scenario'
  | 'other';

export type ResultValueKind = 'time' | 'score' | 'points' | 'distance';

export interface CompetitionLocation {
  venue?: string;
  city: string;
  country: Country;
  /** Extra venues if the edition used more than one site */
  additionalVenues?: string[];
}

export interface Discipline {
  /** Unique within the event, kebab-case, e.g. "1500m" */
  id: string;
  name: string;
  category: DisciplineCategory;
  /** Default unit for results in this discipline, e.g. "s" or "pts" */
  unit?: string;
  scoringNotes?: string;
  /** YYYY-MM-DD when known */
  scheduledDate?: string;
}

/**
 * One row in a discipline results table.
 * Rank, medal, and time may be omitted when sources do not confirm them.
 */
export interface CompetitionResult {
  /** Stable id, e.g. "whrg-2025-1500m-1" */
  id: string;
  disciplineId: string;
  /** Confirmed official rank; null if sources do not lock the placing */
  rank?: number | null;
  medal?: CompetitionMedal | null;
  status?: ResultStatus;
  /**
   * Numeric performance. Times are always seconds (6:34.40 → 394.4).
   * Format for display; do not treat the stored number as already formatted.
   */
  value?: number;
  unit?: string;
  valueKind?: ResultValueKind;
  /**
   * Official mark as published when it is not a single number
   * (football scorelines, award titles). Prefer this over `value` in the UI.
   */
  displayMark?: string;
  /**
   * Company.id of type 'oem' for this exact robot model.
   * Omit when the robot is not in src/data/companies.ts.
   */
  robotId?: string;
  /** Display name, including when robotId is set */
  robotName: string;
  /** Company.id only when it truly identifies the manufacturer entry. */
  oemId?: string;
  oemName?: string;
  /**
   * Informal grouping slug for filters (e.g. "unitree" covers G1, H2, and an unlisted H1).
   * Not a foreign key and not a Company.id.
   */
  oemKey?: string;
  teamName?: string;
  /** true when the robot has no matching Company.id */
  unlistedRobot?: boolean;
  autonomy?: AutonomyMode;
  /** Start number, when a source file records it separately from notes. */
  bib?: string;
  /** Heat, final, or similar, when a source file records it as its own field. */
  round?: string;
  /** Group, knockout, or similar, when a source file records it as its own field. */
  phase?: string;
  notes?: string;
  /** At least one public source per result */
  sources: SourceRef[];
}

/** One file under src/data/competitions/, named {id}.json */
export interface CompetitionEvent {
  /** kebab-case, matches the filename stem */
  id: string;
  name: string;
  seriesId: string;
  seriesName: string;
  edition?: string;
  year: number;
  /** YYYY-MM-DD */
  startDate: string;
  /** YYYY-MM-DD */
  endDate: string;
  /** IANA timezone of the venue, e.g. "Asia/Shanghai" */
  timezone?: string;
  location: CompetitionLocation;
  organizers: string[];
  url?: string;
  teamCount?: number;
  countryCount?: number;
  officialDisciplineCount?: number;
  notes?: string;
  sources: SourceRef[];
  disciplines: Discipline[];
  results: CompetitionResult[];
}

// ── News ────────────────────────────────────────────────────

export type NewsCategory = 'news' | 'competition' | 'product' | 'research';

export type NewsVia = 'robot-news-api' | 'manual' | 'other';

/**
 * Curated news card. Summary only — never store full article text.
 * If an item comes from the Robot News API, `source` and `url` stay the
 * original publisher, and `via` is "robot-news-api".
 */
export interface NewsItem {
  /** kebab-case or other stable id */
  id: string;
  title: string;
  /** Plain text, max 280 characters, no HTML, no full article body */
  summary: string;
  /** Original publisher URL */
  url: string;
  /** Original publisher name */
  source: string;
  /**
   * ISO 3166-1 alpha-2 country of the publisher's headquarters.
   * Null when the country is unclear or the organisation is international.
   */
  sourceCountry?: string | null;
  /** ISO-8601 UTC */
  publishedAt: string;
  category: NewsCategory;
  tags: string[];
  /** Company.id values of type oem, when the story is about atlas robots */
  robotIds?: string[];
  /** Company.id values when a company-level link is valid */
  oemIds?: string[];
  /**
   * Only if reuse is license-safe. Do not default to hotlinked feed images.
   */
  imageUrl?: string;
  via?: NewsVia;
  /** Extra credit line when a feed or license requires it */
  attribution?: string;
}
