



export interface ProductResponse {
    id:     string;
    name:   string;
    prices: Price[];
}

export interface Price {
    value:       number;
    unitMeasure: string;
}
