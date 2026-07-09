import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Pet, PetStatus } from '@objects/pet';

/**
 * Page-Object-Model for the Petstore `/pet` endpoints.
 * Encapsulates the verb, path and payload of each call; callers assert on the
 * returned {@link APIResponse}.
 * See https://petstore.swagger.io/#/pet
 */
export class PetApi {
  constructor(private readonly request: APIRequestContext) {}

  /** POST /pet — add a new pet to the store. */
  create(pet: Pet): Promise<APIResponse> {
    return this.request.post('pet', { data: pet });
  }

  /** GET /pet/{petId} — find a pet by id. */
  getById(id: number): Promise<APIResponse> {
    return this.request.get(`pet/${id}`);
  }

  /** PUT /pet — update an existing pet. */
  update(pet: Pet): Promise<APIResponse> {
    return this.request.put('pet', { data: pet });
  }

  /** POST /pet — Updates a pet in the store with form data. */
  updateForm(pet: Pet, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.post(`pet/${pet.id}`, {
      data: `name=${pet.name}&status=${pet.status}`,
      headers: { ...headers },
    });
  }

  /** DELETE /pet/{petId} — remove a pet. */
  delete(id: number): Promise<APIResponse> {
    return this.request.delete(`pet/${id}`);
  }

  /** GET /pet/findByStatus — find pets by status. */
  findByStatus(status: PetStatus): Promise<APIResponse> {
    return this.request.get('pet/findByStatus', { params: { status } });
  }
}
