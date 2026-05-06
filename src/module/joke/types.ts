export interface User {
    id: number;
    gender: string;
    email: string;
    phone: string;
    cell: string;
    nat: string;
    name: {
        title: string;
        first: string;
        last: string;
    };
    location: {
        city: string;
        state: string;
        country: string;
    };
    picture: {
        large: string;
        medium: string;
        thumbnail: string;
    };
    dob: {
        age: number;
    };
}