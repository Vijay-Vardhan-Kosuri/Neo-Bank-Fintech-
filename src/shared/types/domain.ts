/**
 * Fintech Domain Types - Comprehensive type system
 */
export type CurrencyCode = "USD"|"EUR"|"GBP"|"JPY"|"CHF"|"CAD"|"AUD"|"NZD"|"SGD"|"HKD"|"CNY"|"INR"|"BRL"|"MXN"|"ZAR"|"SEK"|"NOK"|"DKK"|"PLN"|"CZK"|"HUF"|"TRY"|"AED"|"SAR";
export type AccountType = "checking"|"savings"|"current"|"business"|"joint"|"trust"|"escrow"|"money_market"|"cd"|"ira"|"brokerage";
export type AccountStatus = "active"|"frozen"|"closed"|"pending_activation"|"restricted"|"dormant";
export type TransactionType = "credit"|"debit"|"transfer"|"payment"|"fee"|"interest"|"refund"|"chargeback"|"fx_conversion"|"card_purchase"|"atm_withdrawal"|"direct_debit"|"standing_order"|"wire"|"ach"|"sepa"|"faster_payments"|"instant"|"cheque"|"deposit"|"withdrawal";
export type TransactionStatus = "pending"|"processing"|"completed"|"failed"|"cancelled"|"reversed"|"held"|"disputed"|"settled";
export type PaymentRail = "sepa_instant"|"sepa_credit"|"faster_payments"|"chaps"|"bacs"|"ach"|"fedwire"|"swift"|"rtp"|"pix"|"upi"|"internal";
export type CardType = "debit"|"credit"|"prepaid"|"virtual"|"physical";
export type CardNetwork = "visa"|"mastercard"|"amex"|"discover"|"unionpay"|"jcb";
export type CardStatus = "active"|"frozen"|"blocked"|"expired"|"pending"|"cancelled";
export type InvestmentAssetClass = "equity"|"fixed_income"|"commodity"|"real_estate"|"crypto"|"cash"|"alternative"|"etf"|"mutual_fund"|"bond"|"option"|"future";
export type KycStatus = "not_started"|"in_progress"|"pending_review"|"approved"|"rejected"|"expired"|"requires_update";
export type RiskLevel = "low"|"medium"|"high"|"critical";

export interface Money { amount: number; currency: CurrencyCode; formatted?: string; }
export interface Address { line1: string; line2?: string; city: string; state?: string; postalCode: string; country: string; countryCode: string; }
export interface PhoneNumber { countryCode: string; number: string; e164: string; type: "mobile"|"home"|"work"; }

export interface UserProfile {
  id: string; email: string; firstName: string; lastName: string; middleName?: string;
  dateOfBirth: string; nationality: string; residency: string; phone: PhoneNumber; address: Address;
  preferredLanguage: string; preferredCurrency: CurrencyCode; timezone: string; avatarUrl?: string;
  kycStatus: KycStatus; riskScore: number; riskLevel: RiskLevel; createdAt: string; updatedAt: string;
  lastLoginAt?: string; twoFactorEnabled: boolean; marketingConsent: boolean; roles: string[];
}

export interface Account {
  id: string; userId: string; type: AccountType; status: AccountStatus; name: string; nickname?: string;
  currency: CurrencyCode; balance: Money; availableBalance: Money; pendingBalance: Money;
  iban?: string; bic?: string; accountNumber?: string; routingNumber?: string; sortCode?: string;
  interestRate?: number; overdraftLimit?: Money; openedAt: string; closedAt?: string;
  lastActivityAt: string; tags: string[]; metadata: Record<string, unknown>;
}

export interface Transaction {
  id: string; accountId: string; type: TransactionType; status: TransactionStatus; amount: Money;
  fee?: Money; exchangeRate?: number; originalAmount?: Money; description: string;
  merchantName?: string; merchantCategory?: string; merchantCategoryCode?: string;
  counterpartyName?: string; counterpartyAccount?: string; counterpartyBic?: string;
  reference?: string; paymentRail?: PaymentRail; cardId?: string;
  location?: { city?: string; country?: string; latitude?: number; longitude?: number };
  tags: string[]; notes?: string; createdAt: string; completedAt?: string; settledAt?: string;
  metadata: Record<string, unknown>;
}

export interface Card {
  id: string; accountId: string; userId: string; type: CardType; network: CardNetwork; status: CardStatus;
  lastFour: string; expiryMonth: number; expiryYear: number; cardholderName: string; nickname?: string;
  isVirtual: boolean; isPrimary: boolean; spendingLimit?: Money; dailyLimit?: Money; monthlyLimit?: Money;
  contactlessEnabled: boolean; onlinePaymentsEnabled: boolean; atmWithdrawalsEnabled: boolean;
  internationalEnabled: boolean; issuedAt: string; activatedAt?: string; frozenAt?: string; cancelledAt?: string;
  designId?: string; metadata: Record<string, unknown>;
}

export interface Payment {
  id: string; fromAccountId: string; toAccountId?: string; toIban?: string; toAccountNumber?: string;
  toBic?: string; toName: string; amount: Money; fee?: Money; rail: PaymentRail; status: TransactionStatus;
  reference?: string; description?: string; scheduledAt?: string; executedAt?: string; completedAt?: string;
  failureReason?: string; isRecurring: boolean; recurrenceRule?: string; createdAt: string;
  metadata: Record<string, unknown>;
}

export interface InvestmentHolding {
  id: string; portfolioId: string; symbol: string; name: string; assetClass: InvestmentAssetClass;
  quantity: number; averageCost: Money; currentPrice: Money; marketValue: Money; unrealizedPnl: Money;
  unrealizedPnlPercent: number; dayChange: Money; dayChangePercent: number; currency: CurrencyCode;
  exchange: string; isin?: string; cusip?: string; lastUpdatedAt: string;
}

