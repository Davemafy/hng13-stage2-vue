<template>
  <div class="dashboard-page">
    <AppHeader />
    
    <main class="dashboard-main">
      <div class="dashboard-container">
        <div class="dashboard-header">
          <div>
            <h1 class="dashboard-title">Dashboard</h1>
            <p class="dashboard-welcome">Welcome back, {{ userName }}!</p>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon stat-icon-total">📊</div>
            <div class="stat-content">
              <div class="stat-label">Total Tickets</div>
              <div class="stat-value">{{ ticketStore.totalTickets }}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon stat-icon-open">📝</div>
            <div class="stat-content">
              <div class="stat-label">Open Tickets</div>
              <div class="stat-value">{{ ticketStore.openTickets }}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon stat-icon-progress">🔄</div>
            <div class="stat-content">
              <div class="stat-label">In Progress</div>
              <div class="stat-value">{{ ticketStore.inProgressTickets }}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon stat-icon-closed">✓</div>
            <div class="stat-content">
              <div class="stat-label">Closed Tickets</div>
              <div class="stat-value">{{ ticketStore.closedTickets }}</div>
            </div>
          </div>
        </div>

        <div class="action-section">
          <h2 class="section-title">Quick Actions</h2>
          <div class="action-cards">
            <router-link to="/tickets" class="action-card">
              <div class="action-icon">🎫</div>
              <h3 class="action-title">Manage Tickets</h3>
              <p class="action-description">View, create, edit, and delete tickets</p>
            </router-link>

            <div class="action-card action-card-info">
              <div class="action-icon">📈</div>
              <h3 class="action-title">Track Progress</h3>
              <p class="action-description">Monitor ticket status and resolution rates</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useTicketStore } from '../stores/tickets'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'

const authStore = useAuthStore()
const ticketStore = useTicketStore()

const userName = computed(() => authStore.user?.name || 'User')

onMounted(() => {
  ticketStore.initialize()
})
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f9fafb;
}

.dashboard-main {
  flex: 1;
  padding: 2rem 1rem;
}

.dashboard-container {
  max-width: 1440px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.dashboard-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
}

.dashboard-welcome {
  color: #6b7280;
  font-size: 1.1rem;
  margin: 0.5rem 0 0 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 1.75rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  display: flex;
  align-items: center;
  gap: 1.25rem;
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
}

.stat-icon-total {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.stat-icon-open {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.stat-icon-progress {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.stat-icon-closed {
  background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%);
}

.stat-content {
  flex: 1;
}

.stat-label {
  color: #6b7280;
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.stat-value {
  color: #1f2937;
  font-size: 2rem;
  font-weight: bold;
}

.action-section {
  margin-top: 3rem;
}

.section-title {
  font-size: 1.75rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 1.5rem 0;
}

.action-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.action-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  text-decoration: none;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.action-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
  border-color: #2563eb;
}

.action-card-info {
  cursor: default;
  opacity: 0.8;
}

.action-card-info:hover {
  border-color: transparent;
}

.action-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.action-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
}

.action-description {
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .dashboard-title {
    font-size: 2rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .action-cards {
    grid-template-columns: 1fr;
  }
}
</style>
