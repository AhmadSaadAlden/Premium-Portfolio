import { LoginInput } from "@/lib/validations/auth";
import { Lock, Mail } from "lucide-react";

export interface AuthFiledConfig {
    name : keyof LoginInput
    type : "text" | "email" | "password"
    icon : typeof Mail
}

export const getLoginFields = () : AuthFiledConfig[] => [
    {
        name : "email",
        type : "email",
        icon : Mail,
    },
    {
        name : "password",
        type : "password",
        icon : Lock,
    },
]