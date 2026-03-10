export class PetAnalyzer {

  constructor(private pets: { id: number, name: string }[]) {}

  countSameNames() {
    const counts: Record<string, number> = {}
    for (const pet of this.pets) {
      if (counts[pet.name]) {
        counts[pet.name]++
      } else {
        counts[pet.name] = 1
      }
    }
    return counts
  }

}