export interface Portfolio {
  id: string; userId: string; name: string; currency: CurrencyCode; totalValue: Money; cashBalance: Money;
  investedValue: Money; totalPnl: Money; totalPnlPercent: number; dayPnl: Money; dayPnlPercent: number;
  holdings: InvestmentHolding[]; allocation: Record<string, number>;
  riskProfile: "conservative"|"moderate"|"aggressive"|"speculative"; createdAt: string; updatedAt: string;
}

export interface Loan {
  id: string; userId: string; type: "personal"|"mortgage"|"auto"|"student"|"business"|"line_of_credit";
  status: "pending"|"approved"|"active"|"paid_off"|"defaulted"|"rejected";
  principal: Money; outstanding: Money; interestRate: number; termMonths: number; monthlyPayment: Money;
  nextPaymentDate: string; nextPaymentAmount: Money; startDate: string; endDate: string;
  collateral?: string; purpose?: string; createdAt: string;
}

export interface Notification {
  id: string; userId: string; type: "transaction"|"security"|"marketing"|"system"|"compliance"|"card"|"investment";
  title: string; body: string; read: boolean; actionUrl?: string; createdAt: string; metadata: Record<string, unknown>;
}

export interface PaginatedResponse<T> {
  data: T[]; page: number; pageSize: number; totalItems: number; totalPages: number; hasNext: boolean; hasPrev: boolean;
}

export interface ListQueryParams {
  page?: number; pageSize?: number; sortBy?: string; sortDir?: "asc"|"desc"; search?: string;
  from?: string; to?: string; status?: string; type?: string; currency?: CurrencyCode;
}

export interface ApiError { code: string; message: string; details?: Record<string, unknown>; status: number; }

export interface FintechRecord001 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord001Create = Omit<FintechRecord001, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord001Update = Partial<FintechRecord001Create>;

export interface FintechRecord002 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord002Create = Omit<FintechRecord002, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord002Update = Partial<FintechRecord002Create>;

export interface FintechRecord003 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord003Create = Omit<FintechRecord003, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord003Update = Partial<FintechRecord003Create>;

export interface FintechRecord004 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord004Create = Omit<FintechRecord004, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord004Update = Partial<FintechRecord004Create>;

export interface FintechRecord005 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord005Create = Omit<FintechRecord005, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord005Update = Partial<FintechRecord005Create>;

export interface FintechRecord006 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord006Create = Omit<FintechRecord006, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord006Update = Partial<FintechRecord006Create>;

export interface FintechRecord007 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord007Create = Omit<FintechRecord007, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord007Update = Partial<FintechRecord007Create>;

export interface FintechRecord008 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord008Create = Omit<FintechRecord008, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord008Update = Partial<FintechRecord008Create>;

export interface FintechRecord009 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord009Create = Omit<FintechRecord009, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord009Update = Partial<FintechRecord009Create>;

export interface FintechRecord010 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord010Create = Omit<FintechRecord010, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord010Update = Partial<FintechRecord010Create>;

export interface FintechRecord011 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord011Create = Omit<FintechRecord011, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord011Update = Partial<FintechRecord011Create>;

export interface FintechRecord012 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord012Create = Omit<FintechRecord012, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord012Update = Partial<FintechRecord012Create>;

export interface FintechRecord013 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord013Create = Omit<FintechRecord013, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord013Update = Partial<FintechRecord013Create>;

export interface FintechRecord014 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord014Create = Omit<FintechRecord014, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord014Update = Partial<FintechRecord014Create>;

export interface FintechRecord015 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord015Create = Omit<FintechRecord015, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord015Update = Partial<FintechRecord015Create>;

export interface FintechRecord016 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord016Create = Omit<FintechRecord016, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord016Update = Partial<FintechRecord016Create>;

export interface FintechRecord017 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord017Create = Omit<FintechRecord017, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord017Update = Partial<FintechRecord017Create>;

export interface FintechRecord018 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord018Create = Omit<FintechRecord018, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord018Update = Partial<FintechRecord018Create>;

export interface FintechRecord019 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord019Create = Omit<FintechRecord019, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord019Update = Partial<FintechRecord019Create>;

export interface FintechRecord020 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord020Create = Omit<FintechRecord020, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord020Update = Partial<FintechRecord020Create>;

export interface FintechRecord021 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord021Create = Omit<FintechRecord021, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord021Update = Partial<FintechRecord021Create>;

export interface FintechRecord022 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord022Create = Omit<FintechRecord022, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord022Update = Partial<FintechRecord022Create>;

export interface FintechRecord023 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord023Create = Omit<FintechRecord023, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord023Update = Partial<FintechRecord023Create>;

export interface FintechRecord024 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord024Create = Omit<FintechRecord024, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord024Update = Partial<FintechRecord024Create>;

export interface FintechRecord025 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord025Create = Omit<FintechRecord025, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord025Update = Partial<FintechRecord025Create>;

export interface FintechRecord026 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord026Create = Omit<FintechRecord026, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord026Update = Partial<FintechRecord026Create>;

export interface FintechRecord027 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord027Create = Omit<FintechRecord027, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord027Update = Partial<FintechRecord027Create>;

export interface FintechRecord028 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord028Create = Omit<FintechRecord028, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord028Update = Partial<FintechRecord028Create>;

export interface FintechRecord029 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord029Create = Omit<FintechRecord029, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord029Update = Partial<FintechRecord029Create>;

export interface FintechRecord030 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord030Create = Omit<FintechRecord030, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord030Update = Partial<FintechRecord030Create>;

export interface FintechRecord031 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord031Create = Omit<FintechRecord031, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord031Update = Partial<FintechRecord031Create>;

export interface FintechRecord032 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord032Create = Omit<FintechRecord032, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord032Update = Partial<FintechRecord032Create>;

export interface FintechRecord033 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord033Create = Omit<FintechRecord033, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord033Update = Partial<FintechRecord033Create>;

