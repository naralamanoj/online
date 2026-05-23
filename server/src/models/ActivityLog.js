const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null, // null for anonymous/guest actions (e.g. login failures)
  },
  action: {
    type: String,
    required: true, // e.g., 'user_login', 'create_product', 'place_order'
  },
  entity: {
    type: String,
    required: true, // e.g., 'User', 'Product', 'Order'
  },
  entityId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null,
  },
  details: {
    type: String,
    default: '',
  },
  ip: {
    type: String,
    default: '',
  },
  userAgent: {
    type: String,
    default: '',
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }, // Only log creation time
});

activityLogSchema.index({ user: 1, createdAt: -1 });
activityLogSchema.index({ action: 1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
