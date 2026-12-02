export type MemberRole = 'CITIZEN' | 'MILITARY' | 'ADMIN';
export type PublicMemberType = 'CITIZEN' | 'MILITARY';
export type IdDocumentType = 'CNI' | 'PASSPORT' | 'CARTE_MILITAIRE';

export type LedgerTxType =
  | 'IDENTITY_VERIFICATION'
  | 'MILITARY_ENROLLMENT'
  | 'SPORT_REGISTRATION'
  | 'TRIBUNAL_REFERRAL'
  | 'DONATION'
  | 'VAULT_DOCUMENT';

export type SportCategory = 'COURSE' | 'RENFORCEMENT' | 'MARCHE' | 'COHESION';
export type SportEventStatus = 'OPEN' | 'FULL' | 'COMPLETED';

export type ChatRoomType = 'GENERAL' | 'GROUPE' | 'DEPARTEMENT' | 'REGIMENT' | 'THEMATIQUE';

export type TribunalCategory = 'DISCIPLINE' | 'ETHIQUE' | 'ATTEINTE_CIVILE' | 'MEDIATION' | 'AUTRE';
export type HearingStatus = 'DEPOSEE' | 'INSTRUCTION' | 'AUDIENCE_FIXEE' | 'DELIBERE' | 'CLOTUREE';

export type DonationType = 'PLATEFORME_FPN' | 'SOLIDARITE_UNITE';
export type PaymentProvider = 'STRIPE' | 'SOLIDARITE_DIRECTE';
export type PaymentStatus = 'VERIFIED' | 'PENDING';

export interface UserProfile {
  uid: string;
  email: string;
  role: MemberRole;
  biometricVerified: boolean;
  biometricCredentialId: string;
  idDocumentType: IdDocumentType;
  idDocumentHash: string;
  anonymousAlias: string;
  publicMemberHash: string;
  country: string;
  region: string;
  department: string;
  city: string;
  militaryClass: string;
  regiment: string;
  rankOrStatus: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PublicDirectoryMember {
  memberHash: string;
  ownerUid: string;
  anonymousAlias: string;
  memberType: PublicMemberType;
  country: string;
  region: string;
  department: string;
  city: string;
  militaryClass: string;
  regiment: string;
  biometricVerified: boolean;
  visibility: 'PUBLIC_DIRECTORY';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BlockchainLedgerBlock {
  blockId: string;
  ownerUid: string;
  txType: LedgerTxType;
  memberHash: string;
  previousHash: string;
  blockHash: string;
  payloadDigest: string;
  department: string;
  regiment: string;
  summary: string;
  visibility: 'PUBLIC_LEDGER';
  createdAt?: unknown;
}

export interface SportEvent {
  id: string;
  title: string;
  category: SportCategory;
  department: string;
  city: string;
  regiment: string;
  eventDate: string;
  location: string;
  description: string;
  maxParticipants: number;
  participantCount: number;
  creatorUid: string;
  creatorHash: string;
  creatorAlias: string;
  visibility: 'PUBLIC_EVENT';
  status: SportEventStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SportRegistration {
  uid: string;
  memberHash: string;
  anonymousAlias: string;
  biometricSignature: string;
  department: string;
  regiment: string;
  createdAt?: unknown;
}

export interface ChatRoom {
  id: string;
  name: string;
  roomType: ChatRoomType;
  department: string;
  regiment: string;
  topic: string;
  creatorUid: string;
  visibility: 'PUBLIC_ROOM';
  createdAt?: unknown;
}

export interface ChatMessage {
  id: string;
  senderUid: string;
  senderHash: string;
  senderAlias: string;
  senderRole: PublicMemberType;
  regiment: string;
  department: string;
  content: string;
  verifiedBiometric: boolean;
  createdAt?: unknown;
}

export interface PrivateChat {
  id: string;
  participant1Uid: string;
  participant2Uid: string;
  participantUids: [string, string];
  participant1Hash: string;
  participant2Hash: string;
  participant1Alias: string;
  participant2Alias: string;
  topic: string;
  creatorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PrivateChatMessage {
  id: string;
  senderUid: string;
  recipientUid: string;
  participantUids: [string, string];
  senderHash: string;
  senderAlias: string;
  senderRole: PublicMemberType;
  content: string;
  verifiedBiometric: boolean;
  createdAt?: unknown;
}

export interface TribunalReferral {
  id: string;
  docketNumber: string;
  shareCode: string;
  isShareable: boolean;
  department: string;
  regimentConcerned: string;
  category: TribunalCategory;
  subject: string;
  factsSummary: string;
  hearingStatus: HearingStatus;
  hearingDate: string;
  blockchainProofHash: string;
  authorUid: string;
  authorHash: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DonationRecord {
  id: string;
  donorUid: string;
  donorHash: string;
  donorAlias: string;
  donationType: DonationType;
  targetUnit: string;
  department: string;
  amountEur: number;
  paymentProvider: PaymentProvider;
  stripeSessionId: string;
  paymentStatus: PaymentStatus;
  message: string;
  blockchainHash: string;
  visibility: 'PUBLIC_DONATION';
  createdAt?: unknown;
}

export interface VaultFolder {
  id: string;
  folderCode: string;
  isShareable: boolean;
  department: string;
  regiment: string;
  encryptedMeta: string;
  saltB64: string;
  ivB64: string;
  integritySha256: string;
  ownerUid: string;
  ownerHash: string;
  ownerAlias: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface VaultDocument {
  id: string;
  docCode: string;
  folderId: string;
  isShareable: boolean;
  department: string;
  regiment: string;
  encryptedPayload: string;
  saltB64: string;
  ivB64: string;
  ciphertextSha256: string;
  ownerUid: string;
  ownerHash: string;
  ownerAlias: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DecryptedFolderMeta {
  name: string;
  description: string;
}

export interface DecryptedDocumentPayload {
  title: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  noteText: string;
  contentBase64: string;
}
