import { test, expect } from '@playwright/test'
import { PetStoreAPI } from '../../support/API/petstoreService'
import { userData } from '../../Fixture/testData/userData'
import { PetAnalyzer } from '../../utils/petNameCounter'

test('Create and retrieve user', async ({ request }) => {

  const api = new PetStoreAPI(request)
  const createResponse = await api.createUser(userData)
  expect(createResponse.ok()).toBeTruthy()
  const getResponse = await api.getUser(userData[0].username)
  const user = await getResponse.json()
  console.log("Retrieved user:", user)
})


test('Find sold pets and analyze names', async ({ request }) => {
  const api = new PetStoreAPI(request)
  const response = await api.getSoldPets()
  const pets = await response.json()
  const petList: { id: number, name: string }[] = []
  for (const pet of pets) {
    petList.push({
      id: pet.id,
      name: pet.name
    })

  }
  console.log("Sold pets:", petList)
  const analyzer = new PetAnalyzer(petList)
  const result = analyzer.countSameNames()
  console.log("Name counts:", result)
})