export interface DashboardTranslationDictionary {
    // sidebar
    overview: string
    projects: string
    skills: string
    logout: string
    dashboard: string
    welcome: string

    // profile
    profile: {
        title: string
        description: string
        emailLabel: string
        createdAtLabel: string
        accountType: string
        logout: string

         // profile (about me)
        aboutMe: {
            title: string
            description: string
            primaryEmailLabel: string
            placeholderEmail: string
            recoveryEmailLabel: string
            placeholderRecoveryEmail: string
            note: string
            btnSaveChange: string
        }
        // profile (password change)
        security: {
            title: string
            description: string
            currentPasswordLabel: string
            currentPasswordPlaceholder: string
            newPasswordLabel: string
            newPasswordPlaceholder: string
            confirmPasswordLabel: string
            confirmPasswordPlaceholder: string
            btnUpdatePassword: string
            mismatchError: string
            minLengthError: string
            successMessage: string
        }
    }

    // main content (overview)
    overviewTitle: string
    overviewDescription: string
    overviewOneCardTitle: string
    overviewOneCardContent: string
    overviewTwoCardTitle: string
    overviewTwoCardContent: string
    
    // main content (project)
    project: {
        projectTitle : string
        projectDescription : string
        addNewProject : string
        projectCardTitle : string
        projectCardDescription : string
        addProject : string       
        edit: string
        delete: string
        previous: string   
        next: string       
        pageOf: string

        //Add project
        add: {
            modalTitle: string
            modalDescription: string
            fieldTitle: string
            fieldTitlePlaceholder: string
            fieldDescription: string
            fieldDescriptionPlaceholder: string
            fieldImage: string
            fieldImagePlaceholder: string
            fieldTags: string
            fieldTagsPlaceholder: string
            fieldTagsHint: string
            fieldLiveUrl: string
            fieldLiveUrlPlaceholder: string
            fieldGithubUrl: string
            fieldGithubUrlPlaceholder: string
            fieldFeatured: string
            cancel: string
            saveProject: string
            saving: string
            requiredError: string
        },
        // udate project
         editModal: {
            modalEditTitle: string
            modalEditDescription: string
            saveProject: string
        }
    },

    // main content (skills)
    skill: {
        skillTitle: string
        skillDescription: string
        addNewSkill: string
        emptyTitle: string
        emptyDescription: string
        addSkill: string
        edit: string
        delete: string
        categories: {
            frontend: string
            stateAndLogic: string
            backend: string
            toolsAndWorkflow: string
        }
        form: {
            addTitle: string
            addDescription: string
            editTitle: string
            editDescription: string
            fieldName: string
            fieldNamePlaceholder: string
            fieldCategory: string
            fieldLevel: string
            cancel: string
            saveCreate: string
            saveUpdate: string
            saving: string
            requiredError: string
        }
    }
 
}

