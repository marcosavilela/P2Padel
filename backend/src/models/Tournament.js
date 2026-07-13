import mongoose from 'mongoose';

const tournamentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  startDate: {
    type: Date,
    required: true
  },
  endDate: Date,
  status: {
    type: String,
    enum: ['draft', 'ongoing', 'finished'],
    default: 'draft'
  },
  format: {
    type: String,
    enum: ['round-robin', 'elimination', 'groups'],
    default: 'elimination'
  },
  players: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Player'
  }],
  maxPlayers: {
    type: Number,
    default: 16
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Tournament', tournamentSchema);
