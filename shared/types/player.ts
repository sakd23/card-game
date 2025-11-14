import {Card} from './card';

/**
 * TEAM POSITION
 * 
 * In our game, 4 players form 2 teams:
 * - Team A: Player 0 and Player 2 (North and South - sitting opposite)
 * - Team B: Player 1 and Player 3 (East and West - sitting opposite)
 */
export enum TeamPosition{
    TEAM_A='team_a',
    TEAM_B='team_b'
}
/**
 * PLAYER POSITION
 * 
 * Where the player sits at the table:
 * 
 *        North (0)
 *           |
 *   West(3) + East(1)
 *           |
 *        South(2)
 * 
 * Positions 0 & 2 are teammates (Team A)
 * Positions 1 & 3 are teammates (Team B)
 */
export type PlayerPosition=0|1|2|3;

/**
 * Player Interface
 */
export interface IPlayer {
    id:string;
    userId:string;
    team:TeamPosition;
    position:PlayerPosition;
    hand:Card[];
    isConnected:boolean;
    isReady:boolean;
}

/**
54 * Helper function to determine team based on position
55 * 
56 * Position 0 (North) → Team A
57 * Position 1 (East)  → Team B
58 * Position 2 (South) → Team A
59 * Position 3 (West)  → Team B
60 */

export function getTeamFromPosition(position:PlayerPosition):TeamPosition{
    let team;

    if(position%2==0)
    {
        team=TeamPosition.TEAM_A;
    }
    else
    {
        team=TeamPosition.TEAM_B;
    }

    return team;
}

export function getTeammatePosition(position:PlayerPosition):PlayerPosition{
   return ((position+2)%4) as PlayerPosition;
}