const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
// ... tes autres imports
app.use(express.static('public')); // Cette ligne dit à Express de servir le contenu du dossier public
// ... tes app.use('/api/articles', articleRoutes);


const articleRoutes = require('./routes/articleRoutes');

const app = express();
app.use(express.json());

// Configuration Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: { title: 'Blog API', version: '1.0.0', description: 'API de gestion de blog' },
        servers: [{ url: 'http://localhost:3000/api' }]
    },
    apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Routes
app.use('/api', articleRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log( 'serveur demarrer sur http://localhost:${PORT}');
    console.log('Documentation Swagger sur http: http://localhost:${PORT}/api-docs');
});