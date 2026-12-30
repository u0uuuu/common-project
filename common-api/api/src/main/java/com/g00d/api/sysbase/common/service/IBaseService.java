package com.g00d.api.sysbase.common.service;

import java.util.List;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.g00d.api.sysbase.common.model.vo.PageResult;

/**
 * 基础服务接口,定义了基础的增删改查操作
 */
public interface IBaseService<C, U, V, Q> {

  /**
   * 分页查询
   */
  PageResult<V> queryPage(Q query);

  /**
   * 列表查询
   */
  List<V> queryList(Q query);

  /**
   * 树查询
   */
  List<V> queryTree(Q query);

  /**
   * 获取指定id的VO对象
   */
  V get(Long id);

  /**
   * 新增
   */
  Long create(C createBO);

  /**
   * 删除
   */
  void delete(Long id);

  /**
   * 批量删除
   */
  void deleteBatch(List<Long> ids);

  /**
   * 更新
   */
  void update(U updateBO);

  /**
   * 更新状态
   */
  void updateStatus(UpdateStatusDTO updateStatusBO);

}
