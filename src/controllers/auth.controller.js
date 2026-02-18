const User = require('../models/user.model');

// =======================
// REGISTRO DE USUARIO
// =======================
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validar datos vacíos
    if (!username || !password) {
      return res.status(400).json({
        message: 'Username y password son obligatorios'
      });
    }

    // Verificar si el usuario ya existe
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({
        message: 'El usuario ya existe'
      });
    }

    // Crear nuevo usuario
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
};

// =======================
// INICIO DE SESIÓN
// =======================
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validar datos vacíos
    if (!username || !password) {
      return res.status(400).json({
        message: 'Username y password son obligatorios'
      });
    }

    // Buscar usuario
    const user = await User.findOne({ username });

    // Validar credenciales
    if (!user || user.password !== password) {
      return res.status(401).json({
        message: 'Error en la autenticación'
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
};