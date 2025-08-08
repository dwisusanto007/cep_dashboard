const mongoose = require('mongoose');
const connectDB = require('../server/config/db.cjs');
const { MongoMemoryServer } = require('mongodb-memory-server');

describe('Database Connection', () => {
  let mongoServer;
  
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  it('should connect successfully to the database', async () => {
    const uri = mongoServer.getUri();
    const consoleSpy = jest.spyOn(console, 'log');
    
    await connectDB(uri);
    
    expect(mongoose.connection.readyState).toBe(1); // 1 means connected
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('MongoDB Connected:'));
    consoleSpy.mockRestore();
  });

  it('should handle connection errors', async () => {
    const invalidUri = 'mongodb://invalid:27017/test';
    const consoleSpy = jest.spyOn(console, 'error');
    const mockExit = jest.spyOn(process, 'exit').mockImplementation(() => {});
    
    await connectDB(invalidUri);
    
    expect(consoleSpy).toHaveBeenCalled();
    expect(mockExit).toHaveBeenCalledWith(1);
    
    consoleSpy.mockRestore();
    mockExit.mockRestore();
  });
});
