export interface SolarReponse {
    id: number;
    temperature: number;
    solarPotentialKwhYear: number;
    estimatedSavingsUsdYear: number;
    co2ReductionTonsYear: number;
    creationDate: string;
    address: string;
}