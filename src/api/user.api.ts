import { UserFormValues } from "../interfaces/user-form-values.interface";
import { UserInterface } from "../interfaces/user.interface";

const BASE_API = process.env.REACT_APP_API_RANDOM_USERS;
const PARAM_NAT_API = process.env.REACT_APP_API_PARAM_NAT!;
const BASE_URL_BACKEND = process.env.REACT_APP_URL_BACKEND;



export async function getAllUsersRandomApi(results: number) {
  try {
    const url = `${BASE_API}` + "?" + new URLSearchParams({ results: results.toString(), nat: PARAM_NAT_API }).toString();

    const headers = { 
      method: "GET", 
      headers: {"Content-Type": "application/json"} 
    };

    const response = await fetch(url, headers);

    if (response.status !== 200) {
        throw new Error("Hubo un error en la consulta del api de usuarios aleatorios!");
    }
    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
}



export async function getAllUsersApi() {
  try {
    const url = `${BASE_URL_BACKEND}/api/v1/users`;

    const headers = { 
      method: "GET", 
      headers: {"Content-Type": "application/json"} 
    };

    const response = await fetch(url, headers);

    if (response.status !== 200) {
        throw new Error("Hubo un error en la consulta de usuarios!");
    }
    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
}



export async function postUserApi(formValue: UserFormValues) {
  try {
    const url = `${BASE_URL_BACKEND}/api/v1/users`;

    const params = {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(formValue),
    };

    const response = await fetch(url, params);

    if (response.status !== 200) {
      throw new Error(
        "Hubo un error al guardar el usuario!"
      );
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
}



export async function putUserApi(formValue: UserFormValues) {
  try {
    const url = `${BASE_URL_BACKEND}/api/v1/users/${formValue.uuid}`;

    const params = {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(formValue),
    };

    const response = await fetch(url, params);

    if (response.status !== 200) {
      throw new Error(
        "Hubo un error al editar el usuario!"
      );
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
}



export async function deleteUserApi(userId: string) {
  try {
    const url = `${BASE_URL_BACKEND}/api/v1/users/${userId}`;

    const params = {
      method: "DELETE",
      headers: {"Content-Type": "application/json"}
    };

    const response = await fetch(url, params);

    if (response.status !== 200) {
      throw new Error(
        "Hubo un error al eliminar el usuario!"
      );
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
}