export interface FintechRecord034 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord034Create = Omit<FintechRecord034, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord034Update = Partial<FintechRecord034Create>;

export interface FintechRecord035 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord035Create = Omit<FintechRecord035, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord035Update = Partial<FintechRecord035Create>;

export interface FintechRecord036 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord036Create = Omit<FintechRecord036, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord036Update = Partial<FintechRecord036Create>;

export interface FintechRecord037 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord037Create = Omit<FintechRecord037, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord037Update = Partial<FintechRecord037Create>;

export interface FintechRecord038 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord038Create = Omit<FintechRecord038, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord038Update = Partial<FintechRecord038Create>;

export interface FintechRecord039 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord039Create = Omit<FintechRecord039, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord039Update = Partial<FintechRecord039Create>;

export interface FintechRecord040 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord040Create = Omit<FintechRecord040, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord040Update = Partial<FintechRecord040Create>;

export interface FintechRecord041 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord041Create = Omit<FintechRecord041, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord041Update = Partial<FintechRecord041Create>;

export interface FintechRecord042 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord042Create = Omit<FintechRecord042, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord042Update = Partial<FintechRecord042Create>;

export interface FintechRecord043 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord043Create = Omit<FintechRecord043, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord043Update = Partial<FintechRecord043Create>;

export interface FintechRecord044 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord044Create = Omit<FintechRecord044, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord044Update = Partial<FintechRecord044Create>;

export interface FintechRecord045 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord045Create = Omit<FintechRecord045, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord045Update = Partial<FintechRecord045Create>;

export interface FintechRecord046 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord046Create = Omit<FintechRecord046, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord046Update = Partial<FintechRecord046Create>;

export interface FintechRecord047 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord047Create = Omit<FintechRecord047, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord047Update = Partial<FintechRecord047Create>;

export interface FintechRecord048 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord048Create = Omit<FintechRecord048, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord048Update = Partial<FintechRecord048Create>;

export interface FintechRecord049 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord049Create = Omit<FintechRecord049, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord049Update = Partial<FintechRecord049Create>;

export interface FintechRecord050 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord050Create = Omit<FintechRecord050, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord050Update = Partial<FintechRecord050Create>;

export interface FintechRecord051 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord051Create = Omit<FintechRecord051, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord051Update = Partial<FintechRecord051Create>;

export interface FintechRecord052 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord052Create = Omit<FintechRecord052, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord052Update = Partial<FintechRecord052Create>;

export interface FintechRecord053 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord053Create = Omit<FintechRecord053, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord053Update = Partial<FintechRecord053Create>;

export interface FintechRecord054 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord054Create = Omit<FintechRecord054, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord054Update = Partial<FintechRecord054Create>;

export interface FintechRecord055 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord055Create = Omit<FintechRecord055, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord055Update = Partial<FintechRecord055Create>;

export interface FintechRecord056 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord056Create = Omit<FintechRecord056, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord056Update = Partial<FintechRecord056Create>;

export interface FintechRecord057 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord057Create = Omit<FintechRecord057, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord057Update = Partial<FintechRecord057Create>;

export interface FintechRecord058 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord058Create = Omit<FintechRecord058, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord058Update = Partial<FintechRecord058Create>;

export interface FintechRecord059 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord059Create = Omit<FintechRecord059, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord059Update = Partial<FintechRecord059Create>;

export interface FintechRecord060 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord060Create = Omit<FintechRecord060, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord060Update = Partial<FintechRecord060Create>;

export interface FintechRecord061 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord061Create = Omit<FintechRecord061, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord061Update = Partial<FintechRecord061Create>;

export interface FintechRecord062 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord062Create = Omit<FintechRecord062, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord062Update = Partial<FintechRecord062Create>;

export interface FintechRecord063 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord063Create = Omit<FintechRecord063, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord063Update = Partial<FintechRecord063Create>;

export interface FintechRecord064 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord064Create = Omit<FintechRecord064, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord064Update = Partial<FintechRecord064Create>;

export interface FintechRecord065 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord065Create = Omit<FintechRecord065, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord065Update = Partial<FintechRecord065Create>;

export interface FintechRecord066 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord066Create = Omit<FintechRecord066, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord066Update = Partial<FintechRecord066Create>;

export interface FintechRecord067 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord067Create = Omit<FintechRecord067, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord067Update = Partial<FintechRecord067Create>;

export interface FintechRecord068 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord068Create = Omit<FintechRecord068, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord068Update = Partial<FintechRecord068Create>;

export interface FintechRecord069 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord069Create = Omit<FintechRecord069, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord069Update = Partial<FintechRecord069Create>;

export interface FintechRecord070 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord070Create = Omit<FintechRecord070, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord070Update = Partial<FintechRecord070Create>;

export interface FintechRecord071 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord071Create = Omit<FintechRecord071, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord071Update = Partial<FintechRecord071Create>;

export interface FintechRecord072 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord072Create = Omit<FintechRecord072, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord072Update = Partial<FintechRecord072Create>;

export interface FintechRecord073 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord073Create = Omit<FintechRecord073, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord073Update = Partial<FintechRecord073Create>;

export interface FintechRecord074 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord074Create = Omit<FintechRecord074, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord074Update = Partial<FintechRecord074Create>;

export interface FintechRecord075 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord075Create = Omit<FintechRecord075, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord075Update = Partial<FintechRecord075Create>;

export interface FintechRecord076 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord076Create = Omit<FintechRecord076, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord076Update = Partial<FintechRecord076Create>;

export interface FintechRecord077 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord077Create = Omit<FintechRecord077, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord077Update = Partial<FintechRecord077Create>;

export interface FintechRecord078 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord078Create = Omit<FintechRecord078, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord078Update = Partial<FintechRecord078Create>;

