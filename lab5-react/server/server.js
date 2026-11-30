import express from 'express'
import cors from 'cors'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
)

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json()) // <-- ADD THIS

app.get('/notes', async (req, res) => {
  const { data, error } = await supabase.from('notes').select().order('id')
  if (error) {
    return res.status(500).json({ error: error.message })
  }
  res.json(data)
})

// <-- ADD THIS NEW ROUTE
app.post('/notes', async (req, res) => {
  const { title, body } = req.body
  const { data, error } = await supabase
    .from('notes')
    .insert({ title, body })
    .select()
    .single()
  if (error) {
    return res.status(500).json({ error: error.message })
  }
  res.status(201).json(data)
})

app.delete('/notes/:id', async (req, res) => {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', req.params.id)
  
  if (error) {
    return res.status(500).json({ error: error.message })
  }
  res.status(204).end()
})

app.listen(3000, (error) => {
  if (error) throw error
  console.log('Server running at http://localhost:3000')
})











// import express from 'express'

// const app = express()

// app.get('/notes', (req, res) => {
//   res.json([
//     { id: 1, title: 'Hello from the server', body: 'This note is written in server.js.' },
//   ])
// })

// app.listen(3000, (error) => {
//   if (error) throw error
//   console.log('Server running at http://localhost:3000')
// })