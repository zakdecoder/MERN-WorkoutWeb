const express = require('express')
const router =  express.Router()

// GET all workouts
router.get('/',(req, res) =>{
    res.json({messg: 'GET all workouts'})
})

// GET single workouts
router.get('/:id', (req, res) =>{
    res.json({messg: 'GET a single workouts'})
})

// POST a new workouts
router.post('/', (req, res) =>{

    res.json({messg: 'POST a new workouts'})
})

// DELETE a workouts
router.delete('/:id', (req, res) =>{
    res.json({messg: 'DELETE a workouts'})
})

// UPDATE a workouts
router.patch('/:id', (req, res) =>{
    res.json({messg: 'UPDATE a workouts'})
})


module.exports = router