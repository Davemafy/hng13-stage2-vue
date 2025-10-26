<template>
  <div class="landing-page">
    <AppHeader />
    
    <main>
      <section class="hero">
        <svg class="wave-background" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <path 
            fill="url(#gradient)" 
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#2563eb;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#1e3a8a;stop-opacity:1" />
            </linearGradient>
          </defs>
        </svg>
        
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
        
        <div class="hero-content">
          <h1 class="hero-title">Welcome to TicketApp</h1>
          <p class="hero-description">
            Streamline your workflow with our powerful ticket management system. 
            Track, manage, and resolve tickets efficiently.
          </p>
          <div class="hero-actions">
            <router-link to="/auth/signup" class="btn btn-primary">Get Started</router-link>
            <router-link to="/auth/login" class="btn btn-secondary">Login</router-link>
          </div>
        </div>
      </section>

      <section class="features">
        <div class="features-container">
          <h2 class="section-title">Key Features</h2>
          <div class="features-grid">
            <div class="feature-box">
              <div class="feature-icon">📝</div>
              <h3 class="feature-title">Easy Ticket Creation</h3>
              <p class="feature-description">
                Create and manage tickets with a simple, intuitive interface. Track all your tasks in one place.
              </p>
            </div>
            
            <div class="feature-box">
              <div class="feature-icon">📊</div>
              <h3 class="feature-title">Real-time Dashboard</h3>
              <p class="feature-description">
                Monitor your ticket status with live statistics and insights. Stay on top of your workflow.
              </p>
            </div>
            
            <div class="feature-box">
              <div class="feature-icon">🔄</div>
              <h3 class="feature-title">Status Tracking</h3>
              <p class="feature-description">
                Track tickets through open, in-progress, and closed states. Visual indicators keep you informed.
              </p>
            </div>
            
            <div class="feature-box">
              <div class="feature-icon">🔒</div>
              <h3 class="feature-title">Secure Access</h3>
              <p class="feature-description">
                Your data is protected with secure authentication. Control who has access to your tickets.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
</script>

<style scoped>
.landing-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.hero {
  position: relative;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
}

.wave-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  z-index: 2;
}

.circle-1 {
  width: 300px;
  height: 300px;
  top: -100px;
  right: 10%;
  animation: float 6s ease-in-out infinite;
}

.circle-2 {
  width: 200px;
  height: 200px;
  bottom: -50px;
  left: 5%;
  animation: float 8s ease-in-out infinite reverse;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.hero-content {
  position: relative;
  z-index: 3;
  text-align: center;
  color: white;
  max-width: 800px;
  padding: 2rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  margin: 0 0 1rem 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.hero-description {
  font-size: 1.25rem;
  margin: 0 0 2rem 0;
  opacity: 0.95;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 0.875rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s;
  border: 2px solid transparent;
  cursor: pointer;
}

.btn-primary {
  background: white;
  color: #2563eb;
}

.btn-primary:hover {
  background: #f3f4f6;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-secondary {
  background: transparent;
  color: white;
  border-color: white;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.features {
  padding: 5rem 2rem;
  background: #f9fafb;
}

.features-container {
  max-width: 1440px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 3rem 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.feature-box {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

.feature-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

.feature-description {
  color: #6b7280;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 768px) {
  .hero {
    min-height: 400px;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-description {
    font-size: 1rem;
  }

  .circle-1 {
    width: 200px;
    height: 200px;
  }

  .circle-2 {
    width: 150px;
    height: 150px;
  }

  .features {
    padding: 3rem 1rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
