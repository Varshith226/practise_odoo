const express = require('express');
const cors = require('cors');
const { Subscription, Invoice } = require('./models'); // Import models
const app = express();

// Enable CORS for frontend on port 3000
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// ==========================================
// SUBSCRIPTION STATE MACHINE
// ==========================================

// 1. Send Quotation
// Button: "Send to Client" -> Changes status to 'Quotation Sent'
app.post('/api/subscriptions/:id/send-quotation', async (req, res) => {
  try {
    const sub = await Subscription.findByPk(req.params.id);
    if (sub.status === 'Confirmed') {
      return res.status(400).json({ error: "Cannot send quotation for confirmed subscription" });
    }
    
    sub.status = 'Quotation Sent';
    await sub.save();
    res.json({ message: "Quotation Sent", subscription: sub });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Confirm Subscription
// Button: "Confirm" -> Changes status to 'Confirmed'
app.post('/api/subscriptions/:id/confirm', async (req, res) => {
  try {
    const sub = await Subscription.findByPk(req.params.id);
    
    // Logic: Updates state so "Create Invoice", "Renew", "Upsell" buttons appear
    sub.status = 'Confirmed';
    await sub.save();
    res.json({ message: "Subscription Confirmed", subscription: sub });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// INVOICE STATE MACHINE
// ==========================================

// 3. Create Invoice
// Button: "Create Invoice" (on Subscription page) -> Creates Draft Invoice
app.post('/api/subscriptions/:id/create-invoice', async (req, res) => {
  try {
    const sub = await Subscription.findByPk(req.params.id);
    
    if (sub.status !== 'Confirmed') {
      return res.status(400).json({ error: "Subscription must be confirmed first" });
    }

    // Create new invoice linked to this subscription
    const newInvoice = await Invoice.create({
      SubscriptionId: sub.id,
      amountDue: sub.totalAmount,
      status: 'Draft'
    });

    // Frontend should redirect to: /invoices/draft/${newInvoice.id}
    res.json(newInvoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Confirm Invoice
// Button: "Confirm" (on Draft Invoice page) -> Locks invoice
app.post('/api/invoices/:id/confirm', async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    
    if (invoice.status === 'Cancelled') {
      return res.status(400).json({ error: "Cannot confirm a cancelled invoice. Reset to draft first." });
    }

    invoice.status = 'Confirmed';
    await invoice.save();
    res.json({ message: "Invoice Confirmed", invoice });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Cancel Invoice
// Button: "Cancel" -> Sets status to 'Cancelled'
app.post('/api/invoices/:id/cancel', async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    invoice.status = 'Cancelled';
    await invoice.save();
    res.json({ message: "Invoice Cancelled", invoice });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Reset to Draft
// Button: "Bring it back to draft" (Only appears if Cancelled)
app.post('/api/invoices/:id/reset', async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    
    if (invoice.status !== 'Cancelled') {
      return res.status(400).json({ error: "Only cancelled invoices can be reset" });
    }

    invoice.status = 'Draft';
    await invoice.save();
    res.json({ message: "Reset to Draft", invoice });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all subscriptions
app.get('/api/subscriptions', async (req, res) => {
  try {
    const subscriptions = await Subscription.findAll({
      order: [['createdAt', 'DESC']] // Show newest first
    });
    res.json(subscriptions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));