export interface FintechRecord079 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord079Create = Omit<FintechRecord079, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord079Update = Partial<FintechRecord079Create>;

export interface FintechRecord080 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord080Create = Omit<FintechRecord080, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord080Update = Partial<FintechRecord080Create>;

export interface FintechRecord081 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord081Create = Omit<FintechRecord081, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord081Update = Partial<FintechRecord081Create>;

export interface FintechRecord082 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord082Create = Omit<FintechRecord082, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord082Update = Partial<FintechRecord082Create>;

export interface FintechRecord083 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord083Create = Omit<FintechRecord083, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord083Update = Partial<FintechRecord083Create>;

export interface FintechRecord084 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord084Create = Omit<FintechRecord084, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord084Update = Partial<FintechRecord084Create>;

export interface FintechRecord085 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord085Create = Omit<FintechRecord085, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord085Update = Partial<FintechRecord085Create>;

export interface FintechRecord086 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord086Create = Omit<FintechRecord086, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord086Update = Partial<FintechRecord086Create>;

export interface FintechRecord087 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord087Create = Omit<FintechRecord087, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord087Update = Partial<FintechRecord087Create>;

export interface FintechRecord088 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord088Create = Omit<FintechRecord088, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord088Update = Partial<FintechRecord088Create>;

export interface FintechRecord089 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord089Create = Omit<FintechRecord089, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord089Update = Partial<FintechRecord089Create>;

export interface FintechRecord090 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord090Create = Omit<FintechRecord090, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord090Update = Partial<FintechRecord090Create>;

export interface FintechRecord091 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord091Create = Omit<FintechRecord091, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord091Update = Partial<FintechRecord091Create>;

export interface FintechRecord092 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord092Create = Omit<FintechRecord092, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord092Update = Partial<FintechRecord092Create>;

export interface FintechRecord093 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord093Create = Omit<FintechRecord093, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord093Update = Partial<FintechRecord093Create>;

export interface FintechRecord094 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord094Create = Omit<FintechRecord094, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord094Update = Partial<FintechRecord094Create>;

export interface FintechRecord095 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord095Create = Omit<FintechRecord095, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord095Update = Partial<FintechRecord095Create>;

export interface FintechRecord096 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord096Create = Omit<FintechRecord096, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord096Update = Partial<FintechRecord096Create>;

export interface FintechRecord097 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord097Create = Omit<FintechRecord097, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord097Update = Partial<FintechRecord097Create>;

export interface FintechRecord098 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord098Create = Omit<FintechRecord098, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord098Update = Partial<FintechRecord098Create>;

export interface FintechRecord099 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord099Create = Omit<FintechRecord099, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord099Update = Partial<FintechRecord099Create>;

export interface FintechRecord100 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord100Create = Omit<FintechRecord100, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord100Update = Partial<FintechRecord100Create>;

export interface FintechRecord101 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord101Create = Omit<FintechRecord101, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord101Update = Partial<FintechRecord101Create>;

export interface FintechRecord102 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord102Create = Omit<FintechRecord102, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord102Update = Partial<FintechRecord102Create>;

export interface FintechRecord103 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord103Create = Omit<FintechRecord103, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord103Update = Partial<FintechRecord103Create>;

export interface FintechRecord104 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord104Create = Omit<FintechRecord104, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord104Update = Partial<FintechRecord104Create>;

export interface FintechRecord105 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord105Create = Omit<FintechRecord105, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord105Update = Partial<FintechRecord105Create>;

export interface FintechRecord106 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord106Create = Omit<FintechRecord106, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord106Update = Partial<FintechRecord106Create>;

export interface FintechRecord107 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord107Create = Omit<FintechRecord107, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord107Update = Partial<FintechRecord107Create>;

export interface FintechRecord108 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord108Create = Omit<FintechRecord108, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord108Update = Partial<FintechRecord108Create>;

export interface FintechRecord109 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord109Create = Omit<FintechRecord109, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord109Update = Partial<FintechRecord109Create>;

export interface FintechRecord110 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord110Create = Omit<FintechRecord110, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord110Update = Partial<FintechRecord110Create>;

export interface FintechRecord111 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord111Create = Omit<FintechRecord111, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord111Update = Partial<FintechRecord111Create>;

export interface FintechRecord112 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord112Create = Omit<FintechRecord112, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord112Update = Partial<FintechRecord112Create>;

export interface FintechRecord113 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord113Create = Omit<FintechRecord113, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord113Update = Partial<FintechRecord113Create>;

export interface FintechRecord114 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord114Create = Omit<FintechRecord114, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord114Update = Partial<FintechRecord114Create>;

export interface FintechRecord115 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord115Create = Omit<FintechRecord115, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord115Update = Partial<FintechRecord115Create>;

export interface FintechRecord116 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord116Create = Omit<FintechRecord116, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord116Update = Partial<FintechRecord116Create>;

export interface FintechRecord117 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord117Create = Omit<FintechRecord117, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord117Update = Partial<FintechRecord117Create>;

export interface FintechRecord118 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord118Create = Omit<FintechRecord118, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord118Update = Partial<FintechRecord118Create>;

export interface FintechRecord119 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord119Create = Omit<FintechRecord119, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord119Update = Partial<FintechRecord119Create>;

export interface FintechRecord120 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord120Create = Omit<FintechRecord120, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord120Update = Partial<FintechRecord120Create>;

export interface FintechRecord121 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord121Create = Omit<FintechRecord121, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord121Update = Partial<FintechRecord121Create>;

export interface FintechRecord122 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord122Create = Omit<FintechRecord122, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord122Update = Partial<FintechRecord122Create>;

export interface FintechRecord123 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord123Create = Omit<FintechRecord123, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord123Update = Partial<FintechRecord123Create>;

