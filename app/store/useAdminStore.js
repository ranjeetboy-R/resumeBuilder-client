// import { create } from "zustand";
// import axios from "axios";
// import axiosInstance from "../axiosInstance";
// import toast from "react-hot-toast";

// const useAdminStore = create(
//     (set) => ({
//         admin: null,
//         users: null,
//         userById: null,
//         loading: false,

//         adminLogin: async (formData) => {
//             try {
//                 set({ loading: true })
//                 const { data } = await axios.post(`/api/admin/adminLogin`, formData, {
//                     withCredentials: true
//                 });
//                 set({ admin: data });

//                 if (data.success) {
//                     toast.success(data.message)
//                     return { success: true };
//                 }

//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//                 return { success: false };
//             }
//             finally{
//                 set({ loading: false })
//             }
//         },

//         logoutAdmin: async () => {
//             try {
//                 const { data } = await axios.post(`/api/logout`, {}, {
//                     withCredentials: true
//                 });

//                 if (data.success) {
//                     toast.success(data.message)
//                     return { success: true };
//                 }
//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//             }
//         },

//         setAdmin: async () => {
//             try {
//                 set({ loading: true })
//                 const { data } = await axiosInstance.get('/admin/get-admin');
//                 set({ admin: data, loading: false });

//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//                 set({ loading: false });
//             }
//         },

//         setUsers: async () => {
//             try {
//                 const { data } = await axiosInstance.get('/admin/get-users');
//                 set({ users: data });

//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//             }
//         },

//         getMsg: async () => {
//             try {
//                 const { data } = await axiosInstance.get('/admin/getMsg');
//                 if (data && data.success) {
//                     return data.message;
//                 }

//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//             }
//         },

//         readMsg: async (id) => {
//             try {
//                 const { data } = await axiosInstance.put(`/admin/read-msg/${id}`);
//                 if (data && data.success) {
//                     toast.success(data.message);
//                 }

//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//             }
//         },
        
//         setUserById: async (userId) => {
//             try {
//                 set({ loading: true })
//                 const { data } = await axiosInstance.get(`/admin/get-userById/${userId}`);
//                 set({ userById: data, loading: false });

//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//             }
//         },

//         activateUser: async (userId) => {
//             try {
//                 const { data } = await axiosInstance.post('/user/activate-user', {userId});
//                 if (data.success) {
//                     toast.success(data.message);
//                 }
        
//             } catch (error) {
//                 const msg = error.response?.data?.message || "Something went wrong";
//                 toast.error(msg);
//             }
//         },
//     })
// )

// export default useAdminStore;