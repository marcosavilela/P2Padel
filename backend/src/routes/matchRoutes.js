import express from 'express';
import Match from '../models/Match.js';
import Player from '../models/Player.js';

const router = express.Router();

// Get all matches
router.get('/', async (req, res) => {
  try {
    const matches = await Match.find()
      .populate('player1')
      .populate('player2')
      .populate('winner');
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get matches by tournament
router.get('/tournament/:tournamentId', async (req, res) => {
  try {
    const matches = await Match.find({ tournament: req.params.tournamentId })
      .populate('player1')
      .populate('player2')
      .populate('winner');
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get match by ID
router.get('/:id', async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate('player1')
      .populate('player2')
      .populate('winner');
    if (!match) return res.status(404).json({ error: 'Match not found' });
    res.json(match);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update match score
router.put('/:id', async (req, res) => {
  try {
    const { player1_score, player2_score, status } = req.body;
    const match = await Match.findById(req.params.id);
    
    if (!match) return res.status(404).json({ error: 'Match not found' });

    match.player1_score = player1_score || match.player1_score;
    match.player2_score = player2_score || match.player2_score;
    match.status = status || match.status;

    // Determine winner
    if (player1_score > player2_score) {
      match.winner = match.player1;
    } else if (player2_score > player1_score) {
      match.winner = match.player2;
    }

    // Update player stats if match finished
    if (status === 'finished' && !match.finishedAt) {
      match.finishedAt = new Date();
      
      if (match.winner) {
        await Player.findByIdAndUpdate(match.winner, {
          $inc: { wins: 1 }
        });
        
        const loser = match.winner.toString() === match.player1.toString() 
          ? match.player2 
          : match.player1;
        
        await Player.findByIdAndUpdate(loser, {
          $inc: { losses: 1 }
        });
      }
    }

    await match.save();
    res.json(match);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
