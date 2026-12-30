package com.g00d.api.sysbase.common.model.vo;

import java.util.List;

public interface ITreeNode<T extends ITreeNode<T>> {

  /**
   * 主键
   * 
   * @return 主键
   */
  Long getId();

  /**
   * 父节点
   * 
   * @return 父节点
   */
  Long getParentId();

  /**
   * 子节点
   * 
   * @return 子节点
   */
  List<T> getChildren();

  /**
   * 设置子节点
   * 
   * @param children 子节点
   */
  void setChildren(List<T> children);
}