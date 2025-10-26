import { defineStore } from 'pinia'

export const useTicketStore = defineStore('tickets', {
  state: () => ({
    tickets: [],
    nextId: 1
  }),

  getters: {
    totalTickets: (state) => state.tickets.length,
    openTickets: (state) => state.tickets.filter(t => t.status === 'open').length,
    inProgressTickets: (state) => state.tickets.filter(t => t.status === 'in_progress').length,
    closedTickets: (state) => state.tickets.filter(t => t.status === 'closed').length,
    
    getTicketById: (state) => (id) => {
      return state.tickets.find(t => t.id === id)
    }
  },

  actions: {
    initialize() {
      const savedTickets = localStorage.getItem('ticketapp_tickets')
      if (savedTickets) {
        try {
          const data = JSON.parse(savedTickets)
          this.tickets = data.tickets || []
          this.nextId = data.nextId || 1
        } catch (error) {
          this.tickets = []
          this.nextId = 1
        }
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('ticketapp_tickets', JSON.stringify({
        tickets: this.tickets,
        nextId: this.nextId
      }))
    },

    createTicket(ticketData) {
      if (!ticketData.title || !ticketData.title.trim()) {
        return { success: false, message: 'Title is required' }
      }

      if (!ticketData.status || !['open', 'in_progress', 'closed'].includes(ticketData.status)) {
        return { success: false, message: 'Valid status is required (open, in_progress, or closed)' }
      }

      const newTicket = {
        id: this.nextId++,
        title: ticketData.title.trim(),
        description: ticketData.description?.trim() || '',
        status: ticketData.status,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      this.tickets.push(newTicket)
      this.saveToLocalStorage()
      
      return { success: true, ticket: newTicket }
    },

    updateTicket(id, updates) {
      const ticket = this.tickets.find(t => t.id === id)
      
      if (!ticket) {
        return { success: false, message: 'Ticket not found' }
      }

      if (updates.title !== undefined && (!updates.title || !updates.title.trim())) {
        return { success: false, message: 'Title is required' }
      }

      if (updates.status && !['open', 'in_progress', 'closed'].includes(updates.status)) {
        return { success: false, message: 'Valid status is required (open, in_progress, or closed)' }
      }

      if (updates.title !== undefined) ticket.title = updates.title.trim()
      if (updates.description !== undefined) ticket.description = updates.description?.trim() || ''
      if (updates.status) ticket.status = updates.status
      ticket.updatedAt = new Date().toISOString()

      this.saveToLocalStorage()
      
      return { success: true, ticket }
    },

    deleteTicket(id) {
      const index = this.tickets.findIndex(t => t.id === id)
      
      if (index === -1) {
        return { success: false, message: 'Ticket not found' }
      }

      this.tickets.splice(index, 1)
      this.saveToLocalStorage()
      
      return { success: true }
    }
  }
})
