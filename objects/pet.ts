export type PetStatus = 'available' | 'pending' | 'sold';

export interface Category {
    id: number;
    name: string;
}

export interface Tag {
    id: number;
    name: string;
}

/**
 * Pet resource as defined by the Swagger Petstore API.
 * See https://petstore.swagger.io/#/pet
 */
export interface Pet {
    id: number;
    category: Category;
    name: string;
    photoUrls: string[];
    tags: Tag[];
    status: PetStatus;
}
