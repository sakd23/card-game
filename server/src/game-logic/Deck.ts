import { Card,Rank,Suit } from "../../../shared/types/card"; 

export class Deck{
    private cards: Card[];

    constructor() {
        this.cards=[];
        this.initialize
    }

    private initialize():void {
        const suits = Object.values(Suit);
        const ranks= Object.values(Rank);

        for(const suit of suits)
        {
            for(const rank of ranks)
            {
                this.cards.push({
                    suit:suit,
                    rank:rank,
                    id:`${suit}-${rank}`
                });
            }
        }
    }

    /**
     * SHUFFLE - Randomly shuffle the deck
     * 
     * Uses: Fisher-Yates algorithm (the best way to shuffle)
     * 
     * How it works:
     * 1. Start from the last card (index 51)
     * 2. Pick a random card from positions 0 to 51
     * 3. Swap them
     * 4. Move to card 50, pick random from 0 to 50, swap
     * 5. Continue until we reach the first card
     * 
     * Why this works: Each card has equal probability of ending up anywhere
     */

    shuffle(): void {
        for(let i=this.cards.length;i>0;i--)
        {
            let j=Math.floor(Math.random()*(i+1));

            [this.cards[i],this.cards[j]]=[this.cards[j],this.cards[i]]
        }
    }

    draw():Card | undefined {
       return this.cards.pop();
    }

    remaining():number{
        return this.cards.length;
    }

    reset():void {
        this.cards=[];
        this.initialize();
    }

    peek():Card[]{
        return [...this.cards];
    }
}