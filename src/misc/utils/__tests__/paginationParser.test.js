import { parsePaginationResponse, parseClientsPaginationResponse } from '../paginationParser';

describe('paginationParser', () => {
  describe('parsePaginationResponse', () => {
    it('should handle array response', () => {
      const response = [{ id: 1 }, { id: 2 }];
      const result = parsePaginationResponse(response);
      expect(result.items).toEqual(response);
      expect(result.pagination.total).toBe(2);
    });

    it('should handle response with list property', () => {
      const response = {
        list: [{ id: 1 }],
        page: 0,
        size: 10,
        total: 100
      };
      const result = parsePaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.total).toBe(100);
    });

    it('should handle response with content property', () => {
      const response = {
        content: [{ id: 1 }],
        number: 0,
        size: 10,
        totalElements: 50
      };
      const result = parsePaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.total).toBe(50);
    });

    it('should handle response with items property', () => {
      const response = {
        items: [{ id: 1 }],
        page: 2,
        size: 20,
        total: 200
      };
      const result = parsePaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.page).toBe(2);
    });

    it('should handle response with orders property', () => {
      const response = {
        orders: [{ id: 1 }],
        page: 1,
        size: 10,
        total: 30
      };
      const result = parsePaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.total).toBe(30);
    });

    it('should handle response with data property', () => {
      const response = {
        data: [{ id: 1 }],
        total: 15
      };
      const result = parsePaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.total).toBe(15);
    });

    it('should handle null or undefined response', () => {
      expect(parsePaginationResponse(null).items).toEqual([]);
      expect(parsePaginationResponse(undefined).items).toEqual([]);
    });

    it('should use default params when not provided', () => {
      const result = parsePaginationResponse([]);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.size).toBe(10);
    });
  });

  describe('parseClientsPaginationResponse', () => {
    it('should handle array response', () => {
      const response = [{ id: 1 }];
      const result = parseClientsPaginationResponse(response);
      expect(result.items).toEqual(response);
      expect(result.pagination.total).toBe(1);
    });

    it('should handle response with list property', () => {
      const response = {
        list: [{ id: 1 }],
        page: 0,
        size: 10,
        totalElements: 25
      };
      const result = parseClientsPaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.total).toBe(25);
    });

    it('should handle response with content property', () => {
      const response = {
        content: [{ id: 1 }],
        pageable: { pageNumber: 0, pageSize: 10 },
        totalElements: 40
      };
      const result = parseClientsPaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.total).toBe(40);
    });

    it('should handle response with clients property', () => {
      const response = {
        clients: [{ id: 1 }]
      };
      const result = parseClientsPaginationResponse(response);
      expect(result.items).toEqual([{ id: 1 }]);
      expect(result.pagination.total).toBe(1);
    });
  });
});

