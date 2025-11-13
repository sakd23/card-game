/**
 * CARD TYPES - The Foundation
 * 
 * This file defines:
 * 1. What suits exist (Hearts, Diamonds, Clubs, Spades)
 * 2. What ranks exist (2-10, J, Q, K, A)
 * 3. What a card looks like
 * 4. How to compare card values
 */

// The 4 suits in a deck
export enum Suit {
  HEARTS = 'hearts',
  DIAMONDS = 'diamonds',
  CLUBS = 'clubs',
  SPADES = 'spades'
}

// The 13 ranks in each suit
export enum Rank {
  TWO = '2',
  THREE = '3',
  FOUR = '4',
  FIVE = '5',
  SIX = '6',
  SEVEN = '7',
  EIGHT = '8',
  NINE = '9',
  TEN = '10',
  JACK = 'J',
  QUEEN = 'Q',
  KING = 'K',
  ACE = 'A'
}

// A single card
export interface Card {
  suit: Suit;           // Which suit: hearts, diamonds, clubs, or spades
  rank: Rank;           // Which rank: 2-10, J, Q, K, A
  id: string;           // Unique identifier: "hearts-A", "clubs-5", etc.
}

// Numerical values for comparing cards
// Higher number = stronger card
export const RANK_VALUES: Record<Rank, number> = {
  [Rank.TWO]: 2,
  [Rank.THREE]: 3,
  [Rank.FOUR]: 4,
  [Rank.FIVE]: 5,
  [Rank.SIX]: 6,
  [Rank.SEVEN]: 7,
  [Rank.EIGHT]: 8,
  [Rank.NINE]: 9,
  [Rank.TEN]: 10,
  [Rank.JACK]: 11,
  [Rank.QUEEN]: 12,
  [Rank.KING]: 13,
  [Rank.ACE]: 14      // Ace is highest
};