export interface AuthUser {
  id: string
  email: string
  name: string
  role: "customer" | "provider" | "admin"
  avatar?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  userType: "customer" | "provider"
}

// Mock authentication functions
export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: AuthUser; token: string }> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock successful login
    const user: AuthUser = {
      id: "1",
      email: credentials.email,
      name: "John Doe",
      role: "customer",
      avatar: "/placeholder.svg",
    }

    const token = "mock_jwt_token_" + Date.now()

    // Store token in localStorage (in real app, use secure storage)
    localStorage.setItem("auth_token", token)
    localStorage.setItem("auth_user", JSON.stringify(user))

    return { user, token }
  },

  async register(data: RegisterData): Promise<{ user: AuthUser; token: string }> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock successful registration
    const user: AuthUser = {
      id: Date.now().toString(),
      email: data.email,
      name: data.name,
      role: data.userType,
    }

    const token = "mock_jwt_token_" + Date.now()

    // Store token in localStorage
    localStorage.setItem("auth_token", token)
    localStorage.setItem("auth_user", JSON.stringify(user))

    return { user, token }
  },

  async logout(): Promise<void> {
    // Clear stored auth data
    localStorage.removeItem("auth_token")
    localStorage.removeItem("auth_user")
  },

  getCurrentUser(): AuthUser | null {
    try {
      const userStr = localStorage.getItem("auth_user")
      return userStr ? JSON.parse(userStr) : null
    } catch {
      return null
    }
  },

  getToken(): string | null {
    return localStorage.getItem("auth_token")
  },

  isAuthenticated(): boolean {
    return !!this.getToken()
  },
}
