package com.g00d.api.sysbase.common.manager;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.ClassUtils;
import com.alicp.jetcache.Cache;
import com.alicp.jetcache.CacheManager;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysbase.common.utils.CacheUtils;

/**
 * 复用功能基类
 */

public class BaseManager<E extends BaseEntity, M extends BaseMapper<E>> {
  // ====================================================================================
  // 依赖注入
  protected M mapper;
  protected CacheManager cacheManager;

  /**
   * 注入当前模块的数据访问对象
   */
  @Autowired
  public void setMapper(M mapper) {
    // 保存当前模块的 Mapper
    this.mapper = mapper;
  }

  /**
   * 注入缓存管理器
   */
  @Autowired
  public void setCacheManager(CacheManager cacheManager) {
    // 保存缓存管理器，供首次访问缓存时使用
    this.cacheManager = cacheManager;
  }

  // ====================================================================================

  /**
   * 是否开启缓存
   */
  public boolean getIsCacheEnable() {
    return true;
  }
  // ====================================================================================

  protected Cache<Long, E> entityCache;

  /**
   * 延迟初始化当前模块的实体缓存
   */
  protected synchronized Cache<Long, E> getEntityCache() {
    // 使用实际 Manager 类名隔离模块，避免代理类名变化或同名主键造成缓存冲突
    if (entityCache == null) {
      String cacheName = ClassUtils.getUserClass(this).getName() + ":Entity";
      entityCache = cacheManager.getOrCreateCache(CacheUtils.getQuickConfig(cacheName));
    }
    // 复用已经初始化的缓存对象
    return entityCache;
  }

  /**
   * 根据主键获取实体，缓存未命中时回源；不存在时返回 null
   */
  public E getEntity(Long id) {
    // 无效主键不访问缓存和数据库
    if (id == null) {
      return null;
    }
    // 关闭缓存时直接查询数据库
    if (!getIsCacheEnable()) {
      return mapper.selectById(id);
    }
    // 优先返回缓存中的实体
    Cache<Long, E> cache = getEntityCache();
    E entity = cache.get(id);
    if (entity != null) {
      return entity;
    }
    // 缓存未命中时查询数据库，仅缓存实际存在的实体
    entity = mapper.selectById(id);
    if (entity != null) {
      cache.put(id, entity);
    }
    return entity;
  }

  /**
   * 根据主键集合获取实体映射，批量补齐缓存未命中项，不包含不存在的实体
   */
  public Map<Long, E> getEntityMap(Set<Long> ids) {
    // 空集合直接返回空映射，避免执行无效的批量查询
    Map<Long, E> entityMap = new HashMap<>();
    if (ids == null || ids.isEmpty()) {
      return entityMap;
    }
    // 使用副本过滤空主键，避免修改调用方的集合
    Set<Long> missingIds = new HashSet<>(ids);
    missingIds.remove(null);
    if (missingIds.isEmpty()) {
      return entityMap;
    }
    // 开启缓存时批量读取，仅将实际命中的实体加入结果
    Cache<Long, E> cache = getIsCacheEnable() ? getEntityCache() : null;
    if (cache != null) {
      Map<Long, E> cachedEntities = cache.getAll(missingIds);
      if (cachedEntities != null) {
        for (Long id : missingIds) {
          E entity = cachedEntities.get(id);
          if (entity != null) {
            entityMap.put(id, entity);
          }
        }
      }
      missingIds.removeAll(entityMap.keySet());
    }
    // 全部命中时直接返回，不再访问数据库
    if (missingIds.isEmpty()) {
      return entityMap;
    }
    // 一次查询补齐未命中的实体，不存在的主键不加入结果
    Map<Long, E> loadedEntities = new HashMap<>();
    for (E entity : mapper.selectByIds(missingIds)) {
      loadedEntities.put(entity.getId(), entity);
    }
    entityMap.putAll(loadedEntities);
    // 批量回填查询结果，关闭缓存时不执行缓存写入
    if (cache != null && !loadedEntities.isEmpty()) {
      cache.putAll(loadedEntities);
    }
    return entityMap;
  }

  /**
   * 清除单个实体缓存
   */
  public void removeEntityCache(Long id) {
    // 空主键或关闭缓存时无需清理
    if (id == null || !getIsCacheEnable()) {
      return;
    }
    // 删除当前模块对应主键的实体缓存
    getEntityCache().remove(id);
  }

  /**
   * 批量清除实体缓存
   */
  public void removeEntityCache(Set<Long> ids) {
    // 空集合或关闭缓存时无需清理
    if (ids == null || ids.isEmpty() || !getIsCacheEnable()) {
      return;
    }
    // 使用副本过滤空主键，保留调用方的原始集合
    Set<Long> validIds = new HashSet<>(ids);
    validIds.remove(null);
    // 批量删除有效主键对应的实体缓存
    if (!validIds.isEmpty()) {
      getEntityCache().removeAll(validIds);
    }
  }

}
