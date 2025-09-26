import { getAllUsersRandomApi, getAllUsersApi, postUserApi, putUserApi, deleteUserApi } from "../api/user.api";
import { UserFormValues } from "../interfaces/user-form-values.interface";




export function useUser() {

  const getAllUsersRandom = async (results: number) => {
    try {
      const response = await getAllUsersRandomApi(results);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const getAllUsers = async () => {
    try {
      const response = await getAllUsersApi();
      return response;
    } catch (error) {
      throw error;
    }
  };

  const postUser = async (formValue: UserFormValues) => {
    try {
      const response = await postUserApi(formValue);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const putUser = async (formValue: UserFormValues) => {
    try {
      const response = await putUserApi(formValue);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const deleteUser = async (userId: string) => {
    try {
      const response = await deleteUserApi(userId);
      return response;
    } catch (error) {
      throw error;
    }
  };



  return {
    getAllUsersRandom,
    getAllUsers,
    postUser,
    putUser,
    deleteUser
  }

}