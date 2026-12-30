package com.g00d.api.sysbase.common.cache;

import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;

import com.alicp.jetcache.Cache;
import com.alicp.jetcache.CacheManager;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;

public class BaseCache<E extends BaseEntity, M extends BaseMapper<E>> {
  // ====================================================================================
  // 依赖注入
  protected M mapper;
  protected CacheManager cacheManager;

  @Autowired
  public void setMapper(M mapper) {
    this.mapper = mapper;
  }

  @Autowired
  public void setCacheManager(CacheManager cacheManager) {
    this.cacheManager = cacheManager;
  }

  // ====================================================================================
  protected Cache<Long, E> entityCache;

  /**
   * 根据id获取实体对象
   */
  public E getEntity(Long id) {
    return entityCache.get(id);
  }

  /**
   * 根据id列表获取实体对象映射表
   */
  public Map<Long, E> getEntityMap(Set<Long> ids) {
    return entityCache.getAll(ids);
  }

  /**
   * 清除缓存
   */
  public void removeEntity(Long id) {
    entityCache.remove(id);
  }

  /**
   * 清除缓存
   */
  public void removeEntities(Set<Long> ids) {
    entityCache.removeAll(ids);
  }
}
