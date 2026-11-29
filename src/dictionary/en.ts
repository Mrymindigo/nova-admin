
export type Dictionary = typeof en;

export const en = {
    
    notFound: {
        title: 'Page not found',
        message: 'The page you are looking for does not exist or has been moved.',
        back: 'Back to products',
    },
    common: {
        save: 'Save',
        cancel: 'Cancel',
        search: 'Search',
        loading: 'Loading...',
        retry: 'Try again',
        actions: 'Actions',
        error: 'Something went wrong',
        close: 'Close',
        delete: 'Delete',
        deleting: 'Deleting...',
    },
    auth: {
        title: 'Admin Panel',
        username: 'Username',
        password: 'Password',
        usernamePlaceholder: 'Enter your username',
        passwordPlaceholder: 'Enter your password',
        login: 'Login',
        loggingIn: 'Logging in...',
        logout: 'Logout',
        invalidCredentials: 'Invalid username or password',
        networkError: 'Cannot reach the server. Check your connection.',
        genericError: 'Something went wrong. Please try again.',
    },
    nav: {
        dashboard: 'Dashboard',
        products: 'Products',
        users: 'Users',
        settings: 'Settings',
        closeMenu: 'Close menu',
    },
    products: {
        title: 'Products',
        add: 'Add product',
        searchPlaceholder: 'Search products...',
        empty: 'No products found',
        noResults: 'No products match your search',
        columns: {
            image: 'Image',
            title: 'Title',
            price: 'Price',
            category: 'Category',
            actions: 'Actions',
        },
        actions: { view: 'View', edit: 'Edit', delete: 'Delete' },
        details: {
            description: 'Description',
            category: 'Category',
            price: 'Price',
            rating: 'Rating',
        },
        deleteConfirm: {
            title: 'Delete product',
            message: 'Are you sure you want to delete "{{title}}"?',
            error: 'Could not delete the product. Please try again.',
        },
        addButton: 'Add product',
        form: {
            title: 'Add product',
            fields: {
                title: 'Title',
                description: 'Description',
                price: 'Price (USD)',
                category: 'Category',
                image: 'Image URL',
            },
            placeholders: {
                title: 'e.g. Casual sneakers',
                description: 'Short product description',
                price: 'e.g. 49.99',
                image: 'https://example.com/image.jpg',
            },
            selectCategory: 'Select category',
            submit: 'Save product',
            submitting: 'Saving...',
            success: 'Product added successfully',
            error: 'Could not add the product. Please try again.',
            categoriesError: 'Could not load categories.',
        },
    },
    settings: {
        lightMode: 'Light mode',
        darkMode: 'Dark mode',
        language: 'Language',
        languageNames: { fa: 'FA', en: 'EN' },
        title: 'Settings',
        appearanceTitle: 'Appearance',
        appearanceHint: 'Choose a light or dark look for the panel.',
        languageTitle: 'Language',
        languageHint: 'Choose the language of the panel.',
        languageFull: { fa: 'فارسی', en: 'English' },
    },
    validation: {
        required: 'This field is required',
        invalidEmail: 'Invalid email address',
        minLength: 'Must be at least {{min}} characters',
        invalidNumber: 'Enter a valid number',
        positive: 'Must be greater than zero',
        invalidUrl: 'Enter a valid URL',
        invalidPhone: 'Enter a valid phone number',
    },
    pagination: {
        previous: 'Previous page',
        next: 'Next page',
        page: 'Page',
    },
    categories: {
        "men's clothing": "Men's clothing",
        "women's clothing": "Women's clothing",
        jewelery: 'Jewelry',
        electronics: 'Electronics',
    },


    users: {
        title: 'Users',
        searchPlaceholder: 'Search users...',
        empty: 'No users found',
        noResults: 'No users match your search',
        columns: {
            name: 'Name',
            username: 'Username',
            email: 'Email',
            phone: 'Phone',
        },
        add: 'Add user',
        form: {
            title: 'Add user',
            fields: {
                firstname: 'First name',
                lastname: 'Last name',
                username: 'Username',
                email: 'Email',
                password: 'Password',
                phone: 'Phone',
            },
            placeholders: {
                firstname: 'e.g. John',
                lastname: 'e.g. Doe',
                username: 'e.g. johnd',
                email: 'name@example.com',
                password: 'At least 6 characters',
                phone: 'e.g. 09121234567',
            },
            submit: 'Save user',
            submitting: 'Saving...',
            success: 'User added successfully',
            error: 'Could not add the user. Please try again.',
        },

    },

    profile: {
        name: 'System Admin',
    }
    // en.ts

}
