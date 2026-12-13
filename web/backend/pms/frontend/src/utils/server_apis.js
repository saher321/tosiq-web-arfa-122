const BASE_URL = "http://localhost:3000/api/v1"

export const REGISTER_API           = BASE_URL + "/auth/register"
export const LOGIN_API              = BASE_URL + "/auth/login"
export const FORGOT_PASSWORD_API    = BASE_URL + "/auth/forgot-password"
export const RESET_PASSWORD_API     = BASE_URL + "/auth/reset-password"

// customer apis
export const CUSTOMERS_API          = BASE_URL + "/customers"
export const ADD_CUSTOMER_API       = BASE_URL + "/customers/add"
export const DEL_CUSTOMER_API       = BASE_URL + "/customers/delete"
export const EDT_CUSTOMER_API       = BASE_URL + "/customers/edit"
export const UPT_CUSTOMER_API       = BASE_URL + "/customers/update"

// project apis
export const C_NAMES_API            = BASE_URL + '/projects/customer-names'
export const PROJECTS_API           = BASE_URL + '/projects'
export const ADD_PROJECT_API        = BASE_URL + '/projects/add'
export const DEL_PROJECT_API        = BASE_URL + '/projects/delete'
export const EDIT_PROJECT_API       = BASE_URL + '/projects/edit'
export const UPDATE_PROJECT_API     = BASE_URL + '/projects/update'