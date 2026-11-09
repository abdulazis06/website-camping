const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './ecocamp.sqlite'
});

const Campsite = sequelize.define('Campsite', {
  title: DataTypes.STRING,
  category: DataTypes.STRING,
  price: DataTypes.INTEGER,
  capacityPerDay: DataTypes.INTEGER,
  description: DataTypes.TEXT
});

const DEFAULT_CAMPSITES = [
    { title: "Ranca Upas Highland Camp", category: "pitch", price: 150000, capacityPerDay: 8, description: "Kawasan camping sejuk dikelilingi hutan cemara dan penangkaran rusa alami." },
    { title: "Segara Anak Rinjani Camp", category: "pitch", price: 350000, capacityPerDay: 5, description: "Pemandangan spektakuler menghadap Danau Segara Anak di atas awan." },
    { title: "Pine Forest Lembang Glamping", category: "glamping", price: 650000, capacityPerDay: 6, description: "Glamping mewah berkapasitas kasur empuk di bawah naungan pohon pinus." }
];

async function seed() {
  await sequelize.sync({ force: true });
  await Campsite.bulkCreate(DEFAULT_CAMPSITES);
  console.log('Data berhasil dimigrasi!');
  process.exit();
}

seed();
