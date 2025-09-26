
export interface UserInterface {
    gender:     Gender;
    name:       NameClass;
    location:   Location;
    email:      string;
    login:      Login;
    dob:        Dob;
    registered: Dob;
    phone:      string;
    cell:       string;
    id:         ID;
    picture:    Picture;
    nat:        Nat;
}

export interface Dob {
    date: Date;
    age:  number;
}

export enum Gender {
    Female = "female",
    Male = "male",
}

export interface ID {
    name:  NameEnum;
    value: string;
}

export enum NameEnum {
    Ssn = "SSN",
}

export interface Location {
    street:      Street;
    city:        string;
    state:       string;
    country:     Country;
    postcode:    number;
    coordinates: Coordinates;
    timezone:    Timezone;
}

export interface Coordinates {
    latitude:  string;
    longitude: string;
}

export enum Country {
    UnitedStates = "United States",
}

export interface Street {
    number: number;
    name:   string;
}

export interface Timezone {
    offset:      string;
    description: string;
}

export interface Login {
    uuid:     string;
    username: string;
    password: string;
    salt:     string;
    md5:      string;
    sha1:     string;
    sha256:   string;
}

export interface NameClass {
    title: Title;
    first: string;
    last:  string;
}

export enum Title {
    MS = "Ms",
    Mr = "Mr",
    Mrs = "Mrs",
}

export enum Nat {
    Us = "US",
}

export interface Picture {
    large:     string;
    medium:    string;
    thumbnail: string;
}
