import {
  BigNumber,
  BigNumberish,
  ExternalProvider as EthersExternalProvider,
  JsonRpcFetchFunc,
  StaticJsonRpcProvider,
  Overrides,
  Web3Provider,
} from './ethers';

// ========================================= Ethers types ==========================================
export { TransactionResponse } from './ethers';
import { TransactionResponse } from './ethers';
export type ExternalProvider = EthersExternalProvider | JsonRpcFetchFunc;
export type EthersProvider = Web3Provider | StaticJsonRpcProvider;

// Transaction responses on L2s and other chains may have more fields than on L1.
export interface TransactionResponseExtended extends TransactionResponse {
  // Arbitrum fields.
  arbSubType?: number;
  arbType?: number;
  indexInParent?: number;
  l1BlockNumber?: number; // Also in Optimism.
  l1SequenceNumber?: string;
  parentRequestId?: string; // 32-byte hex string
  // Optimism fields.
  index?: number;
  l1Timestamp?: number;
  l1TxOrigin?: string | null;
  queueIndex?: number | null;
  queueOrigin?: string;
  rawTransaction?: string;
  transactionIndex?: number;
  // Placeholder for anything else
  [key: string]: any;
}

// ======================================= Umbra class types =======================================
/** Settings when instantiating an instance of the Umbra class */
export interface ChainConfig {
  /** Chain ID of the deployed contract */
  chainId: number;
  /** Address of the Umbra contract */
  umbraAddress: string;
  /** Address of the UmbraBatchSend contract, or null where it is not deployed */
  batchSendAddress: string | null;
  /** Block the Umbra contract was deployed at */
  startBlock: number;
  /** URL of the subgraph used to fetch Announcement events, or false to not use a subgraph */
  subgraphUrl: string | false;
}

// Used for passing around encrypted random number
export interface EncryptedPayload {
  ephemeralPublicKey: string; // compressed or uncompressed hex string with 0x prefix
  ciphertext: string; // hex string with 0x prefix
}

// Type for storing compressed public keys
export interface CompressedPublicKey {
  prefix: number;
  pubKeyXCoordinate: string; // has 0x prefix
}

/**
 * Overrides when sending funds: the ethers transaction overrides, plus how the recipient's public keys are found.
 * See {@link utils.lookupRecipient} for more information.
 */
export interface SendOverrides extends Overrides {
  /** When true, recover the recipient's public keys from a transaction they sent instead of reading the StealthKeyRegistry */
  advanced?: boolean;
  /** When true, the recipient identifier may be a public key */
  supportPubKey?: boolean;
  /** When true, the recipient identifier may be a transaction hash */
  supportTxHash?: boolean;
}

/** Overrides for the start and end block numbers to use when scanning for events */
export interface ScanOverrides {
  /** First block to scan, defaults to the block the Umbra contract was deployed at */
  startBlock?: number | string;
  /** Last block to scan, defaults to the latest block */
  endBlock?: number | string;
}

/** An Announcement event emitted by the Umbra contract */
export interface Announcement {
  /** Amount sent, in units of the token */
  amount: BigNumber;
  /** The random number, encrypted to the recipient's viewing public key */
  ciphertext: string;
  /** x-coordinate of the ephemeral public key used for the encryption */
  pkx: string;
  /** The stealth address that received the funds */
  receiver: string;
  /** Address of the token sent, or the ETH placeholder address */
  token: string;
}

/** An Announcement event with its block, sender, timestamp and transaction hash */
export interface AnnouncementDetail {
  /** Amount sent, in units of the token */
  amount: BigNumber;
  /** The random number, encrypted to the recipient's viewing public key */
  ciphertext: string;
  /** x-coordinate of the ephemeral public key used for the encryption */
  pkx: string;
  /** The stealth address that received the funds */
  receiver: string;
  /** Address of the token sent, or the ETH placeholder address */
  token: string;
  /** Block number of the announcement */
  block: string;
  /** Address that sent the transaction */
  from: string;
  /** Timestamp of the block */
  timestamp: string;
  /** Hash of the transaction */
  txHash: string;
}

// Modified announcement data received from subgraph queries
export interface SubgraphAnnouncement {
  amount: string;
  block: string;
  ciphertext: string;
  from: string;
  id: string; // the subgraph uses an ID of `timestamp-logIndex`
  pkx: string;
  receiver: string;
  timestamp: string;
  token: string;
  txHash: string;
}

/** An Announcement event from Umbra where the recipient is the specified user, with the decrypted random number */
export interface UserAnnouncement {
  /** Amount sent, in units of the token */
  amount: BigNumber;
  /** Sender address */
  from: string;
  /** Always false when returned by `Umbra.scan`: the caller checks whether the funds were withdrawn */
  isWithdrawn: boolean;
  /** The decrypted random number, which gives the stealth private key together with the spending private key */
  randomNumber: string;
  /** The stealth address that received the funds */
  receiver: string;
  /** Timestamp of the block */
  timestamp: string;
  /** Token address */
  token: string;
  /** Hash of the transaction */
  txHash: string;
}

// StealthKeyChanged event data received from subgraph queries
export interface SubgraphStealthKeyChangedEvent {
  block: string;
  from: string;
  id: string; // the subgraph uses an ID of `timestamp-logIndex`
  registrant: string;
  spendingPubKeyPrefix: BigNumber;
  spendingPubKey: BigNumber;
  timestamp: string;
  txHash: string;
  viewingPubKeyPrefix: BigNumber;
  viewingPubKey: BigNumber;
}

/** One payment in a batch send: the token, the amount and the recipient identifier */
export interface SendBatch {
  /** Address of the token to send, or the ETH placeholder address */
  token: string;
  /** Amount to send, in units of that token */
  amount: BigNumberish;
  /** Identifier of the recipient, e.g. their ENS name or address */
  address: string;
}

export interface SendData {
  receiver: string;
  tokenAddr: string;
  amount: BigNumberish;
  pkx: string;
  ciphertext: string;
}

export type GraphFilterOverride = {
  startBlock?: number | string;
  endBlock?: number | string;
  registrant?: string;
};