export interface FintechRecord124 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord124Create = Omit<FintechRecord124, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord124Update = Partial<FintechRecord124Create>;

export interface FintechRecord125 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord125Create = Omit<FintechRecord125, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord125Update = Partial<FintechRecord125Create>;

export interface FintechRecord126 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord126Create = Omit<FintechRecord126, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord126Update = Partial<FintechRecord126Create>;

export interface FintechRecord127 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord127Create = Omit<FintechRecord127, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord127Update = Partial<FintechRecord127Create>;

export interface FintechRecord128 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord128Create = Omit<FintechRecord128, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord128Update = Partial<FintechRecord128Create>;

export interface FintechRecord129 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord129Create = Omit<FintechRecord129, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord129Update = Partial<FintechRecord129Create>;

export interface FintechRecord130 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord130Create = Omit<FintechRecord130, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord130Update = Partial<FintechRecord130Create>;

export interface FintechRecord131 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord131Create = Omit<FintechRecord131, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord131Update = Partial<FintechRecord131Create>;

export interface FintechRecord132 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord132Create = Omit<FintechRecord132, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord132Update = Partial<FintechRecord132Create>;

export interface FintechRecord133 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord133Create = Omit<FintechRecord133, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord133Update = Partial<FintechRecord133Create>;

export interface FintechRecord134 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord134Create = Omit<FintechRecord134, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord134Update = Partial<FintechRecord134Create>;

export interface FintechRecord135 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord135Create = Omit<FintechRecord135, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord135Update = Partial<FintechRecord135Create>;

export interface FintechRecord136 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord136Create = Omit<FintechRecord136, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord136Update = Partial<FintechRecord136Create>;

export interface FintechRecord137 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord137Create = Omit<FintechRecord137, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord137Update = Partial<FintechRecord137Create>;

export interface FintechRecord138 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord138Create = Omit<FintechRecord138, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord138Update = Partial<FintechRecord138Create>;

export interface FintechRecord139 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord139Create = Omit<FintechRecord139, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord139Update = Partial<FintechRecord139Create>;

export interface FintechRecord140 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord140Create = Omit<FintechRecord140, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord140Update = Partial<FintechRecord140Create>;

export interface FintechRecord141 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord141Create = Omit<FintechRecord141, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord141Update = Partial<FintechRecord141Create>;

export interface FintechRecord142 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord142Create = Omit<FintechRecord142, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord142Update = Partial<FintechRecord142Create>;

export interface FintechRecord143 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord143Create = Omit<FintechRecord143, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord143Update = Partial<FintechRecord143Create>;

export interface FintechRecord144 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord144Create = Omit<FintechRecord144, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord144Update = Partial<FintechRecord144Create>;

export interface FintechRecord145 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord145Create = Omit<FintechRecord145, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord145Update = Partial<FintechRecord145Create>;

export interface FintechRecord146 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord146Create = Omit<FintechRecord146, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord146Update = Partial<FintechRecord146Create>;

export interface FintechRecord147 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord147Create = Omit<FintechRecord147, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord147Update = Partial<FintechRecord147Create>;

export interface FintechRecord148 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord148Create = Omit<FintechRecord148, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord148Update = Partial<FintechRecord148Create>;

export interface FintechRecord149 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord149Create = Omit<FintechRecord149, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord149Update = Partial<FintechRecord149Create>;

export interface FintechRecord150 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord150Create = Omit<FintechRecord150, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord150Update = Partial<FintechRecord150Create>;

export interface FintechRecord151 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord151Create = Omit<FintechRecord151, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord151Update = Partial<FintechRecord151Create>;

export interface FintechRecord152 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord152Create = Omit<FintechRecord152, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord152Update = Partial<FintechRecord152Create>;

export interface FintechRecord153 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord153Create = Omit<FintechRecord153, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord153Update = Partial<FintechRecord153Create>;

export interface FintechRecord154 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord154Create = Omit<FintechRecord154, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord154Update = Partial<FintechRecord154Create>;

export interface FintechRecord155 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord155Create = Omit<FintechRecord155, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord155Update = Partial<FintechRecord155Create>;

export interface FintechRecord156 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord156Create = Omit<FintechRecord156, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord156Update = Partial<FintechRecord156Create>;

export interface FintechRecord157 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord157Create = Omit<FintechRecord157, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord157Update = Partial<FintechRecord157Create>;

export interface FintechRecord158 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord158Create = Omit<FintechRecord158, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord158Update = Partial<FintechRecord158Create>;

export interface FintechRecord159 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord159Create = Omit<FintechRecord159, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord159Update = Partial<FintechRecord159Create>;

export interface FintechRecord160 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord160Create = Omit<FintechRecord160, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord160Update = Partial<FintechRecord160Create>;

export interface FintechRecord161 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord161Create = Omit<FintechRecord161, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord161Update = Partial<FintechRecord161Create>;

export interface FintechRecord162 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord162Create = Omit<FintechRecord162, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord162Update = Partial<FintechRecord162Create>;

export interface FintechRecord163 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord163Create = Omit<FintechRecord163, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord163Update = Partial<FintechRecord163Create>;

export interface FintechRecord164 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord164Create = Omit<FintechRecord164, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord164Update = Partial<FintechRecord164Create>;

export interface FintechRecord165 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord165Create = Omit<FintechRecord165, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord165Update = Partial<FintechRecord165Create>;

export interface FintechRecord166 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord166Create = Omit<FintechRecord166, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord166Update = Partial<FintechRecord166Create>;

export interface FintechRecord167 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord167Create = Omit<FintechRecord167, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord167Update = Partial<FintechRecord167Create>;

export interface FintechRecord168 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord168Create = Omit<FintechRecord168, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord168Update = Partial<FintechRecord168Create>;

