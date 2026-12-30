import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import type { ApiResult } from "../types/ApiResult";
import type { PageResult } from "../types/PageResult";
import type { AxiosResponse } from "axios";
import axios from "axios";

export class CommonApi {
  /**
   * 分页查询
   */
  public static async queryPage<VO>(
    rootPath: string,
    queryObj?: object,
  ): Promise<ApiResult<PageResult<VO>>> {
    const requestPath = getRequestPath(rootPath + "/query/page");
    const req: AxiosResponse<ApiResult<PageResult<VO>>> = await axios.post(
      requestPath,
      queryObj,
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 查询列表
   */
  public static async queryList<VO>(
    rootPath: string,
    queryObj?: object,
  ): Promise<ApiResult<VO[]>> {
    const requestPath = getRequestPath(rootPath + "/query/list");
    const req: AxiosResponse<ApiResult<VO[]>> = await axios.post(
      requestPath,
      queryObj,
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 查询树
   */
  public static async queryTree<VO>(
    rootPath: string,
    queryObj?: object,
  ): Promise<ApiResult<VO[]>> {
    const requestPath = getRequestPath(rootPath + "/query/tree");
    const req: AxiosResponse<ApiResult<VO[]>> = await axios.post(
      requestPath,
      queryObj,
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 新增
   * @param createBO 要新增的数据对象
   */
  public static async create(
    rootPath: string,
    createBO: object,
  ): Promise<ApiResult<null>> {
    const requestPath = getRequestPath(rootPath + "/create");
    const req = await axios.post(requestPath, createBO);
    return req.data;
  }

  /**
   * 批量新增
   */
  public static async createBatch(
    rootPath: string,
    createBOs: object[],
  ): Promise<ApiResult<null>> {
    const requestPath = getRequestPath(rootPath + "/create/batch");
    const req = await axios.post(requestPath, createBOs);
    return req.data;
  }

  /**
   * 删除
   */
  public static async delete(
    rootPath: string,
    id: React.Key,
  ): Promise<ApiResult<null>> {
    const requestPath = getRequestPath(rootPath + "/delete");
    const req = await axios.post(requestPath, id);
    return req.data;
  }

  /**
   * 批量删除
   * @param ids 要删除的数据ID数组
   */
  public static async deleteBatch(
    rootPath: string,
    ids: React.Key[],
  ): Promise<ApiResult<null>> {
    const requestPath = getRequestPath(rootPath + "/delete/batch");
    const req = await axios.post(requestPath, ids);
    return req.data;
  }

  /**
   * 修改
   * @param updateBO 要修改的数据对象
   */
  public static async update(
    rootPath: string,
    updateBO: object,
  ): Promise<ApiResult<null>> {
    const requestPath = getRequestPath(rootPath + "/update");
    const req = await axios.post(requestPath, updateBO);
    return req.data;
  }

  /**
   * 修改状态
   * @param updateStatusBO 要修改的数据对象
   */
  public static async updateStatus(
    rootPath: string,
    updateStatusBO: object,
  ): Promise<ApiResult<null>> {
    const requestPath = getRequestPath(rootPath + "/update/status");
    const req = await axios.post(requestPath, updateStatusBO);
    return req.data;
  }
}
