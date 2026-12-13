import { create } from 'zustand';

export conts useAuthStore = create((set) => ({
    authUser: { name: "John", _id: 123, age: 25 },
    isLoading: false,
    login: () => {
        console.log("We just logged in");
        services({ isLoading: true });
    },
}))