export interface FintechRecord169 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord169Create = Omit<FintechRecord169, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord169Update = Partial<FintechRecord169Create>;

export interface FintechRecord170 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord170Create = Omit<FintechRecord170, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord170Update = Partial<FintechRecord170Create>;

export interface FintechRecord171 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord171Create = Omit<FintechRecord171, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord171Update = Partial<FintechRecord171Create>;

export interface FintechRecord172 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord172Create = Omit<FintechRecord172, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord172Update = Partial<FintechRecord172Create>;

export interface FintechRecord173 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord173Create = Omit<FintechRecord173, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord173Update = Partial<FintechRecord173Create>;

export interface FintechRecord174 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord174Create = Omit<FintechRecord174, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord174Update = Partial<FintechRecord174Create>;

export interface FintechRecord175 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord175Create = Omit<FintechRecord175, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord175Update = Partial<FintechRecord175Create>;

export interface FintechRecord176 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord176Create = Omit<FintechRecord176, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord176Update = Partial<FintechRecord176Create>;

export interface FintechRecord177 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord177Create = Omit<FintechRecord177, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord177Update = Partial<FintechRecord177Create>;

export interface FintechRecord178 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord178Create = Omit<FintechRecord178, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord178Update = Partial<FintechRecord178Create>;

export interface FintechRecord179 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord179Create = Omit<FintechRecord179, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord179Update = Partial<FintechRecord179Create>;

export interface FintechRecord180 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord180Create = Omit<FintechRecord180, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord180Update = Partial<FintechRecord180Create>;

export interface FintechRecord181 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord181Create = Omit<FintechRecord181, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord181Update = Partial<FintechRecord181Create>;

export interface FintechRecord182 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord182Create = Omit<FintechRecord182, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord182Update = Partial<FintechRecord182Create>;

export interface FintechRecord183 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord183Create = Omit<FintechRecord183, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord183Update = Partial<FintechRecord183Create>;

export interface FintechRecord184 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord184Create = Omit<FintechRecord184, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord184Update = Partial<FintechRecord184Create>;

export interface FintechRecord185 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord185Create = Omit<FintechRecord185, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord185Update = Partial<FintechRecord185Create>;

export interface FintechRecord186 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord186Create = Omit<FintechRecord186, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord186Update = Partial<FintechRecord186Create>;

export interface FintechRecord187 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord187Create = Omit<FintechRecord187, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord187Update = Partial<FintechRecord187Create>;

export interface FintechRecord188 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord188Create = Omit<FintechRecord188, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord188Update = Partial<FintechRecord188Create>;

export interface FintechRecord189 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord189Create = Omit<FintechRecord189, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord189Update = Partial<FintechRecord189Create>;

export interface FintechRecord190 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord190Create = Omit<FintechRecord190, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord190Update = Partial<FintechRecord190Create>;

export interface FintechRecord191 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord191Create = Omit<FintechRecord191, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord191Update = Partial<FintechRecord191Create>;

export interface FintechRecord192 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord192Create = Omit<FintechRecord192, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord192Update = Partial<FintechRecord192Create>;

export interface FintechRecord193 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord193Create = Omit<FintechRecord193, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord193Update = Partial<FintechRecord193Create>;

export interface FintechRecord194 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord194Create = Omit<FintechRecord194, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord194Update = Partial<FintechRecord194Create>;

export interface FintechRecord195 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord195Create = Omit<FintechRecord195, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord195Update = Partial<FintechRecord195Create>;

export interface FintechRecord196 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord196Create = Omit<FintechRecord196, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord196Update = Partial<FintechRecord196Create>;

export interface FintechRecord197 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord197Create = Omit<FintechRecord197, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord197Update = Partial<FintechRecord197Create>;

export interface FintechRecord198 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord198Create = Omit<FintechRecord198, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord198Update = Partial<FintechRecord198Create>;

export interface FintechRecord199 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord199Create = Omit<FintechRecord199, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord199Update = Partial<FintechRecord199Create>;

export interface FintechRecord200 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord200Create = Omit<FintechRecord200, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord200Update = Partial<FintechRecord200Create>;

export interface FintechRecord201 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord201Create = Omit<FintechRecord201, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord201Update = Partial<FintechRecord201Create>;

export interface FintechRecord202 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord202Create = Omit<FintechRecord202, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord202Update = Partial<FintechRecord202Create>;

export interface FintechRecord203 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord203Create = Omit<FintechRecord203, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord203Update = Partial<FintechRecord203Create>;

export interface FintechRecord204 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord204Create = Omit<FintechRecord204, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord204Update = Partial<FintechRecord204Create>;

export interface FintechRecord205 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord205Create = Omit<FintechRecord205, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord205Update = Partial<FintechRecord205Create>;

export interface FintechRecord206 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord206Create = Omit<FintechRecord206, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord206Update = Partial<FintechRecord206Create>;

export interface FintechRecord207 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord207Create = Omit<FintechRecord207, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord207Update = Partial<FintechRecord207Create>;

export interface FintechRecord208 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord208Create = Omit<FintechRecord208, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord208Update = Partial<FintechRecord208Create>;

export interface FintechRecord209 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord209Create = Omit<FintechRecord209, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord209Update = Partial<FintechRecord209Create>;

export interface FintechRecord210 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord210Create = Omit<FintechRecord210, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord210Update = Partial<FintechRecord210Create>;

export interface FintechRecord211 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord211Create = Omit<FintechRecord211, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord211Update = Partial<FintechRecord211Create>;

export interface FintechRecord212 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord212Create = Omit<FintechRecord212, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord212Update = Partial<FintechRecord212Create>;

export interface FintechRecord213 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord213Create = Omit<FintechRecord213, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord213Update = Partial<FintechRecord213Create>;

