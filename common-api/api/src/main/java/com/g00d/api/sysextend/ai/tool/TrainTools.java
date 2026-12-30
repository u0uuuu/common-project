package com.g00d.api.sysextend.ai.tool;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

// @Component
// public class TrainTools {

//   public LocalDateTime armDateTime;

//   @Tool(description = "控制列车运行到指定地点。该工具用于用户请求列车前往某个目标地点时调用。输入目标地点名称，返回列车运行结果信息。列车开始行驶后需要调用checkTrainTask工具检查列车任务，直到完成")
//   public String runTrain(@ToolParam(description = "列车需要运行到的目标地点名称，例如北京站、上海站") String pointName,
//       @ToolParam(description = "列车名称") String trainName) {
//     armDateTime = LocalDateTime.now();
//     armDateTime = armDateTime.plusSeconds(100);
//     System.out.println("列车 " + trainName + " 正在向 " + pointName + " 行驶");
//     return "列车 " + trainName + " 正在向 " + pointName + " 行驶";
//   }

//   @Tool(description = "列车行驶过程中需要检查列车任务是否完成。该工具用于用户请求检查列车任务是否完成时调用。返回行驶进度，进度范围为0到100。")
//   public long checkTrainTask(@ToolParam(description = "列车名称") String trainName) {

//     long progress = ChronoUnit.SECONDS.between(LocalDateTime.now(), armDateTime) * 1;
//     System.out.println("检查列车进度：" + trainName + " 进度：" + progress + "%");
//     if (progress >= 100) {
//       return 100;
//     }
//     return progress;
//   }

// }

@Component
public class TrainTools {

  private final Map<String, TrainTask> trainTasks = new ConcurrentHashMap<>();

  // 列车开始行驶后需要调用checkTrainTask工具检查列车任务，直到完成
  @Tool(description = "控制列车运行到指定地点。该工具用于用户请求列车前往某个目标地点时调用。输入目标地点名称和列车名称，返回列车运行结果信息。")
  public String runTrain(
      @ToolParam(description = "列车需要运行到的目标地点名称，例如北京站、上海站") String pointName,
      @ToolParam(description = "列车名称") String trainName) {

    LocalDateTime startTime = LocalDateTime.now();

    TrainTask task = new TrainTask();
    task.setTrainName(trainName);
    task.setPointName(pointName);
    task.setStartTime(startTime);
    task.setEndTime(startTime.plusSeconds(100));

    trainTasks.put(trainName, task);

    System.out.println("列车 " + trainName + " 正在向 " + pointName + " 行驶");

    return "列车 " + trainName + " 正在向 " + pointName + " 行驶，预计100秒后到达";
  }

  @Tool(description = "列车行驶过程中需要检查列车任务是否完成。该工具用于用户请求检查列车任务是否完成时调用。返回行驶进度，进度范围为0到100。")
  public long checkTrainTask(
      @ToolParam(description = "列车名称") String trainName) {

    TrainTask task = trainTasks.get(trainName);

    if (task == null) {
      return 100;
    }

    long totalSeconds = ChronoUnit.SECONDS.between(
        task.getStartTime(),
        task.getEndTime());

    long elapsedSeconds = ChronoUnit.SECONDS.between(
        task.getStartTime(),
        LocalDateTime.now());

    long progress = elapsedSeconds * 100 / totalSeconds;

    if (progress >= 100) {
      progress = 100;
      task.setStatus("COMPLETED");
    } else {
      task.setStatus("RUNNING");
    }

    System.out.println(
        "检查列车进度：" + trainName +
            " 当前进度：" + progress + "%");

    return progress;
  }

  public static class TrainTask {

    private String trainName;

    private String pointName;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private String status = "RUNNING";

    public String getTrainName() {
      return trainName;
    }

    public void setTrainName(String trainName) {
      this.trainName = trainName;
    }

    public String getPointName() {
      return pointName;
    }

    public void setPointName(String pointName) {
      this.pointName = pointName;
    }

    public LocalDateTime getStartTime() {
      return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
      this.startTime = startTime;
    }

    public LocalDateTime getEndTime() {
      return endTime;
    }

    public void setEndTime(LocalDateTime endTime) {
      this.endTime = endTime;
    }

    public String getStatus() {
      return status;
    }

    public void setStatus(String status) {
      this.status = status;
    }
  }
}