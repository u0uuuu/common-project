/**
 * 分页数据
 */
export interface PageResult<T> {
  /**
   * 分页大小
   */
  pageSize: number;

  /**
   * 总记录数
   */
  total: number;

  /**
   * 当前页数
   */
  pageNum: number;

  /**
   * 数据列表
   */
  list: T[];
}
