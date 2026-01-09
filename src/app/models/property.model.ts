export interface Property {
    id: string;
    title?: string;
    sourceUrl?: string;
    address?: string;
    description?: string;
    price?: number;
    imageUrl?: string;
    userNotes?: string[];
    bedrooms?: number;
    bathrooms?: number;
    squareFootage?: number;
    yearBuilt?: number;
    propertyType?: string;
}