export interface FintechRecord214 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord214Create = Omit<FintechRecord214, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord214Update = Partial<FintechRecord214Create>;

export interface FintechRecord215 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord215Create = Omit<FintechRecord215, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord215Update = Partial<FintechRecord215Create>;

export interface FintechRecord216 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord216Create = Omit<FintechRecord216, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord216Update = Partial<FintechRecord216Create>;

export interface FintechRecord217 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord217Create = Omit<FintechRecord217, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord217Update = Partial<FintechRecord217Create>;

export interface FintechRecord218 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord218Create = Omit<FintechRecord218, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord218Update = Partial<FintechRecord218Create>;

export interface FintechRecord219 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord219Create = Omit<FintechRecord219, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord219Update = Partial<FintechRecord219Create>;

export interface FintechRecord220 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord220Create = Omit<FintechRecord220, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord220Update = Partial<FintechRecord220Create>;

export interface FintechRecord221 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord221Create = Omit<FintechRecord221, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord221Update = Partial<FintechRecord221Create>;

export interface FintechRecord222 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord222Create = Omit<FintechRecord222, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord222Update = Partial<FintechRecord222Create>;

export interface FintechRecord223 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord223Create = Omit<FintechRecord223, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord223Update = Partial<FintechRecord223Create>;

export interface FintechRecord224 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord224Create = Omit<FintechRecord224, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord224Update = Partial<FintechRecord224Create>;

export interface FintechRecord225 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord225Create = Omit<FintechRecord225, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord225Update = Partial<FintechRecord225Create>;

export interface FintechRecord226 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord226Create = Omit<FintechRecord226, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord226Update = Partial<FintechRecord226Create>;

export interface FintechRecord227 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord227Create = Omit<FintechRecord227, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord227Update = Partial<FintechRecord227Create>;

export interface FintechRecord228 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord228Create = Omit<FintechRecord228, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord228Update = Partial<FintechRecord228Create>;

export interface FintechRecord229 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord229Create = Omit<FintechRecord229, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord229Update = Partial<FintechRecord229Create>;

export interface FintechRecord230 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord230Create = Omit<FintechRecord230, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord230Update = Partial<FintechRecord230Create>;

export interface FintechRecord231 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord231Create = Omit<FintechRecord231, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord231Update = Partial<FintechRecord231Create>;

export interface FintechRecord232 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord232Create = Omit<FintechRecord232, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord232Update = Partial<FintechRecord232Create>;

export interface FintechRecord233 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord233Create = Omit<FintechRecord233, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord233Update = Partial<FintechRecord233Create>;

export interface FintechRecord234 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord234Create = Omit<FintechRecord234, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord234Update = Partial<FintechRecord234Create>;

export interface FintechRecord235 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord235Create = Omit<FintechRecord235, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord235Update = Partial<FintechRecord235Create>;

export interface FintechRecord236 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord236Create = Omit<FintechRecord236, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord236Update = Partial<FintechRecord236Create>;

export interface FintechRecord237 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord237Create = Omit<FintechRecord237, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord237Update = Partial<FintechRecord237Create>;

export interface FintechRecord238 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord238Create = Omit<FintechRecord238, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord238Update = Partial<FintechRecord238Create>;

export interface FintechRecord239 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord239Create = Omit<FintechRecord239, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord239Update = Partial<FintechRecord239Create>;

export interface FintechRecord240 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord240Create = Omit<FintechRecord240, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord240Update = Partial<FintechRecord240Create>;

export interface FintechRecord241 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord241Create = Omit<FintechRecord241, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord241Update = Partial<FintechRecord241Create>;

export interface FintechRecord242 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord242Create = Omit<FintechRecord242, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord242Update = Partial<FintechRecord242Create>;

export interface FintechRecord243 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord243Create = Omit<FintechRecord243, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord243Update = Partial<FintechRecord243Create>;

export interface FintechRecord244 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord244Create = Omit<FintechRecord244, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord244Update = Partial<FintechRecord244Create>;

export interface FintechRecord245 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord245Create = Omit<FintechRecord245, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord245Update = Partial<FintechRecord245Create>;

export interface FintechRecord246 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord246Create = Omit<FintechRecord246, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord246Update = Partial<FintechRecord246Create>;

export interface FintechRecord247 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord247Create = Omit<FintechRecord247, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord247Update = Partial<FintechRecord247Create>;

export interface FintechRecord248 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord248Create = Omit<FintechRecord248, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord248Update = Partial<FintechRecord248Create>;

export interface FintechRecord249 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord249Create = Omit<FintechRecord249, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord249Update = Partial<FintechRecord249Create>;

export interface FintechRecord250 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord250Create = Omit<FintechRecord250, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord250Update = Partial<FintechRecord250Create>;

export interface FintechRecord251 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord251Create = Omit<FintechRecord251, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord251Update = Partial<FintechRecord251Create>;

export interface FintechRecord252 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord252Create = Omit<FintechRecord252, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord252Update = Partial<FintechRecord252Create>;

export interface FintechRecord253 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord253Create = Omit<FintechRecord253, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord253Update = Partial<FintechRecord253Create>;

export interface FintechRecord254 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord254Create = Omit<FintechRecord254, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord254Update = Partial<FintechRecord254Create>;

export interface FintechRecord255 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord255Create = Omit<FintechRecord255, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord255Update = Partial<FintechRecord255Create>;

export interface FintechRecord256 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord256Create = Omit<FintechRecord256, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord256Update = Partial<FintechRecord256Create>;

export interface FintechRecord257 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord257Create = Omit<FintechRecord257, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord257Update = Partial<FintechRecord257Create>;

