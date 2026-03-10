import { APIRequestContext } from '@playwright/test'
import { userData } from '../../Fixture/testData/userData'

export class PetStoreAPI {

  constructor(private request: APIRequestContext) {}
  async createUser(user: any) {

    const response = await this.request.post(
    'https://petstore.swagger.io/v2/user/createWithList',
    {
      data: userData,
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json',
        'api_key' : 'special-key'
      },
      timeout: 60000
    }
  )

  return response;
}

  async getUser(username: string) {

    const response = await this.request.get(
      `https://petstore.swagger.io/v2/user/${username}`
    )

    return response
  }

  async getSoldPets() {

    const response = await this.request.get(
      'https://petstore.swagger.io/v2/pet/findByStatus?status=sold'
    )

    return response
  }

}