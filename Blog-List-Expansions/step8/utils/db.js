const mongoose = require('mongoose')
const config = require('./utils/config')
const { MongoMemoryServer } = require('mongodb-memory-server')

const connectDB = async () => {
  if (process.env.NODE_ENV === 'test') {
    const mongoServer = await MongoMemoryServer.create()
    const mongoUri = mongoServer.getUri()
    await mongoose.connect(mongoUri)
  } else {
    await mongoose.connect(config.MONGODB_URI)
  }
}

connectDB()