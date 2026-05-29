import type { RouteLocationNormalized } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";

export function authGuard(to: RouteLocationNormalized) {
    const authStore = useAuthStore()

    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        return '/login'
    }
}