export const dashboardTranslations: Record<'ar' | 'en', DashboardTranslationDictionary> = {
    ar: {
        // sidebar
        overview: 'نظرة عامة',
        projects: 'إدارة المشاريع',
        skills: 'إدارة المهارات',
        logout: 'تسجيل الخروج',
        dashboard: 'لوحة التحكم',
        welcome: 'أهلاً بك مجدداً، المشرف',

        // profile
        profile: {
            title: 'الملف الشخصي',
            description: 'إدارة معلومات الحساب والإعدادات الشخصية',
            emailLabel: 'البريد الإلكتروني',
            createdAtLabel: 'تاريخ انضمام المشرف',
            accountType: 'مدير النظام (Admin)',
            logout: 'تسجيل الخروج',

             // profile (about me)
            aboutMe: {
                title: 'بيانات الحساب',
                description: 'إدارة معلومات الحساب الأساسية والبريد الإلكتروني للإدارة.',
                primaryEmailLabel: 'البريد اللإلكتروني الأساسي',
                placeholderEmail: 'admin@portfolio.com',
                recoveryEmailLabel: 'البريج الإلكتروني الاحتياطي',
                placeholderRecoveryEmail: 'ادخل بريد الاستعادة الاختياري',
                note: 'يُستخدم لاستعادة الحساب في حال فقدان كلمة المرور.',
                btnSaveChange: 'حفظ التغيرات'
            },

            // profile (security / password change)
            security: {
                title: 'تغيير كلمة السر',
                description: 'تحديث كلمة سر حساب المدير لضمان الأمان والوصول المحمي.',
                currentPasswordLabel: 'كلمة السر الحالية',
                currentPasswordPlaceholder: '••••••••',
                newPasswordLabel: 'كلمة السر الجديدة',
                newPasswordPlaceholder: '••••••••',
                confirmPasswordLabel: 'تأكيد كلمة السر الجديدة',
                confirmPasswordPlaceholder: '••••••••',
                btnUpdatePassword: 'تحديث كلمة السر',
                mismatchError: 'كلمة السر الجديدة وتأكيدها غير متطابقين',
                minLengthError: 'يجب أن تكون كلمة السر 6 أحرف على الأقل',
                successMessage: 'تم تحديث كلمة السر بنجاح'
            }
        },


        // main content (overview)
        overviewTitle: 'نظرة عامة',
        overviewDescription: 'أهلاً بك في لوحة تحكم معرض الأعمال. من هنا يمكنك إدارة مشاريعك ومهاراتك بكل سهولة.',
        overviewOneCardTitle: 'المشاريع الكلية',
        overviewOneCardContent: '5',
        overviewTwoCardTitle: 'المهارات المضافة',
        overviewTwoCardContent: '12',

        // main content (project)
        project: {
            projectTitle: 'إدارة المشاريع',
            projectDescription: 'عرض، إضافة، تعديل وحذف المشاريع المعروضة في معرض الأعمال',
            addNewProject: 'إضافة مشروع جديد',
            projectCardTitle: 'لا توجد مشاريع حالياً',
            projectCardDescription: 'ابدأ بإضافة أول مشروع ليظهر في المعرض الرئيسي',
            addProject: 'إضافة مشروع',
            edit: 'تعديل',
            delete: 'حذف',
            previous: 'السابق',
            next: 'التالي',
            pageOf: 'صفحة {current} من {total}',

            //Add Project
            add: {
                modalTitle: 'إضافة مشروع جديد',
                modalDescription: 'أدخل تفاصيل المشروع ليتم عرضه في معرض الأعمال',
                fieldTitle: 'عنوان المشروع *',
                fieldTitlePlaceholder: 'مثال: منصة التجارة الإلكترونية',
                fieldDescription: 'وصف المشروع *',
                fieldDescriptionPlaceholder: 'اكتب وصفاً مختصراً وواضحاً عن فكرة المشروع وتقنياته...',
                fieldImage: 'رابط صورة المشروع',
                fieldImagePlaceholder: "اضغط لاختيار صورة من جهازك",
                fieldTags: 'التقنيات المستخدمة (Tags)',
                fieldTagsPlaceholder: 'اكتب التقنية واضغط Enter (مثال: Next.js)',
                fieldTagsHint: 'اضغط Enter لإضافة كل تقنية كوسم مستقل',
                fieldLiveUrl: 'رابط المعاينة المباشرة (Live Demo)',
                fieldLiveUrlPlaceholder: 'https://example.com',
                fieldGithubUrl: 'رابط المستودع (GitHub)',
                fieldGithubUrlPlaceholder: 'https://github.com',
                fieldFeatured: 'عرض كمشروع مميز (Featured)',
                cancel: 'إلغاء',
                saveProject: 'حفظ المشروع',
                saving: 'جاري الحفظ...',
                requiredError: 'يرجى إدخال عنوان ووصف المشروع',
            },
            // Update Project
            editModal: {
                modalEditTitle: 'تعديل المشروع',
                modalEditDescription: 'قم بتعديل بيانات المشروع ثم احفظ التغييرات',
                saveProject: 'حفظ التعديلات',
            },
        },

        //main content (skill)
        skill: {
            skillTitle: 'إدارة المهارات',
            skillDescription: 'عرض، إضافة، تعديل وحذف المهارات حسب الفئة والمستوى',
            addNewSkill: 'إضافة مهارة جديدة',
            emptyTitle: 'لا توجد مهارات حالياً',
            emptyDescription: 'ابدأ بإضافة أول مهارة لتظهر في لوحة التحكم والصفحة الرئيسية',
            addSkill: 'إضافة مهارة',
            edit: 'تعديل',
            delete: 'حذف',
            categories: {
                frontend: 'تطوير الواجهات',
                stateAndLogic: 'إدارة الحالة والمعمارية',
                backend: 'الباك إند وقواعد البيانات',
                toolsAndWorkflow: 'الأدوات وبيئة العمل',
            },
            form: {
                addTitle: 'إضافة مهارة جديدة',
                addDescription: 'أدخل اسم المهارة والفئة والمستوى لحفظها',
                editTitle: 'تعديل المهارة',
                editDescription: 'عدّل بيانات المهارة ثم احفظ التغييرات',
                fieldName: 'اسم المهارة *',
                fieldNamePlaceholder: 'مثال: React أو Next.js',
                fieldCategory: 'الفئة *',
                fieldLevel: 'المستوى *',
                cancel: 'إلغاء',
                saveCreate: 'حفظ المهارة',
                saveUpdate: 'حفظ التعديلات',
                saving: 'جاري الحفظ...',
                requiredError: 'يرجى إدخال اسم المهارة وتحديد الفئة والمستوى',
            },
        }
    },

    en: {
        // sidebar
        overview: 'Overview',
        projects: 'Projects',
        skills: 'Skills',
        logout: 'Logout',
        dashboard: 'Dashboard',
        welcome: 'Welcome back, Admin',

        // profile
        profile: {
            title: 'My Profile',
            description: 'Manage your account information and personal settings',
            emailLabel: 'Email Address',
            createdAtLabel: 'Account Created Date',
            accountType: 'System Administrator',
            logout: 'Logout',

             // profile (about me)
            aboutMe: {
                title: 'Account Data',
                description: 'Manage core account information and administrator email.',
                primaryEmailLabel: 'Primary Email',
                placeholderEmail: 'admin@portfolio.com',
                recoveryEmailLabel: 'Recovery Email',
                placeholderRecoveryEmail: 'Enter recovery email',
                note: 'Used for account recovery in case of lost password.',
                btnSaveChange: 'Save Changes'
            },

            //profile (password change)
            security: {
                title: 'Change Password',
                description: 'Update the administrator account password to ensure security and protected access.',
                currentPasswordLabel: 'Current Password',
                currentPasswordPlaceholder: '••••••••',
                newPasswordLabel: 'New Password',
                newPasswordPlaceholder: '••••••••',
                confirmPasswordLabel: 'Confirm New Password',
                confirmPasswordPlaceholder: '••••••••',
                btnUpdatePassword: 'Update Password',
                mismatchError: 'The new password and confirmation do not match',
                minLengthError: 'Password must be at least 6 characters long',
                successMessage: 'Password updated successfully'
            }
        },
        
        // main content (overview)
        overviewTitle: 'Overview',
        overviewDescription: 'Welcome to the portfolio dashboard. From here you can easily manage your projects and skills.',
        overviewOneCardTitle: ' Total projects',
        overviewOneCardContent: '5',
        overviewTwoCardTitle: 'Added skills',
        overviewTwoCardContent: '12',

        // main content (project)
        project: {
            projectTitle: 'Project Management',
            projectDescription: 'View, add, edit, and delete projects displayed in the portfolio',
            addNewProject: 'Add New Project',
            projectCardTitle: 'No Projects Available Currently',
            projectCardDescription: 'Start by adding your first project to display it in the main portfolio',
            addProject: 'Add Project',
            edit: 'Edit',
            delete: 'Delete',
            previous: 'Previous',
            next: 'Next',
            pageOf: 'Page {current} of {total}',

            //Add project modal
            add: {
                modalTitle: 'Add New Project',
                modalDescription: 'Enter project details to display it in your portfolio',
                fieldTitle: 'Project Title *',
                fieldTitlePlaceholder: 'e.g., E-Commerce Platform',
                fieldDescription: 'Project Description *',
                fieldDescriptionPlaceholder: 'Write a clear, concise summary of the project and its stack...',
                fieldImage: 'Project Image URL',
                fieldImagePlaceholder: "Click to choose an image",
                fieldTags: 'Technologies Used (Tags)',
                fieldTagsPlaceholder: 'Type a technology and press Enter (e.g., Next.js)',
                fieldTagsHint: 'Press Enter to add each technology as a tag',
                fieldLiveUrl: 'Live Demo URL',
                fieldLiveUrlPlaceholder: 'https://example.com',
                fieldGithubUrl: 'GitHub Repository URL',
                fieldGithubUrlPlaceholder: 'https://github.com',
                fieldFeatured: 'Mark as Featured Project',
                cancel: 'Cancel',
                saveProject: 'Save Project',
                saving: 'Saving...',
                requiredError: 'Please enter both project title and description'
            },
            // Update Project
            editModal: {
                modalEditTitle: 'Edit Project',
                modalEditDescription: 'Update the project details and save your changes.',
                saveProject: 'Save Changes',
            },
        },

        //main content (skill)
        skill: {
            skillTitle: 'Skills Management',
            skillDescription: 'View, add, edit, and delete skills by category and level',
            addNewSkill: 'Add New Skill',
            emptyTitle: 'No Skills Available Yet',
            emptyDescription: 'Start by adding your first skill to display it in the dashboard and homepage',
            addSkill: 'Add Skill',
            edit: 'Edit',
            delete: 'Delete',
            categories: {
                frontend: 'Front-End Development',
                stateAndLogic: 'State & Architecture',
                backend: 'Backend & Databases',
                toolsAndWorkflow: 'Tools & Workflow',
            },
            form: {
                addTitle: 'Add New Skill',
                addDescription: 'Enter the skill name, category, and level to save it',
                editTitle: 'Edit Skill',
                editDescription: 'Update the skill details and save your changes',
                fieldName: 'Skill Name *',
                fieldNamePlaceholder: 'e.g., React or Next.js',
                fieldCategory: 'Category *',
                fieldLevel: 'Level *',
                cancel: 'Cancel',
                saveCreate: 'Save Skill',
                saveUpdate: 'Save Changes',
                saving: 'Saving...',
                requiredError: 'Please enter a skill name and select a category and level',
            },
        }
    },
}