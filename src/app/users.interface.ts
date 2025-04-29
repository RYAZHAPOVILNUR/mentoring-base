export interface User {
    id: number;
    name: string;
    username?: string;
    email: string;
    address?: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
    }
    website: string;
    company: {
        name: string;
    }
}

export interface CreateUser {
    id: number;
    name: string;
    email: string;
    website: string;
    company: {
        name: string;
    }
}
