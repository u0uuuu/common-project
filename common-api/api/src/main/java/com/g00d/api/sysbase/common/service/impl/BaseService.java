package com.g00d.api.sysbase.common.service.impl;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ResolvableType;
import org.springframework.transaction.annotation.Transactional;
import com.baomidou.mybatisplus.core.conditions.Wrapper;
import com.baomidou.mybatisplus.core.conditions.update.UpdateWrapper;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.g00d.api.sysbase.common.model.query.BaseQuery;
import com.g00d.api.sysbase.common.model.vo.BaseVO;
import com.g00d.api.sysbase.common.model.vo.PageResult;
import io.github.linpeilie.Converter;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysbase.common.enums.CommonApiResultCode;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.common.utils.ListUtils;

/**
 * 基础服务类,实现了IBaseService接口,封装了基础的增删改查操作
 */

public class BaseService<C, U, V extends BaseVO, Q extends BaseQuery, E extends BaseEntity, M extends BaseMapper<E>>
    implements IBaseService<C, U, V, Q> {

  // ====================================================================================
  // 依赖注入
  protected M mapper;
  protected Converter converter;

  @Autowired
  public void setConverter(Converter converter) {
    this.converter = converter;
  }

  @Autowired
  public void setMapper(M mapper) {
    this.mapper = mapper;
  }

  // ====================================================================================

  // VO类
  @SuppressWarnings("unchecked")
  protected final Class<V> voClass = (Class<V>) ResolvableType.forClass(getClass()).as(BaseService.class)
      .resolveGeneric(2);

  // Entity类
  @SuppressWarnings("unchecked")
  protected final Class<E> entityClass = (Class<E>) ResolvableType.forClass(getClass())
      .as(BaseService.class)
      .resolveGeneric(4);

  // ====================================================================================

  /**
   * 构建查询条件
   */
  protected Wrapper<E> buildQueryWrapper(Q query) {
    return null;
  }

  // ====================================================================================

  /**
   * 分页查询
   */
  @Override
  public PageResult<V> queryPage(Q query) {
    // 分页参数
    Page<E> pageParam = new Page<>(query.getPageNum(), query.getPageSize());

    // 查询Entity列表
    Page<E> entityPageData = mapper.selectPage(pageParam, buildQueryWrapper(query));

    // Entity列表转为VO列表
    List<V> voList = converter.convert(entityPageData.getRecords(), voClass);

    // 补充关联数据
    voList = fillVOList(voList);

    // 返回分页数据
    return PageResult.<V>builder()
        .pageNum((int) entityPageData.getCurrent())
        .pageSize((int) entityPageData.getSize())
        .total((int) entityPageData.getTotal())
        .list(voList)
        .build();
  }

  /**
   * 查询列表
   */
  @Override
  public List<V> queryList(Q query) {
    // 查询Entity列表
    List<E> entityList = mapper.selectList(buildQueryWrapper(query));

    // Entity列表转为VO列表
    List<V> voList = converter.convert(entityList, voClass);

    // 排序
    voList = ListUtils.sort(voList);

    // 补充关联数据
    voList = fillVOList(voList);

    // 返回列表
    return voList;
  }

  /**
   * 查询树
   */
  @Override
  public List<V> queryTree(Q query) {
    // 获取VO列表
    List<V> voList = queryList(query);

    // 合成树结构并排序
    List<V> treeVOList = ListUtils.tree(voList);

    // 返回树列表
    return treeVOList;
  }

  /**
   * 获取指定id的VO对象
   */
  @Override
  public V get(Long id) {
    // 查询DO对象
    E entity = mapper.selectById(id);

    // DO对象转换为VO对象
    V vo = converter.convert(entity, voClass);

    // 补充关联数据
    vo = fillVO(vo);

    // 返回VO对象
    return vo;
  }

  /**
   * 补充关联数据
   */
  public List<V> fillVOList(List<V> voList) {
    return voList;
  }

  /**
   * 补充关联数据
   */
  public V fillVO(V vo) {
    return vo;
  }

  // ====================================================================================
  /**
   * 新增前处理
   */
  protected void beforeCreate(C createDTO) {
  }

  /**
   * 新增
   */
  @Override
  public Long create(C createDTO) {
    // 新增前的检查
    beforeCreate(createDTO);

    // 转换为Entity
    E entity = converter.convert(createDTO, entityClass);

    // 向数据库插入Entity
    mapper.insert(entity);

    // 新增后处理
    afterCreate(createDTO);

    return entity.getId();
  }

  /**
   * 新增后处理
   */
  protected void afterCreate(C createDTO) {
  }

  // ====================================================================================

  /**
   * 删除前处理
   */
  protected void beforeDelete(List<Long> ids) {
  }

  /**
   * 删除
   */
  @Override
  public void delete(Long id) {
  }

  /**
   * 删除后处理
   */
  protected void afterDelete(List<Long> ids) {
  }

  /**
   * 批量删除
   */
  @Transactional(rollbackFor = Exception.class)
  @Override
  public void deleteBatch(List<Long> ids) {
    // 删除前的检查
    beforeDelete(ids);

    // 去重
    ids = ids.stream().distinct().toList();

    // 删除Entity
    int affectedRows = mapper.deleteByIds(ids);

    // 检查删除是否成功
    if (affectedRows != ids.size()) {
      throw new IllegalArgumentException("删除失败，影响行数与删除ID列表不一致");
    }

    // 删除后处理
    afterDelete(ids);
  }

  // ====================================================================================

  /**
   * 更新校验
   */
  protected void beforeUpdate(U updateDTO) {
  }

  /**
   * 更新
   */
  @Override
  public void update(U updateDTO) {
    // 更新前的检查
    beforeUpdate(updateDTO);

    // 转换为Entity
    E entity = converter.convert(updateDTO, entityClass);

    // 更新至数据库
    int affectedRows = mapper.updateById(entity);

    // 检查更新是否成功
    if (affectedRows != 1) {
      throw new IllegalArgumentException("更新失败，影响行数与更新ID不一致");
    }

    // 更新后处理
    afterUpdate(entity);
  }

  /**
   * 更新后处理
   */
  protected void afterUpdate(E entity) {
  }

  // ====================================================================================

  /**
   * 更新状态
   */
  @Override
  public void updateStatus(UpdateStatusDTO updateStatusDTO) {

    UpdateWrapper<E> wrapper = new UpdateWrapper<>();
    wrapper.eq("id", updateStatusDTO.getId())
        .set("status", updateStatusDTO.getStatus());

    int affectedRows = mapper.update(null, wrapper);

    // 未更新到记录，可能是数据不存在或无权更新
    if (affectedRows == 0) {
      throw BusinessException.of(CommonApiResultCode.IdNotFound);
    }
  }

}
