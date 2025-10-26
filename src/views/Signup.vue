<template>
  <div class="auth-page">
    <AppHeader />
    
    <main class="auth-main">
      <div class="auth-container">
        <div class="auth-card">
          <h1 class="auth-title">Create Your Account</h1>
          <p class="auth-subtitle">Sign up to start managing your tickets</p>

          <form @submit.prevent="handleSignup" class="auth-form" novalidate>
            <div class="form-group">
              <label for="name" class="form-label">Full Name</label>
              <input
                id="name"
                v-model="formData.name"
                type="text"
                class="form-input"
                :class="{ 'form-input-error': errors.name }"
                @blur="validateName"
                @input="errors.name = ''"
                required
              />
              <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
            </div>

            <div class="form-group">
              <label for="email" class="form-label">Email</label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                class="form-input"
                :class="{ 'form-input-error': errors.email }"
                @blur="validateEmail"
                @input="errors.email = ''"
                required
              />
              <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
            </div>

            <div class="form-group">
              <label for="password" class="form-label">Password</label>
              <input
                id="password"
                v-model="formData.password"
                type="password"
                class="form-input"
                :class="{ 'form-input-error': errors.password }"
                @blur="validatePassword"
                @input="errors.password = ''"
                required
              />
              <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
            </div>

            <div class="form-group">
              <label for="confirmPassword" class="form-label">Confirm Password</label>
              <input
                id="confirmPassword"
                v-model="formData.confirmPassword"
                type="password"
                class="form-input"
                :class="{ 'form-input-error': errors.confirmPassword }"
                @blur="validateConfirmPassword"
                @input="errors.confirmPassword = ''"
                required
              />
              <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
            </div>

            <button type="submit" class="btn btn-primary btn-full" :disabled="isLoading">
              {{ isLoading ? 'Creating Account...' : 'Sign Up' }}
            </button>
          </form>

          <p class="auth-switch">
            Already have an account? 
            <router-link to="/auth/login" class="auth-link">Login</router-link>
          </p>
        </div>
      </div>
    </main>

    <AppFooter />

    <Toast 
      :show="toast.show" 
      :message="toast.message" 
      :type="toast.type"
      @close="toast.show = false"
    />
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import Toast from '../components/common/Toast.vue'

const router = useRouter()
const authStore = useAuthStore()

const formData = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const toast = reactive({
  show: false,
  message: '',
  type: 'info'
})

const isLoading = ref(false)

const validateName = () => {
  if (!formData.name.trim()) {
    errors.name = 'Name is required'
    return false
  }
  if (formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
    return false
  }
  errors.name = ''
  return true
}

const validateEmail = () => {
  if (!formData.email.trim()) {
    errors.email = 'Email is required'
    return false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address'
    return false
  }
  errors.email = ''
  return true
}

const validatePassword = () => {
  if (!formData.password) {
    errors.password = 'Password is required'
    return false
  }
  if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    return false
  }
  errors.password = ''
  return true
}

const validateConfirmPassword = () => {
  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
    return false
  }
  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
    return false
  }
  errors.confirmPassword = ''
  return true
}

const handleSignup = () => {
  const isNameValid = validateName()
  const isEmailValid = validateEmail()
  const isPasswordValid = validatePassword()
  const isConfirmPasswordValid = validateConfirmPassword()

  if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
    showToast('Please fix the errors before submitting', 'error')
    return
  }

  isLoading.value = true

  setTimeout(() => {
    const result = authStore.signup(formData.name, formData.email, formData.password)
    isLoading.value = false

    if (result.success) {
      showToast('Account created successfully!', 'success')
      setTimeout(() => {
        router.push('/dashboard')
      }, 500)
    } else {
      showToast(result.message || 'Signup failed', 'error')
    }
  }, 300)
}

const showToast = (message, type = 'info') => {
  toast.message = message
  toast.type = type
  toast.show = true
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.auth-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
}

.auth-container {
  width: 100%;
  max-width: 480px;
}

.auth-card {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.auth-title {
  font-size: 2rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
  text-align: center;
}

.auth-subtitle {
  color: #6b7280;
  text-align: center;
  margin: 0 0 2rem 0;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 500;
  color: #374151;
  font-size: 0.95rem;
}

.form-input {
  padding: 0.75rem;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.form-input-error {
  border-color: #ef4444;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: -0.25rem;
}

.btn {
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-full {
  width: 100%;
}

.auth-switch {
  text-align: center;
  color: #6b7280;
  margin: 1.5rem 0 0 0;
}

.auth-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}

.auth-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }

  .auth-title {
    font-size: 1.75rem;
  }
}
</style>
