export const governanceChartHref = '/about#governance';

export function isGovernanceChartEnabled(): boolean {
  return process.env.NEXT_PUBLIC_SHOW_GOVERNANCE_CHART === 'true';
}