export interface FintechRecord258 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord258Create = Omit<FintechRecord258, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord258Update = Partial<FintechRecord258Create>;

export interface FintechRecord259 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord259Create = Omit<FintechRecord259, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord259Update = Partial<FintechRecord259Create>;

export interface FintechRecord260 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord260Create = Omit<FintechRecord260, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord260Update = Partial<FintechRecord260Create>;

export interface FintechRecord261 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord261Create = Omit<FintechRecord261, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord261Update = Partial<FintechRecord261Create>;

export interface FintechRecord262 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord262Create = Omit<FintechRecord262, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord262Update = Partial<FintechRecord262Create>;

export interface FintechRecord263 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord263Create = Omit<FintechRecord263, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord263Update = Partial<FintechRecord263Create>;

export interface FintechRecord264 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord264Create = Omit<FintechRecord264, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord264Update = Partial<FintechRecord264Create>;

export interface FintechRecord265 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord265Create = Omit<FintechRecord265, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord265Update = Partial<FintechRecord265Create>;

export interface FintechRecord266 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord266Create = Omit<FintechRecord266, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord266Update = Partial<FintechRecord266Create>;

export interface FintechRecord267 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord267Create = Omit<FintechRecord267, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord267Update = Partial<FintechRecord267Create>;

export interface FintechRecord268 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord268Create = Omit<FintechRecord268, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord268Update = Partial<FintechRecord268Create>;

export interface FintechRecord269 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord269Create = Omit<FintechRecord269, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord269Update = Partial<FintechRecord269Create>;

export interface FintechRecord270 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord270Create = Omit<FintechRecord270, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord270Update = Partial<FintechRecord270Create>;

export interface FintechRecord271 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord271Create = Omit<FintechRecord271, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord271Update = Partial<FintechRecord271Create>;

export interface FintechRecord272 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord272Create = Omit<FintechRecord272, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord272Update = Partial<FintechRecord272Create>;

export interface FintechRecord273 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord273Create = Omit<FintechRecord273, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord273Update = Partial<FintechRecord273Create>;

export interface FintechRecord274 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord274Create = Omit<FintechRecord274, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord274Update = Partial<FintechRecord274Create>;

export interface FintechRecord275 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord275Create = Omit<FintechRecord275, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord275Update = Partial<FintechRecord275Create>;

export interface FintechRecord276 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord276Create = Omit<FintechRecord276, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord276Update = Partial<FintechRecord276Create>;

export interface FintechRecord277 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord277Create = Omit<FintechRecord277, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord277Update = Partial<FintechRecord277Create>;

export interface FintechRecord278 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord278Create = Omit<FintechRecord278, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord278Update = Partial<FintechRecord278Create>;

export interface FintechRecord279 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord279Create = Omit<FintechRecord279, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord279Update = Partial<FintechRecord279Create>;

export interface FintechRecord280 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord280Create = Omit<FintechRecord280, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord280Update = Partial<FintechRecord280Create>;

export interface FintechRecord281 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord281Create = Omit<FintechRecord281, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord281Update = Partial<FintechRecord281Create>;

export interface FintechRecord282 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord282Create = Omit<FintechRecord282, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord282Update = Partial<FintechRecord282Create>;

export interface FintechRecord283 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord283Create = Omit<FintechRecord283, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord283Update = Partial<FintechRecord283Create>;

export interface FintechRecord284 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord284Create = Omit<FintechRecord284, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord284Update = Partial<FintechRecord284Create>;

export interface FintechRecord285 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord285Create = Omit<FintechRecord285, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord285Update = Partial<FintechRecord285Create>;

export interface FintechRecord286 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord286Create = Omit<FintechRecord286, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord286Update = Partial<FintechRecord286Create>;

export interface FintechRecord287 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord287Create = Omit<FintechRecord287, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord287Update = Partial<FintechRecord287Create>;

export interface FintechRecord288 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord288Create = Omit<FintechRecord288, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord288Update = Partial<FintechRecord288Create>;

export interface FintechRecord289 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord289Create = Omit<FintechRecord289, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord289Update = Partial<FintechRecord289Create>;

export interface FintechRecord290 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord290Create = Omit<FintechRecord290, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord290Update = Partial<FintechRecord290Create>;

export interface FintechRecord291 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord291Create = Omit<FintechRecord291, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord291Update = Partial<FintechRecord291Create>;

export interface FintechRecord292 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord292Create = Omit<FintechRecord292, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord292Update = Partial<FintechRecord292Create>;

export interface FintechRecord293 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord293Create = Omit<FintechRecord293, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord293Update = Partial<FintechRecord293Create>;

export interface FintechRecord294 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord294Create = Omit<FintechRecord294, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord294Update = Partial<FintechRecord294Create>;

export interface FintechRecord295 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord295Create = Omit<FintechRecord295, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord295Update = Partial<FintechRecord295Create>;

export interface FintechRecord296 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord296Create = Omit<FintechRecord296, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord296Update = Partial<FintechRecord296Create>;

export interface FintechRecord297 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord297Create = Omit<FintechRecord297, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord297Update = Partial<FintechRecord297Create>;

export interface FintechRecord298 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord298Create = Omit<FintechRecord298, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord298Update = Partial<FintechRecord298Create>;

export interface FintechRecord299 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord299Create = Omit<FintechRecord299, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord299Update = Partial<FintechRecord299Create>;

export interface FintechRecord300 {
  id: string;
  code: string;
  name: string;
  description?: string;
  status: "active"|"inactive"|"pending"|"archived";
  priority: number;
  amount?: number;
  currency?: CurrencyCode;
  tags: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  version: number;
}
export type FintechRecord300Create = Omit<FintechRecord300, "id"|"createdAt"|"updatedAt"|"version">;
export type FintechRecord300Update = Partial<FintechRecord300Create>;
