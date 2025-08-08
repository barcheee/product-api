/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// Cambia a la base de datos bellezza_pura
use('bellezza_pura');

// Crea la colección products (opcional, MongoDB la crea automáticamente al insertar)
db.createCollection('products');

// Inserta productos de ejemplo
db.products.insertMany([
  {
    name: "Shampoo Nutritivo",
    description: "Shampoo para cabello seco con aceites naturales.",
    price: 1200,
    category: "Cabello",
    stock: 50
  },
  {
    name: "Crema Hidratante Facial",
    description: "Crema ligera para hidratación diaria del rostro.",
    price: 1800,
    category: "Rostro",
    stock: 30
  },
  {
    name: "Esmalte de Uñas Rojo",
    description: "Esmalte de larga duración color rojo intenso.",
    price: 600,
    category: "Uñas",
    stock: 100
  },
  {
    name: "Protector Solar SPF 50",
    description: "Protección solar alta para todo tipo de piel.",
    price: 2200,
    category: "Cuidado de la piel",
    stock: 25
  }
]);

// The prototype form to create a collection:
/* db.createCollection( <name>,
  {
    capped: <boolean>,
    autoIndexId: <boolean>,
    size: <number>,
    max: <number>,
    storageEngine: <document>,
    validator: <document>,
    validationLevel: <string>,
    validationAction: <string>,
    indexOptionDefaults: <document>,
    viewOn: <string>,
    pipeline: <pipeline>,
    collation: <document>,
    writeConcern: <document>,
    timeseries: { // Added in MongoDB 5.0
      timeField: <string>, // required for time series collections
      metaField: <string>,
      granularity: <string>,
      bucketMaxSpanSeconds: <number>, // Added in MongoDB 6.3
      bucketRoundingSeconds: <number>, // Added in MongoDB 6.3
    },
    expireAfterSeconds: <number>,
    clusteredIndex: <document>, // Added in MongoDB 5.3
  }
)*/

// More information on the `createCollection` command can be found at:
// https://www.mongodb.com/docs/manual/reference/method/db.createCollection/
