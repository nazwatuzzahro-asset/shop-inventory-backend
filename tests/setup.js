/**
 * Test setup dan mock utilities untuk testing
 */

// Mock database pool
export const mockPool = {
  query: jest.fn(),
  connect: jest.fn(),
  release: jest.fn(),
};

// Mock client untuk transactions
export const mockClient = {
  query: jest.fn(),
  release: jest.fn(),
};

// Reset semua mocks sebelum setiap test
beforeEach(() => {
  jest.clearAllMocks();
});

// Helper untuk mock successful query
export const mockSuccessfulQuery = (data) => {
  mockPool.query.mockResolvedValueOnce({ rows: data });
};

// Helper untuk mock query error
export const mockFailedQuery = (error) => {
  mockPool.query.mockRejectedValueOnce(error);
};
