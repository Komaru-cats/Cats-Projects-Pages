<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="dashboard-page">
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1>Komaru Cats Projects</h1>
        <p class="dashboard-subtitle">
          Documentation for our datapacks
        </p>
      </header>

      <main class="showcase-wrapper">
        <div class="projects-grid">
          <RouterLink
              to="/bacaped/advancements"
              class="main-tile-card glass-panel"
          >
            <div class="tile-top-row">
              <span class="tile-badge">Enhanced Discoveries</span>
              <span class="tile-tag">Documentation</span>
            </div>
            <h2>Advancement Explorer</h2>
            <p class="tile-description">
              Complete table of advancements added in Enhanced Discoveries.
              View requirements, rewards, and advancement progression trees.
            </p>
            <div class="tile-action-wrapper">
              <span class="tile-action">Open Advancement Table</span>
              <span class="action-arrow">&rarr;</span>
            </div>
          </RouterLink>

          <RouterLink
              to="/wb-addon/advancements"
              class="main-tile-card glass-panel"
          >
            <div class="tile-top-row">
              <span class="tile-badge">WorldBorder Addon</span>
              <span class="tile-tag">BACAP &amp; BACAPED</span>
            </div>
            <h2>Block Rewards Explorer</h2>
            <p class="tile-description">
              Complete table of WorldBorder block rewards for every advancement.
              Compare BACAP and BACAPED values, command modes, and custom tier rules.
            </p>
            <div class="tile-action-wrapper">
              <span class="tile-action">Open Block Rewards Table</span>
              <span class="action-arrow">&rarr;</span>
            </div>
          </RouterLink>
        </div>

        <div class="upcoming-note">
          <span class="pulse-dot"></span>
          <span>More things might appear later...</span>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  width: 100%;
  background: var(--bg-gradient-dashboard);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
}

.dashboard-container {
  max-width: 1040px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.dashboard-header {
  margin-bottom: 2.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.dashboard-header h1 {
  font-size: 2.75rem;
  font-weight: 600;
  margin: 0;
  letter-spacing: -0.03em;
}

.dashboard-subtitle {
  margin: 0;
  font-size: 1rem;
  color: var(--text-secondary);
}

.showcase-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.projects-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: stretch;
}

.main-tile-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  padding: 2.25rem;
  border-radius: 20px;
  text-decoration: none;
  color: inherit;
  background: var(--glass-bg-elevated);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
  transition:
      transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.3s ease,
      box-shadow 0.35s ease;
}

.main-tile-card:hover {
  transform: translateY(-5px);
  border-color: rgba(255, 255, 255, 0.18);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}

.tile-top-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.tile-badge {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #e4e4e7;
  background: rgba(255, 255, 255, 0.07);
  padding: 0.35rem 0.8rem;
  border-radius: 9999px;
  border: 1px solid var(--glass-border);
  font-weight: 600;
}

.tile-tag {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-tertiary);
  font-weight: 600;
}

.main-tile-card h2 {
  font-size: 1.65rem;
  font-weight: 600;
  margin: 0 0 0.85rem 0;
  letter-spacing: -0.02em;
}

.tile-description {
  color: var(--text-secondary);
  font-size: 0.96rem;
  line-height: 1.65;
  margin: 0 0 2rem 0;
}

.tile-action-wrapper {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.98rem;
  transition: color 0.2s ease;
}

.action-arrow {
  transition: transform 0.25s ease;
  font-size: 1.1rem;
}

.main-tile-card:hover .action-arrow {
  transform: translateX(6px);
  color: #ffffff;
}

.upcoming-note {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.pulse-dot {
  width: 7px;
  height: 7px;
  background: #71717a;
  border-radius: 50%;
  opacity: 0.7;
}

@media (max-width: 820px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .dashboard-page {
    padding: 2rem 1rem;
  }

  .dashboard-header h1 {
    font-size: 2rem;
  }

  .main-tile-card {
    padding: 1.5rem;
  }

  .main-tile-card h2 {
    font-size: 1.4rem;
  }
}
</style>