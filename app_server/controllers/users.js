// Desarrollo web 3 - Examen de medio semestre - 202520

const apiOptions = {
  server: 'http://localhost:3000'
};

if (process.env.NODE_ENV === 'production') {
  apiOptions.server = '';
}

const renderAddForm = (req, res) => {
  res.render('users_add', {
    title: 'Añadir Usuarios',
    materia: 'Desarrollo web 3',
    examen: 'Examen No. 1',
    mensaje: ''
  });
};

const createUser = async (req, res) => {
  try {
    const response = await fetch(`${apiOptions.server}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        identificacion: Number(req.body.identificacion),
        direccion: req.body.direccion,
        telefono: req.body.telefono ? Number(req.body.telefono) : undefined,
        edad: req.body.edad ? Number(req.body.edad) : undefined,
        tipo: req.body.tipo,
        nombres: Array.isArray(req.body.nombres)
          ? req.body.nombres.filter(m => m.trim() !== '')
          : [req.body.nombres].filter(m => m.trim() !== '')
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'No se pudo crear el usuario');
    }

    res.render('users_add', {
      title: 'Añadir Usuarios',
      materia: 'Desarrollo web 3',
      examen: 'Examen No. 1',
      mensaje: 'Usuario creado correctamente'
    });
  } catch (error) {
    res.status(500).render('error', {
      message: error.message,
      error
    });
  }
};

const renderUpdateForm = (req, res) => {
  res.render('users_update', {
    title: 'Modificar Usuarios',
    materia: 'Desarrollo web 3',
    examen: 'Examen No. 1',
    mensaje: ''
  });
};

const findUser = async (req, res) => {
  try {
    const identificacion = req.body.identificacion;

    const response = await fetch(`${apiOptions.server}/api/search/${identificacion}`);

    if (!response.ok) {
      return res.render('users_update', {
        title: 'Modificar Usuarios',
        materia: 'Desarrollo web 3',
        examen: 'Examen No. 1',
        mensaje: 'No se encontró usuario con esa identificación'
      });
    }

    const data = await response.json();

    if (!data || data.length === 0) {
      return res.render('users_update', {
        title: 'Modificar Usuarios',
        materia: 'Desarrollo web 3',
        examen: 'Examen No. 1',
        mensaje: 'No se encontró usuario con esa identificación'
      });
    }

    res.render('users_edit', {
      title: 'Editar Usuario',
      materia: 'Desarrollo web 3',
      examen: 'Examen No. 1',
      mensaje: 'Usuario encontrado',
      user: data[0]
    });
  } catch (error) {
    res.status(500).render('error', {
      message: error.message,
      error
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    const response = await fetch(`${apiOptions.server}/api/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        identificacion: Number(req.body.identificacion),
        direccion: req.body.direccion,
        telefono: req.body.telefono ? Number(req.body.telefono) : undefined,
        edad: req.body.edad ? Number(req.body.edad) : undefined,
        tipo: req.body.tipo,
        nombres: Array.isArray(req.body.nombres)
          ? req.body.nombres.filter(m => m.trim() !== '')
          : [req.body.nombres].filter(m => m.trim() !== '')
      })
    });

    const updatedUser = await response.json();

    if (!response.ok) {
      throw new Error(updatedUser.message || 'No se pudo actualizar el usuario');
    }

    res.render('users_edit', {
      title: 'Editar Usuario',
      materia: 'Desarrollo web 3',
      examen: 'Examen No. 1',
      mensaje: 'Usuario actualizado correctamente',
      user: updatedUser
    });
  } catch (error) {
    res.status(500).render('error', {
      message: error.message,
      error
    });
  }
};

module.exports = {
  renderAddForm,
  createUser,
  renderUpdateForm,
  findUser,
  updateUser
};