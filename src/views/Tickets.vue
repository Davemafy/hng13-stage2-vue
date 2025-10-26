<template>
  <div class="tickets-page">
    <AppHeader />
    
    <main class="tickets-main">
      <div class="tickets-container">
        <div class="tickets-header">
          <h1 class="tickets-title">Ticket Management</h1>
          <button @click="openCreateModal" class="btn btn-primary">+ Create Ticket</button>
        </div>

        <div v-if="ticketStore.tickets.length === 0" class="empty-state">
          <div class="empty-icon">📭</div>
          <h2 class="empty-title">No tickets yet</h2>
          <p class="empty-description">Create your first ticket to get started</p>
        </div>

        <div v-else class="tickets-grid">
          <div 
            v-for="ticket in ticketStore.tickets" 
            :key="ticket.id" 
            class="ticket-card"
          >
            <div class="ticket-header">
              <span :class="['status-badge', `status-${ticket.status}`]">
                {{ formatStatus(ticket.status) }}
              </span>
              <div class="ticket-actions">
                <button 
                  @click="openEditModal(ticket)" 
                  class="action-btn action-btn-edit"
                  title="Edit ticket"
                >
                  ✏️
                </button>
                <button 
                  @click="confirmDelete(ticket)" 
                  class="action-btn action-btn-delete"
                  title="Delete ticket"
                >
                  🗑️
                </button>
              </div>
            </div>
            <h3 class="ticket-title">{{ ticket.title }}</h3>
            <p v-if="ticket.description" class="ticket-description">{{ ticket.description }}</p>
            <div class="ticket-meta">
              <span class="ticket-date">Created: {{ formatDate(ticket.createdAt) }}</span>
            </div>
          </div>
        </div>
      </div>
    </main>

    <AppFooter />

    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">{{ isEditing ? 'Edit Ticket' : 'Create New Ticket' }}</h2>
          <button @click="closeModal" class="modal-close">×</button>
        </div>

        <form @submit.prevent="handleSubmit" class="modal-form" novalidate>
          <div class="form-group">
            <label for="ticket-title" class="form-label">Title *</label>
            <input
              id="ticket-title"
              v-model="formData.title"
              type="text"
              class="form-input"
              :class="{ 'form-input-error': errors.title }"
              @blur="validateTitle"
              @input="errors.title = ''"
              placeholder="Enter ticket title"
              required
            />
            <span v-if="errors.title" class="error-message">{{ errors.title }}</span>
          </div>

          <div class="form-group">
            <label for="ticket-description" class="form-label">Description</label>
            <textarea
              id="ticket-description"
              v-model="formData.description"
              class="form-input form-textarea"
              placeholder="Enter ticket description (optional)"
              rows="4"
            ></textarea>
          </div>

          <div class="form-group">
            <label for="ticket-status" class="form-label">Status *</label>
            <select
              id="ticket-status"
              v-model="formData.status"
              class="form-input"
              :class="{ 'form-input-error': errors.status }"
              @blur="validateStatus"
              @change="errors.status = ''"
              required
            >
              <option value="">Select status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <span v-if="errors.status" class="error-message">{{ errors.status }}</span>
          </div>

          <div class="modal-actions">
            <button type="button" @click="closeModal" class="btn btn-secondary">Cancel</button>
            <button type="submit" class="btn btn-primary">
              {{ isEditing ? 'Update Ticket' : 'Create Ticket' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="showDeleteConfirm" class="modal-overlay" @click.self="showDeleteConfirm = false">
      <div class="modal modal-small">
        <div class="modal-header">
          <h2 class="modal-title">Confirm Delete</h2>
          <button @click="showDeleteConfirm = false" class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to delete this ticket?</p>
          <p class="confirm-ticket-title">"{{ ticketToDelete?.title }}"</p>
        </div>
        <div class="modal-actions">
          <button @click="showDeleteConfirm = false" class="btn btn-secondary">Cancel</button>
          <button @click="handleDelete" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>

    <Toast 
      :show="toast.show" 
      :message="toast.message" 
      :type="toast.type"
      @close="toast.show = false"
    />
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useTicketStore } from '../stores/tickets'
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
import Toast from '../components/common/Toast.vue'

const ticketStore = useTicketStore()

const showModal = ref(false)
const showDeleteConfirm = ref(false)
const isEditing = ref(false)
const currentTicketId = ref(null)
const ticketToDelete = ref(null)

const formData = reactive({
  title: '',
  description: '',
  status: ''
})

const errors = reactive({
  title: '',
  status: ''
})

const toast = reactive({
  show: false,
  message: '',
  type: 'info'
})

onMounted(() => {
  ticketStore.initialize()
})

const formatStatus = (status) => {
  const statusMap = {
    'open': 'Open',
    'in_progress': 'In Progress',
    'closed': 'Closed'
  }
  return statusMap[status] || status
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}

const openCreateModal = () => {
  isEditing.value = false
  currentTicketId.value = null
  formData.title = ''
  formData.description = ''
  formData.status = ''
  errors.title = ''
  errors.status = ''
  showModal.value = true
}

const openEditModal = (ticket) => {
  isEditing.value = true
  currentTicketId.value = ticket.id
  formData.title = ticket.title
  formData.description = ticket.description
  formData.status = ticket.status
  errors.title = ''
  errors.status = ''
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const validateTitle = () => {
  if (!formData.title.trim()) {
    errors.title = 'Title is required'
    return false
  }
  errors.title = ''
  return true
}

const validateStatus = () => {
  if (!formData.status) {
    errors.status = 'Status is required'
    return false
  }
  if (!['open', 'in_progress', 'closed'].includes(formData.status)) {
    errors.status = 'Invalid status selected'
    return false
  }
  errors.status = ''
  return true
}

const handleSubmit = () => {
  const isTitleValid = validateTitle()
  const isStatusValid = validateStatus()

  if (!isTitleValid || !isStatusValid) {
    showToast('Please fix the errors before submitting', 'error')
    return
  }

  const ticketData = {
    title: formData.title,
    description: formData.description,
    status: formData.status
  }

  let result
  if (isEditing.value) {
    result = ticketStore.updateTicket(currentTicketId.value, ticketData)
    if (result.success) {
      showToast('Ticket updated successfully!', 'success')
      closeModal()
    } else {
      showToast(result.message || 'Failed to update ticket', 'error')
    }
  } else {
    result = ticketStore.createTicket(ticketData)
    if (result.success) {
      showToast('Ticket created successfully!', 'success')
      closeModal()
    } else {
      showToast(result.message || 'Failed to create ticket', 'error')
    }
  }
}

const confirmDelete = (ticket) => {
  ticketToDelete.value = ticket
  showDeleteConfirm.value = true
}

const handleDelete = () => {
  if (!ticketToDelete.value) return

  const result = ticketStore.deleteTicket(ticketToDelete.value.id)
  if (result.success) {
    showToast('Ticket deleted successfully!', 'success')
    showDeleteConfirm.value = false
    ticketToDelete.value = null
  } else {
    showToast(result.message || 'Failed to delete ticket', 'error')
  }
}

const showToast = (message, type = 'info') => {
  toast.message = message
  toast.type = type
  toast.show = true
}
</script>

<style scoped>
.tickets-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f9fafb;
}

.tickets-main {
  flex: 1;
  padding: 2rem 1rem;
}

.tickets-container {
  max-width: 1440px;
  margin: 0 auto;
}

.tickets-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.tickets-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
}

