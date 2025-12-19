export const parsePaginationResponse = (response, params = {}) => {
  let data = response;
  let pagination = {
    page: params.page || 1,
    size: params.size || 10,
    total: 0,
  };

  if (response && typeof response === 'object') {
    if (Array.isArray(response)) {
      data = response;
      pagination.total = response.length;
    } else if (response.list && Array.isArray(response.list)) {
      data = response.list;
      const pageSize = response.size !== undefined ? response.size : pagination.size;
      pagination = {
        page: response.page !== undefined ? response.page : pagination.page,
        size: pageSize,
        total: response.total !== undefined ? response.total : (response.totalCount !== undefined ? response.totalCount : (response.totalPages !== undefined ? response.totalPages * pageSize : 0)),
      };
    } else if (response.content && Array.isArray(response.content)) {
      data = response.content;
      pagination = {
        page: response.number !== undefined ? response.number + 1 : pagination.page,
        size: response.size !== undefined ? response.size : pagination.size,
        total: response.totalElements !== undefined ? response.totalElements : (response.total !== undefined ? response.total : 0),
      };
    } else if (response.items && Array.isArray(response.items)) {
      data = response.items;
      pagination = {
        page: response.page !== undefined ? response.page : pagination.page,
        size: response.size !== undefined ? response.size : pagination.size,
        total: response.total !== undefined ? response.total : (response.totalCount !== undefined ? response.totalCount : 0),
      };
    } else if (response.orders && Array.isArray(response.orders)) {
      data = response.orders;
      pagination = {
        page: response.page !== undefined ? response.page : pagination.page,
        size: response.size !== undefined ? response.size : pagination.size,
        total: response.total !== undefined ? response.total : (response.totalCount !== undefined ? response.totalCount : 0),
      };
    } else if (response.data) {
      data = Array.isArray(response.data) ? response.data : [response.data];
      pagination = response.pagination || response.meta || pagination;
      if (response.total !== undefined) {
        pagination.total = response.total;
      } else if (response.count !== undefined) {
        pagination.total = response.count;
      }
    } else if (response.orderList && Array.isArray(response.orderList)) {
      data = response.orderList;
      pagination = {
        page: response.page !== undefined ? response.page : pagination.page,
        size: response.size !== undefined ? response.size : pagination.size,
        total: response.total !== undefined ? response.total : (response.totalCount !== undefined ? response.totalCount : 0),
      };
    }
  }

  return {
    items: Array.isArray(data) ? data : [],
    pagination,
  };
};

export const parseClientsPaginationResponse = (response, params = {}) => {
  if (!response) {
    return {
      items: [],
      pagination: {
        page: params.page || 1,
        size: params.size || 10,
        total: 0,
      },
    };
  }

  let data = response;
  let pagination = {
    page: params.page || 1,
    size: params.size || 10,
    total: 0,
  };

  if (typeof response === 'object') {
    if (Array.isArray(response)) {
      data = response;
      pagination.total = response.length;
    } else if (response.list && Array.isArray(response.list)) {
      data = response.list;
      const pageSize = response.size !== undefined ? response.size : pagination.size;
      pagination = {
        page: response.page !== undefined ? response.page + 1 : pagination.page,
        size: pageSize,
        total: response.totalElements !== undefined ? response.totalElements : response.total || data.length,
      };
    } else if (response.content && Array.isArray(response.content)) {
      data = response.content;
      pagination = {
        page: response.pageable?.pageNumber !== undefined ? response.pageable.pageNumber + 1 : pagination.page,
        size: response.pageable?.pageSize || response.size || pagination.size,
        total: response.totalElements || response.total || data.length,
      };
    } else if (response.data) {
      data = Array.isArray(response.data) ? response.data : [response.data];
      pagination.total = data.length;
    } else if (response.clients && Array.isArray(response.clients)) {
      data = response.clients;
      pagination.total = data.length;
    } else if (response.items && Array.isArray(response.items)) {
      data = response.items;
      pagination = response.pagination || pagination;
    }
  }

  return {
    items: Array.isArray(data) ? data : [],
    pagination,
  };
};

