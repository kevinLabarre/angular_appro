export interface IPokemonList {
  count: number,
  next: string | null,
  previous: string | null,
  results: Array<{ name: string, url: string }>
  // results: { name: string, url: string }[]
}
