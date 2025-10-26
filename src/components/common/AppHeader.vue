<template>
  <header class="app-header">
    <div class="header-container">
      <router-link to="/" class="logo">
        <span class="logo-icon">🎫</span>
        <span class="logo-text">TicketApp</span>
      </router-link>
      
      <button 
        class="mobile-menu-toggle" 
        @click="mobileMenuOpen = !mobileMenuOpen"
        :aria-expanded="mobileMenuOpen"
        aria-label="Toggle navigation menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav :class="['nav-menu', { 'nav-menu-open': mobileMenuOpen }]">
        <template v-if="!isAuthenticated">
          <router-link to="/auth/login" class="nav-link" @click="mobileMenuOpen = false">Login</router-link>
          <router-link to="/auth/signup" class="nav-link nav-link-primary" @click="mobileMenuOpen = false">Get Started</router-link>
        </template>
        <template v-else>
          <router-link to="/dashboard" class="nav-link" @click="mobileMenuOpen = false">Dashboard</router-link>
          <router-link to="/tickets" class="nav-link" @click="mobileMenuOpen = false">Tickets</router-link>
          <button @click="handleLogout" class="nav-link nav-link-logout">Logout</button>
        </template>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated)

const handleLogout = () => {
  authStore.logout()
  mobileMenuOpen.value = false
  router.push('/')
}
</script>

<style scoped>
.app-header {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
  color: #2563eb;
  transition: transform 0.2s;
}

.logo:hover {
  transform: scale(1.05);
}

.logo-icon {
  font-size: 2rem;
}

.logo-text {
  font-size: 1.5rem;
}

.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.mobile-menu-toggle span {
  width: 25px;
  height: 3px;
  background: #333;
  border-radius: 2px;
  transition: all 0.3s;
}

.nav-menu {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-link {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.2s;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.nav-link:hover {
  background: #f3f4f6;
  color: #2563eb;
}

.nav-link-primary {
  background: #2563eb;
  color: white;
}

.nav-link-primary:hover {
  background: #1d4ed8;
  color: white;
}

.nav-link-logout {
  background: #ef4444;
  color: white;
}

.nav-link-logout:hover {
  background: #dc2626;
  color: white;
}

@media (max-width: 768px) {
  .header-container {
    padding: 1rem;
  }

  .mobile-menu-toggle {
    display: flex;
  }

  .nav-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .nav-menu-open {
    max-height: 300px;
  }

  .nav-link {
    width: 100%;
    text-align: center;
  }
}
</style>
