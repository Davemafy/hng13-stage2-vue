import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthenticated: false
  }),

  actions: {
    initialize() {
      const session = localStorage.getItem('ticketapp_session')
      if (session) {
        try {
          const data = JSON.parse(session)
          this.user = data.user
          this.isAuthenticated = true
        } catch (error) {
          localStorage.removeItem('ticketapp_session')
        }
      }
    },

    login(email, password) {
      const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]')
      const user = users.find(u => u.email === email && u.password === password)
      
      if (user) {
        const sessionData = {
          user: { email: user.email, name: user.name },
          timestamp: Date.now()
        }
        localStorage.setItem('ticketapp_session', JSON.stringify(sessionData))
        this.user = sessionData.user
        this.isAuthenticated = true
        return { success: true }
      }
      
      return { success: false, message: 'Invalid email or password' }
    },

    signup(name, email, password) {
      const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]')
      
      if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already exists' }
      }

      const newUser = { name, email, password }
      users.push(newUser)
      localStorage.setItem('ticketapp_users', JSON.stringify(users))

      const sessionData = {
        user: { email: newUser.email, name: newUser.name },
        timestamp: Date.now()
      }
      localStorage.setItem('ticketapp_session', JSON.stringify(sessionData))
      this.user = sessionData.user
      this.isAuthenticated = true
      
      return { success: true }
    },

    logout() {
      localStorage.removeItem('ticketapp_session')
      this.user = null
      this.isAuthenticated = false
    }
  }
})
