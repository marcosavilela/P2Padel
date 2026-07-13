import express from 'express';
import Tournament from '../models/Tournament.js';
import Match from '../models/Match.js';

const router = express.Router();

// Get all tournaments
router.get('/', async (req, res) => {
  try {
    const tournaments = await Tournament.find().populate('players');
    res.json(tournaments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get tournament by ID
router.get('/:id', async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id).populate('players');
    if (!tournament) return res.status(404).json({ error: 'Tournament not found' });
    res.json(tournament);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create tournament
router.post('/', async (req, res) => {
  try {
    const tournament = new Tournament(req.body);
    await tournament.save();
    res.status(201).json(tournament);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add player to tournament
router.post('/:id/players/:playerId', async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) return res.status(404).json({ error: 'Tournament not found' });
    
    if (!tournament.players.includes(req.params.playerId)) {
      tournament.players.push(req.params.playerId);
      await tournament.save();
    }
    
    res.json(tournament);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Generate bracket (elimination format)
router.post('/:id/generate-bracket', async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id).populate('players');
    if (!tournament) return res.status(404).json({ error: 'Tournament not found' });

    // Delete existing matches
    await Match.deleteMany({ tournament: tournament._id });

    const players = tournament.players;
    const matches = [];

    // Simple elimination bracket
    for (let i = 0; i < players.length; i += 2) {
      if (i + 1 < players.length) {
        matches.push({
          tournament: tournament._id,
          player1: players[i]._id,
          player2: players[i + 1]._id,
          round: 1,
          status: 'pending'
        });
      }
    }

    await Match.insertMany(matches);
    res.json({ message: 'Bracket generated', matchesCount: matches.length });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update tournament
router.put('/:id', async (req, res) => {
  try {
    const tournament = await Tournament.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    if (!tournament) return res.status(404).json({ error: 'Tournament not found' });
    res.json(tournament);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
