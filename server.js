require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


app.get('/employees',async(req,res)=>{
  try{
    const [rows]=await db.query('SELECT * FROM data');
    res.json(rows);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Database Error'});
  }
});

app.post('/employees',async(req,res)=>{
  const {name,age,position} =req.body;
  if (!name || !age || !position) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  try{
    const [result]=await db.query('INSERT INTO data (name,age,position) VALUES (?,?,?)',[name,age,position]);
    res.status(201).json({
      message: 'Employee added Successfully',
      id: result.insertId
    });
  }
  catch(err){
    console.error(err);
    res.status(500).json({error:'Insert Failed'});
  }
});
app.delete('/employees/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      'DELETE FROM data WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Delete failed' });
  }
});

app.put('/employees/:id', async (req, res) => {
  const { id } = req.params;
  const { name, age, position } = req.body;

  if (!name || !age || !position) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const [result] = await db.query(
      'UPDATE data SET name=?, age=?, position=? WHERE id=?',
      [name, age, position, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Update failed' });
  }
});
