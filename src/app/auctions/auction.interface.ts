export interface Auction {
        _id?: string;
        itemName: string;
        description: string;
        startingbid: number;
        currenthighestbid?: number;
        sellerId: string;
        highestBidderId?: string;
        enddate: Date;
        status: 'open' | 'closed';
        bids?: Bid[];

}

export interface Bid {
    userId?: string;
    amount: number;
    timestamp: Date;
}
