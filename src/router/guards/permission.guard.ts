import type { RouteLocationNormalized } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";

export function permissionGuard(to: RouteLocationNormalized) {
    const authStore = useAuthStore()
    const requiredRole  =  to.meta.role as string

    if (requiredRole && requiredRole !== authStore?.user?.role) {
        return '/403'
    }
}