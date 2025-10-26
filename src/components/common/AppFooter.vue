<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-title">TicketApp</h3>
          <p class="footer-description">Manage your tickets efficiently and effectively</p>
        </div>
        <div class="footer-section">
          <h4 class="footer-heading">Quick Links</h4>
          <nav class="footer-links">
            <router-link to="/" class="footer-link">Home</router-link>
            <router-link to="/auth/login" class="footer-link">Login</router-link>
            <router-link to="/auth/signup" class="footer-link">Sign Up</router-link>
          </nav>
        </div>
        <div class="footer-section">
          <h4 class="footer-heading">Contact</h4>
          <p class="footer-text">support@ticketapp.com</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} TicketApp. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.app-footer {
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  color: white;
  margin-top: auto;
}

.footer-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 3rem 2rem 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
}

.footer-description {
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.footer-heading {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-link:hover {
  color: white;
}

.footer-text {
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1.5rem;
  text-align: center;
}

.footer-bottom p {
  margin: 0;
  color: rgba(255, 255, 255, 0.8);
}

@media (max-width: 768px) {
  .footer-container {
    padding: 2rem 1rem 1rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
