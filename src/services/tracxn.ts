/**
 * Represents information about a funding round.
 */
export interface FundingRound {
  /**
   * The name of the company that received funding.
   */
  companyName: string;
  /**
   * The amount of funding received.
   */
  fundingAmount: number;
  /**
   * The date of the funding round.
   */
  fundingDate: string;
  /**
   * Investors.
   */
  investors: string[];
}

/**
 * Asynchronously retrieves the latest funding rounds from Tracxn.
 * Returns a list of the funding rounds
 * @returns A promise that resolves to a list of FundingRound objects.
 */
export async function getLatestFundingRounds(): Promise<FundingRound[]> {
  // TODO: Implement this by calling the Tracxn API.

  return [
    {
      companyName: 'Acme Corp',
      fundingAmount: 1000000,
      fundingDate: '2024-01-01',
      investors: ['Investor A', 'Investor B']
    },
  ];
}
