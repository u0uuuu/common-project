package com.g00d.api.sysbase.common.utils;

import com.g00d.api.sysbase.common.model.vo.ITreeNode;
import com.g00d.api.sysbase.common.model.vo.ISortable;
import java.util.*;

public class ListUtils {

  /**
   * 排序
   *
   * 根据 sort 升序
   *
   * @param list 数据
   * @return 排序后的数据
   */
  public static <T> List<T> sort(List<T> list) {

    if (list == null || list.size() <= 1) {
      return list;
    }

    if (!(list.get(0) instanceof ISortable)) {
      return list;
    }

    list.sort((a, b) -> {

      Integer sortA = ((ISortable) a).getSort();
      Integer sortB = ((ISortable) b).getSort();

      if (sortA == null && sortB == null) {
        return 0;
      }

      if (sortA == null) {
        return 1;
      }

      if (sortB == null) {
        return -1;
      }

      return Integer.compare(sortA, sortB);
    });

    return list;
  }

  /**
   * 组合树
   *
   * 根据：
   * id
   * parentId
   * children
   *
   * 生成树结构
   *
   * @param list 平铺列表
   * @return 树
   */
  @SuppressWarnings({ "rawtypes", "unchecked" })
  public static <T> List<T> tree(List<T> list) {

    if (list == null || list.isEmpty()) {
      return list;
    }

    // 判断是否支持树
    if (!(list.get(0) instanceof ITreeNode)) {
      return list;
    }

    Map<Long, T> map = new HashMap<>(list.size());

    List<T> roots = new ArrayList<>();

    // 建立节点映射
    for (T item : list) {

      ITreeNode<?> node = (ITreeNode<?>) item;

      map.put(
          node.getId(),
          item);

      if (node.getChildren() == null) {

        node.setChildren(new ArrayList<>());

      }

    }

    // 建立父子关系
    for (T item : list) {

      ITreeNode<?> node = (ITreeNode<?>) item;

      Long parentId = node.getParentId();

      // 根节点
      if (parentId == null
          || !map.containsKey(parentId)) {

        roots.add(item);

        continue;
      }

      T parent = map.get(parentId);

      ITreeNode parentNode = (ITreeNode) parent;

      parentNode.getChildren().add(item);

    }

    // 如果支持排序，递归排序
    sortTreeIfSupport(roots);

    // 清理空children
    clearEmptyChildren(roots);

    return roots;
  }

  /**
   * 递归排序树
   */
  private static <T> void sortTreeIfSupport(List<T> list) {

    if (list == null || list.isEmpty()) {
      return;
    }

    if (list.get(0) instanceof ISortable) {

      sort(list);

    }

    for (T item : list) {

      if (item instanceof ITreeNode) {

        ITreeNode<?> node = (ITreeNode<?>) item;

        sortTreeIfSupport(
            (List<?>) node.getChildren());

      }

    }

  }

  /**
   * 清理空children
   */
  private static <T> void clearEmptyChildren(List<T> list) {

    if (list == null || list.isEmpty()) {
      return;
    }

    for (T item : list) {

      if (!(item instanceof ITreeNode)) {
        continue;
      }

      ITreeNode<?> node = (ITreeNode<?>) item;

      List<?> children = node.getChildren();

      if (children == null || children.isEmpty()) {

        node.setChildren(null);

        continue;
      }

      clearEmptyChildren((List<?>) children);

    }

  }
}