import { KeyRound, Lock, LucideIcon, ShieldLock } from "lucide-react";

export interface PasswordFieldConfig {
    labelKey: "currentPasswordLabel" | "newPasswordLabel" | "confirmPasswordLabel",
    type: string,
    name: "currentPassword" | "newPassword" | "confirmPassword",
    placeholderKey: "currentPasswordPlaceholder" | "newPasswordPlaceholder" | "confirmPasswordPlaceholder",
    icon: LucideIcon,
}
export const getPasswordFields = () : PasswordFieldConfig[] => [
    {
        labelKey: "currentPasswordLabel",
        type: "password",
        name: "currentPassword",
        placeholderKey: "currentPasswordPlaceholder",
        icon: KeyRound,
    },
    {
        labelKey: "newPasswordLabel",
        type: "password",
        name: "newPassword",
        placeholderKey: "newPasswordPlaceholder",
        icon: Lock,
    },
    {
        labelKey: "confirmPasswordLabel",
        type: "password",
        name: "confirmPassword",
        placeholderKey: "confirmPasswordPlaceholder",
        icon: ShieldLock,
    },
]