.btn {
  padding: 0.75rem 1.5rem;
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

.btn-primary:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}

.btn-danger {
  background: #ef4444;
  color: white;
}

.btn-danger:hover {
  background: #dc2626;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.empty-description {
  color: #6b7280;
  font-size: 1.1rem;
}

.tickets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
}

.ticket-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  transition: all 0.3s;
}

.ticket-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
}

.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.status-badge {
  padding: 0.375rem 0.875rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-open {
  background: #d1fae5;
  color: #065f46;
}

.status-in_progress {
  background: #fef3c7;
  color: #92400e;
}

.status-closed {
  background: #e5e7eb;
  color: #1f2937;
}

.ticket-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.25rem;
  padding: 0.25rem;
  border-radius: 6px;
  transition: background 0.2s;
}

.action-btn:hover {
  background: #f3f4f6;
}

.ticket-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
}

.ticket-description {
  color: #6b7280;
  line-height: 1.5;
  margin: 0 0 1rem 0;
}

.ticket-meta {
  border-top: 1px solid #e5e7eb;
  padding-top: 0.75rem;
}

.ticket-date {
  color: #9ca3af;
  font-size: 0.875rem;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-small {
  max-width: 400px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: background 0.2s;
}

.modal-close:hover {
  background: #f3f4f6;
}

.modal-form {
  padding: 1.5rem;
}

.modal-body {
  padding: 1.5rem;
}

.confirm-ticket-title {
  font-weight: 600;
  color: #1f2937;
  margin-top: 0.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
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
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.form-input-error {
  border-color: #ef4444;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

@media (max-width: 768px) {
  .tickets-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .tickets-title {
    font-size: 2rem;
  }

  .tickets-grid {
    grid-template-columns: 1fr;
  }

  .modal-actions {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>
