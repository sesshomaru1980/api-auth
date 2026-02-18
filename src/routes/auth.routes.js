// src/routes/auth.routes.js
const express = require('express');
const User = require('../models/user.model');

const router = express.Router();

// =======================
// REGISTRO
// =======================
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: 'Usuario y contraseña son obligatorios'
    });
  }

  try {
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({
        message: 'El usuario ya existe'
      });
    }

    const newUser = new User({ username, password });
    await newUser.save();

    res.status(201).json({
      message: 'Usuario registrado correctamente'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error en el registro'
    });
  }
});

// =======================
// LOGIN
// =======================
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: 'Datos incompletos'
    });
  }

  try {
    const user = await User.findOne({ username });

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: 'Credenciales incorrectas'
      });
    }

    res.json({
      message: 'Autenticación satisfactoria'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error en el inicio de sesión'
    });
  }
});

module.exports = router;