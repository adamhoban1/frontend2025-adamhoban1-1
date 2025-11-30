export interface AuctionInterface {
        _id?: string;
        itemName: string;
        description: string;
        startingbid: number;
        currenthighestbid?: number;
        sellerId: string;
        highestBidderId?: string;
        enddate: Date;
        status: 'open' | 'closed';

}
