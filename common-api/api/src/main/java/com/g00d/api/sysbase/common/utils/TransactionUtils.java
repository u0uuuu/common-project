package com.g00d.api.sysbase.common.utils;

import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

public final class TransactionUtils {
  private TransactionUtils() {
  }

  /**
   * 事务提交成功后执行，无事务时立即执行
   */
  public static void afterCommit(Runnable task) {
    if (!TransactionSynchronizationManager.isActualTransactionActive()) {
      task.run();
      return;
    }
    TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
      @Override
      public void afterCommit() {
        task.run();
      }
    });
  }

  /**
   * 事务回滚后执行，无事务时不执行
   */
  public static void afterRollback(Runnable task) {
    if (!TransactionSynchronizationManager.isActualTransactionActive()) {
      return;
    }
    TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
      @Override
      public void afterCompletion(int status) {
        if (status == TransactionSynchronization.STATUS_ROLLED_BACK) {
          task.run();
        }
      }
    });
  }

  /**
   * 事务完成后执行，无论提交还是回滚，无事务时立即执行
   */
  public static void afterCompletion(Runnable task) {
    if (!TransactionSynchronizationManager.isActualTransactionActive()) {
      task.run();
      return;
    }
    TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
      @Override
      public void afterCompletion(int status) {
        task.run();
      }
    });
  }
}