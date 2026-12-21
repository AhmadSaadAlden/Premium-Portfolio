import { LucideIcon, Mail, Shield } from "lucide-react";

export interface ProfileFieldsConfig {
    name : "email" | "recoveryEmail"
    type : string
    labelKey : "primaryEmailLabel" | "recoveryEmailLabel"
    placeholderKey : 'placeholderEmail' | 'placeholderRecoveryEmail'
    icon : LucideIcon
    required? : boolean
    hintKey? : 'note'
}

export const getProfileFields = () : ProfileFieldsConfig[] => [
    {
        name : "email",
        type : "email",
        labelKey : "primaryEmailLabel",
        placeholderKey : "placeholderEmail",
        icon : Mail,
        required : true
    },
    {
        name : "recoveryEmail",
        type : "email",
        labelKey : "recoveryEmailLabel",
        placeholderKey : "placeholderRecoveryEmail",
        icon : Shield,
        hintKey : "note",
    },
]