import {
  Button,
  Checkbox,
  Dropdown,
  Flex,
  message,
  Modal,
  Pagination,
  Popover,
  Radio,
  Select,
  Space,
  Spin,
  Table,
  Tooltip,
  type ButtonProps,
  type DrawerProps,
  type FormInstance,
  type MenuProps,
  type TableColumnsType,
} from "antd";
import "../../styles/Table.css";
import { FilterForm, type FilterFormItem } from "./FilterForm";
import {
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { Container } from "../Container";
import {
  BgColorsOutlined,
  RedoOutlined,
  PrinterOutlined,
  ColumnHeightOutlined,
  SettingOutlined,
  FullscreenOutlined,
  BarsOutlined,
  AppstoreOutlined,
  VerticalAlignMiddleOutlined,
  DeleteOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { TablePaginationConfig, TableProps } from "antd/es/table";

import type {
  FilterValue,
  SorterResult,
  TableRowSelection,
} from "antd/es/table/interface";
import { ViewCreatePermission } from "@/sysbase/modules/permission/function/components/view/ViewCreatePermission";
import { ViewDeletePermission } from "@/sysbase/modules/permission/function/components/view/ViewDeletePermission";
import { PopconfirmModal } from "../PopconfirmModal";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { CommonApi } from "../../api/CommonApi";
import type { UpdateStatusBO } from "../../types/UpdateStatusBO";
import type { PageResult } from "../../types/PageResult";
import { TableColumnSettingContainer } from "./TableColumnSettingContainer";
import type { BaseVO } from "../../types/BaseVO";
import { useFullscreen } from "ahooks";
import { DrawerModal, type DrawerModalType } from "../DrawerModal";
import type { ModuleOption } from "../../types/ModuleOption";
import { isHiddenSysField } from "@/sysbase/modules/permission/field/stores/useFieldPermissionStore";
import { MessageUtil } from "../../utils/MessageUtil";
import { ApiResultCode } from "../../enums/ApiResultCode";
// import { hasSortPermission } from "@/sysbase/modules/permission/sort/stores/useSysSortPermissionStore";

export type EditMode = "create" | "update";
export type ViewModeType = "table" | "grid";
export type ActionButtonsPositionType = "left" | "right";
export type PaginationPositionType = "flex-start" | "center" | "flex-end";
export interface PageInfo {
  pageNum: number;
  pageSize: number;
}

export interface ModulePageRef<VO extends BaseVO> {
  queryRefresh: () => void;
  toggleStatus: (vo: VO) => void;
  edit: (vo: VO) => void;
  openCreateModal: () => void;
  delete: (vo: VO) => void;
  clearSelectedKeys: () => void;
}

export interface ModulePageProps<VO extends BaseVO> {
  /**
   * 引用传递
   */
  ref?: React.Ref<ModulePageRef<VO>>;

  /**
   * 模块选项
   */
  moduleOption: ModuleOption;

  /**
   * 额外查询参数
   */
  extraQueryParam?: object;

  /**
   * 额外新增参数
   */
  extraCreateParam?: object;

  /**
   * 额外更新参数
   */
  extraUpdateParam?: object;

  // =============================================================================
  /**
   * 顶部表单筛选项
   */
  filterFormItems?: FilterFormItem[];

  // =============================================================================
  /**
   * 头部区域标题
   */
  title?: ReactNode;

  /**
   * 按钮区域左侧
   */
  actionButtonsLeft?: React.ReactNode;

  /**
   * 按钮区域右侧
   */
  actionButtonsRight?: React.ReactNode;

  /**
   * 按钮区域位置
   */
  actionButtonsPosition?: ActionButtonsPositionType;

  /**
   * 是否显示新增按钮
   */
  createButton?: boolean;

  /**
   * 是否显示删除按钮
   */
  deleteButton?: boolean;

  /**
   * 是否显示展开按钮
   */
  expandButton?: boolean;

  // =============================================================================
  /**
   * 初始视图模式
   */
  defaultViewMode?: ViewModeType;

  /**
   * 是否显示视图模式切换按钮
   */
  viewModeButton?: boolean;

  /**
   * 网格视图渲染函数
   */
  gridView?: (vo: VO, index: number) => ReactNode;

  /**
   * 网格视图列数
   */
  gridColumnCount?: number;

  /**
   * 网格视图间距
   */
  gridGutter?: number;

  /**
   * 网格视图容器内边距
   */
  gridPadding?: string | number;

  // =============================================================================
  /**
   * 表格视图复选框列宽度
   */
  tableCheckboxColumnWidth?: number;

  /**
   * 表格视图列配置
   */
  tableColumns?: TableColumnsType<VO>;

  /**
   * 是否显示表格操作按钮
   */
  tableButton?: boolean;

  /**
   * 表格操作按钮样式
   */
  tableButtonVariant?: ButtonProps["variant"];

  /**
   * 表格操作按钮颜色
   */
  tableButtonColor?: ButtonProps["color"];

  /**
   * 表格视图滚动配置
   */
  tableScroll?: TableProps["scroll"];

  /**
   * 是否点击表格行选择项目
   */
  selectOnTableRowClick?: boolean;

  /**
   * 按行生成右键菜单，返回空菜单时保留浏览器默认右键菜单。
   * record 为当前右键行，selectedRowKeys 为已包含当前右键行的选中项。
   */
  tableRowContextMenuItems?: (
    record: VO,
    selectedRowKeys: React.Key[],
  ) => MenuProps["items"];

  /**
   * 点击右键菜单项，提供菜单标识及对应行数据。
   * record 为打开菜单时记录的右键行，并非所有选中行。
   */
  onTableRowContextMenuItemClick?: (key: string, record: VO) => void;

  /**
   * 表格项目选择改变回调
   */
  onTableSelectChange?: (selectedRowKeys: React.Key[]) => void;

  /**
   * 表格项目状态改变开始回调
   */
  onTableItemStatusChangeStart?: (id: React.Key) => void;

  /**
   * 表格项目状态改变结束回调
   */
  onTableItemStatusChangeFinish?: (id: React.Key) => void;

  // =============================================================================
  /**
   * 分页器位置
   */
  paginationPosition?: PaginationPositionType;

  /**
   * 分页器改变回调
   */
  onPaginationChange?: (pageInfo: PageInfo) => void;

  // =============================================================================
  /**
   * 编辑窗口表单容器
   */
  drawerContainer?: DrawerProps["getContainer"];

  /**
   * 编辑窗口表单渲染函数
   */
  editModalForm?: (handleSubmit: (values: object) => void) => React.ReactNode;

  /**
   * 编辑窗口表单宽度
   */
  editModalFormWidth?: "default" | "large" | number | string;

  /**
   * 编辑窗口表单实例
   */
  editFormInstance?: FormInstance;

  /**
   * 编辑窗口表单打开后回调
   */
  onEditModalAfterOpenChange?: (open: boolean) => void;

  // =============================================================================
}

export function ModulePage<VO extends BaseVO>(props: ModulePageProps<VO>) {
  const {
    ref,
    moduleOption,
    extraQueryParam,
    extraCreateParam,
    extraUpdateParam,

    filterFormItems,

    title,
    actionButtonsLeft,
    actionButtonsRight,
    actionButtonsPosition = "right",
    createButton = true,
    deleteButton = true,
    expandButton = true,

    defaultViewMode = "table",
    viewModeButton = false,
    gridView,
    gridColumnCount = 4,
    gridGutter = 20,
    gridPadding = 20,

    tableCheckboxColumnWidth = 39,
    tableColumns,
    tableButton = true,
    tableButtonVariant = "outlined",
    tableButtonColor = "default",
    tableScroll = {
      x: "3000px",
      y: "100%",
      // y: virtual ? (tableDomSize?.height || 100) - 60 : "100%",
    },
    selectOnTableRowClick = false,
    tableRowContextMenuItems,
    onTableSelectChange,
    onTableRowContextMenuItemClick,
    onTableItemStatusChangeStart,
    onTableItemStatusChangeFinish,

    paginationPosition = "center",
    onPaginationChange,

    drawerContainer,
    editModalForm,
    editModalFormWidth = 600,
    editFormInstance,
    onEditModalAfterOpenChange,
  } = props;

  // eslint-disable-next-line react-hooks/purity
  console.log(moduleOption.module, "组件刷新", Math.floor(Math.random() * 100));

  type Column = TableColumnsType[number];
  type ColumnSetting = Partial<Pick<Column, "width" | "fixed" | "hidden">>;

  const [columnSettings, setColumnSettings] = useState<
    Record<string, ColumnSetting>
  >({});

  const [columnOrder, setColumnOrder] = useState<string[]>([]);

  // 始终保留父组件最新的 render
  const localColumns = useMemo(() => {
    const columns = (tableColumns ?? [])
      .filter((column) => {
        const field = "dataIndex" in column ? (column.dataIndex as string) : "";
        return !isHiddenSysField(moduleOption.module, field) && !column.hidden;
      })
      .map((column) => {
        // const field = "dataIndex" in column ? (column.dataIndex as string) : "";
        return {
          ...column,
          ...columnSettings[String(column.key)],
          // sorter: hasSortPermission(moduleOption.module, field),
        };
      });

    if (columnOrder.length === 0) return columns;

    const order = new Map(columnOrder.map((key, index) => [key, index]));

    return columns.sort(
      (a, b) =>
        (order.get(String(a.key)) ?? columnOrder.length) -
        (order.get(String(b.key)) ?? columnOrder.length),
    );
  }, [tableColumns, columnSettings, columnOrder, moduleOption.module]);

  const updateColumn = (index: number, patch: ColumnSetting) => {
    const key = String(localColumns[index].key);

    setColumnSettings((previous) => ({
      ...previous,
      [key]: { ...previous[key], ...patch },
    }));
  };

  //支持排序的字段
  const sortFieldItems = useMemo(() => {
    const items = [
      {
        label: "排序列: 无",
        key: "",
        value: "",
      },
    ];
    (tableColumns ?? []).forEach((column) => {
      if (column.sorter) {
        items.push({
          label: column.title as string,
          key: column.key as string,
          value: column.key as string,
        });
      }
    });
    return items;
  }, [tableColumns]);

  //消息提示
  const [messageApi, messageContextHolder] = message.useMessage();

  //信息提示框
  const [modalApi, modalContextHolder] = Modal.useModal();

  // 显示模式
  const [viewMode, setViewMode] = useState<ViewModeType>(defaultViewMode);

  //表格密度
  const [tableSize, setTableSize] = useState<"small" | "middle" | "large">(
    "large",
  );

  //查询参数
  const [filterParam, setFilterParam] = useState({});

  //Api函数——查询
  const queryApi = async (qo: object) => {
    //分页查询
    if (moduleOption.queryType == "page") {
      const res = await CommonApi.queryPage<VO>(moduleOption.apiRootPath, qo);
      onPaginationChange?.({
        pageNum: res.data.pageNum,
        pageSize: res.data.pageSize,
      });
      return res.data;
    }

    //列表查询
    if (moduleOption.queryType == "list") {
      const res = await CommonApi.queryList<VO>(moduleOption.apiRootPath, qo);
      onPaginationChange?.({ pageNum: 1, pageSize: 10 });
      return {
        pageNum: 1,
        pageSize: 10,
        total: 0,
        list: res.data,
      };
    }

    //树查询
    if (moduleOption.queryType == "tree") {
      const res = await CommonApi.queryTree<VO>(moduleOption.apiRootPath, qo);
      onPaginationChange?.({ pageNum: 1, pageSize: 10 });
      return {
        pageNum: 1,
        pageSize: 10,
        total: 0,
        list: res.data,
      };
    }

    return undefined;
  };

  const [sortInfo, setSortInfo] = useState({
    sortField: "",
    sortOrder: "",
  });

  const [pageInfo, setPageInfo] = useState({
    pageNum: 1,
    pageSize: 10,
  });

  // 查询参数
  const queryParams = {
    sortField: sortInfo.sortField,
    sortOrder: sortInfo.sortOrder,
    pageNum: pageInfo.pageNum,
    pageSize: pageInfo.pageSize,
    ...filterParam,
    ...extraQueryParam,
  };

  const queryKey = [moduleOption.module, queryParams];

  //查询函数
  const {
    data: queryData,
    isFetching: queryLoading,
    refetch: queryRefetch,
  } = useQuery({
    queryKey,
    queryFn: () => queryApi(queryParams),
    enabled: true,
    refetchOnWindowFocus: false,
    gcTime: 0,
    staleTime: 0,
    placeholderData: keepPreviousData,
  });

  const { total, list: voList } = queryData || {
    pageNum: 1,
    pageSize: 10,
    total: 0,
    list: [],
  };

  // 新增函数
  const { mutate: createItem, isPending: createLoading } = useMutation({
    mutationFn: (createBO: object) =>
      CommonApi.create(moduleOption.apiRootPath, createBO),
    onSuccess: (data) => {
      if (data.code == ApiResultCode.Ok) {
        messageApi.success("新增成功");
        setEditModalOpen(false);
        queryRefetch();
      } else {
        MessageUtil.showApiResult(data);
      }
    },
  });

  // 删除函数
  const { mutate: deleteItems, isPending: deleteLoading } = useMutation({
    mutationFn: (ids: React.Key[]) =>
      CommonApi.deleteBatch(moduleOption.apiRootPath, ids),
    onSuccess: (data) => {
      onSelectChange?.([]);
      if (data.code == ApiResultCode.Ok) {
        messageApi.success("删除成功");
        queryRefetch();
      } else {
        MessageUtil.showApiResult(data);
      }
    },
  });

  // 更新函数
  const { mutate: updateItem, isPending: updateLoading } = useMutation({
    mutationFn: (updateBO: object) =>
      CommonApi.update(moduleOption.apiRootPath, updateBO),
    onSuccess: (data) => {
      if (data.code == ApiResultCode.Ok) {
        messageApi.success("更新成功");
        setEditModalOpen(false);
        queryRefetch();
      } else {
        MessageUtil.showApiResult(data);
      }
    },
  });

  const queryClient = useQueryClient();

  const localToggleItemStatus = (updateStatusBO: UpdateStatusBO) => {
    type TreeRow = VO & {
      children?: TreeRow[];
    };

    const updateRows = (rows: TreeRow[]): TreeRow[] =>
      rows.map((row) => {
        const children = row.children ? updateRows(row.children) : undefined;

        return {
          ...row,
          ...(row.id === updateStatusBO.id
            ? { status: updateStatusBO.status }
            : {}),
          ...(children ? { children } : {}),
        };
      });

    queryClient.setQueryData<PageResult<VO>>(queryKey, (old) => {
      if (!old) return old;

      return {
        ...old,
        list: updateRows(old.list as TreeRow[]),
      };
    });
  };

  // 更新状态函数
  const { mutate: updateItemStatus } = useMutation({
    mutationFn: (updateStatusBO: UpdateStatusBO) =>
      CommonApi.updateStatus(moduleOption.apiRootPath, updateStatusBO),
    // 请求前
    onMutate: (updateStatusBO) => {
      onTableItemStatusChangeStart?.(updateStatusBO.id);
    },
    // 请求成功
    onSuccess: (data, updateStatusBO) => {
      if (data.code == ApiResultCode.Ok) {
        localToggleItemStatus(updateStatusBO);
      } else {
        MessageUtil.showApiResult(data);
      }
    },
    // 请求后
    onSettled: (_data, _error, updateStatusBO) => {
      onTableItemStatusChangeFinish?.(updateStatusBO.id);
    },
  });

  //全屏
  const fullscreenRef = useRef(null);
  const [, { enterFullscreen }] = useFullscreen(fullscreenRef);

  const deleteConfirmType = "modal";

  //操作按钮区
  const [expandedRowKeys, setExpandedRowKeys] = useState<readonly React.Key[]>(
    [],
  );
  const [expandAll, setExpandAll] = useState(false);
  const expandAllHandler = () => {
    if (!expandAll) {
      setExpandedRowKeys(getAllKeys(voList as { id: React.Key }[]));
    } else {
      setExpandedRowKeys([]);
    }
    setExpandAll(!expandAll);
  };

  // 获取所有节点key
  const getAllKeys = <T extends { id: React.Key }>(
    data: T[],
    childrenKey: keyof T = "children" as keyof T,
  ): React.Key[] => {
    const keys: React.Key[] = [];
    data.forEach((item) => {
      keys.push(item.id);
      const children = item[childrenKey];
      if (Array.isArray(children)) {
        keys.push(...getAllKeys(children, childrenKey));
      }
    });

    return keys;
  };

  //点击删除按钮通过确认框确认后的操作
  const deleteButtonClickHandler = () => {
    handleDelete(selectedRowKeys);
  };

  //执行删除操作
  const handleDelete = (ids: React.Key[]) => {
    if (ids == null || ids.length == 0) return;

    if (deleteConfirmType == "modal") {
      //删除确认框是模态框类型，在删除前要先弹出模态框，用户确认后才执行删除操作
      modalApi.confirm({
        title: "提示",
        content: "您确定要删除吗？",
        okText: "确定",
        cancelText: "取消",
        centered: true,
        mask: { blur: false },
        onOk: () => deleteItems(ids),
        onCancel: () => {},
      });
    } else if (deleteConfirmType == "pop") {
      //删除确认框是弹出框类型，直接执行发送删除请求，因为在之前已经弹出过弹出框了
      deleteItems(ids);
    }
  };

  // 表格加载状态
  const tableLoading = {
    spinning: queryLoading || deleteLoading,
    description: deleteLoading ? "删除中..." : "加载中...",
  };

  // //表格行选择
  // const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  // const onSelectChange = useCallback(
  //   (newSelectedRowKeys: React.Key[]) => {
  //     setSelectedRowKeys(newSelectedRowKeys);
  //     onTableSelectChange?.(newSelectedRowKeys);
  //   },
  //   [onTableSelectChange, setSelectedRowKeys],
  // );
  // const rowSelection = useMemo(() => {
  //   if (tableCheckboxColumnWidth > 0) {
  //     const row: TableRowSelection<VO> = {
  //       align: "center",
  //       columnWidth: tableCheckboxColumnWidth,
  //       selectedRowKeys: selectedRowKeys,
  //       onChange: onSelectChange,
  //       fixed: true,
  //       preserveSelectedRowKeys: false,
  //     };
  //     return row;
  //   } else {
  //     return undefined;
  //   }
  // }, [tableCheckboxColumnWidth, selectedRowKeys, onSelectChange]);
  // 表格行选择
  // const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // const onSelectChange = useCallback(
  //   (newSelectedRowKeys: React.Key[]) => {
  //     setSelectedRowKeys(newSelectedRowKeys);
  //     onTableSelectChange?.(newSelectedRowKeys);
  //   },
  //   [onTableSelectChange, setSelectedRowKeys],
  // );

  // const rowSelection = useMemo<TableRowSelection<VO> | undefined>(() => {
  //   if (tableCheckboxColumnWidth <= 0) {
  //     return undefined;
  //   }

  //   return {
  //     align: "center",
  //     columnWidth: tableCheckboxColumnWidth,
  //     selectedRowKeys,
  //     onChange: onSelectChange,
  //     fixed: true,
  //     preserveSelectedRowKeys: false,
  //   };
  // }, [tableCheckboxColumnWidth, selectedRowKeys, onSelectChange]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
    onTableSelectChange?.(newSelectedRowKeys);
  };

  const rowSelection: TableRowSelection<VO> = {
    align: "center",
    columnWidth: tableCheckboxColumnWidth,
    hideSelectAll: tableCheckboxColumnWidth > 0 ? false : true,
    selectedRowKeys,
    onChange: onSelectChange,
    fixed: true,
    preserveSelectedRowKeys: false,
  };

  /**
   * 判断点击位置是否落在非空文字区域内。
   */
  function isClickOnText(
    container: Element,
    clientX: number,
    clientY: number,
  ): boolean {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const range = document.createRange();

    let node = walker.nextNode();

    while (node) {
      if (node.textContent?.trim()) {
        range.selectNodeContents(node);

        for (const rect of range.getClientRects()) {
          if (
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom
          ) {
            return true;
          }
        }
      }

      node = walker.nextNode();
    }

    return false;
  }

  // 记录最近一次打开右键菜单的行，菜单项点击时通过 ref 读取对应数据。
  const contextRecordRef = useRef<VO | null>(null);
  // 整张表格共用一份菜单配置，每次右键时按当前行及选中项重新生成。
  const [contextMenuItems, setContextMenuItems] = useState<MenuProps["items"]>(
    [],
  );
  // 受控管理菜单显隐，便于选择菜单项或滚动表格时主动关闭。
  const [contextMenuOpen, setContextMenuOpen] = useState(false);

  // 同时提供行右键事件和原有的左键选中事件。
  const onTableRow: TableProps<VO>["onRow"] = (record: VO) => ({
    onContextMenu: (event: ReactMouseEvent<HTMLElement>) => {
      let nextSelectedRowKeys = selectedRowKeys;
      if (tableCheckboxColumnWidth == 0) {
        // 不是多选状态，只选中这一行
        nextSelectedRowKeys = [record.id];
      } else {
        // 将未选中的右键行加入选中集合，保留其他已选中行。
        if (!nextSelectedRowKeys.includes(record.id)) {
          nextSelectedRowKeys = [...nextSelectedRowKeys, record.id];
        }
      }
      onSelectChange(nextSelectedRowKeys);

      // 使用本次计算出的选中项生成菜单，避免读取到尚未更新的 React 状态。
      const items = tableRowContextMenuItems?.(record, nextSelectedRowKeys);
      // 未配置菜单，或菜单仅包含空项、分隔线时，不打开自定义菜单。
      if (
        !items?.some(
          (item) => item && !("type" in item && item.type === "divider"),
        )
      ) {
        contextRecordRef.current = null;
        setContextMenuOpen(false);
        // 仅阻止事件传给 Dropdown，不阻止浏览器默认右键菜单。
        event.stopPropagation();
        return;
      }

      // 有有效菜单时才拦截浏览器菜单，并保存本次菜单对应的数据。
      event.preventDefault();
      contextRecordRef.current = record;
      setContextMenuItems(items);
      // 冒泡给外层 Dropdown，让 antd 在鼠标位置打开菜单。
    },
    onClick: (event: ReactMouseEvent<HTMLElement>) => {
      if (!selectOnTableRowClick || !rowSelection || event.defaultPrevented) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      // 点击交互区域，不切换选中。
      if (
        target.closest(
          'a, button, input, select, textarea, [role="button"], ' +
            '[role="checkbox"], [contenteditable], ' +
            ".ant-table-selection-column, .ant-table-row-expand-icon, " +
            "[data-row-click-ignore]",
        )
      ) {
        return;
      }

      const cell = target.closest("td");
      if (!cell || !event.currentTarget.contains(cell)) {
        return;
      }

      // 点击文字，不切换选中；文字旁的空白仍然可以点击。
      if (isClickOnText(cell, event.clientX, event.clientY)) {
        return;
      }

      // 拖动选择文字时，也不切换行选中状态。
      if (window.getSelection()?.toString()) {
        return;
      }

      // 如果右键菜单打开了，不切换选中, 而是关闭菜单
      if (contextMenuOpen) {
        return;
      }

      let nextKeys = [];
      if (tableCheckboxColumnWidth > 0) {
        // 点击行，切换选中状态，保留其他选中行。
        nextKeys = selectedRowKeys.includes(record.id)
          ? selectedRowKeys.filter((key) => key !== record.id)
          : [...selectedRowKeys, record.id];
      } else {
        // 点击行，切换选中状态，不保留其他选中行。
        nextKeys = selectedRowKeys.includes(record.id) ? [] : [record.id];
      }
      onSelectChange(nextKeys);
    },
  });

  //表格分页、排序、筛选变化时触发
  const onTableChangeHandler = (
    _pagination: TablePaginationConfig,
    _filters: Record<string, FilterValue | null>,
    sorter: SorterResult<VO> | SorterResult<VO>[],
  ) => {
    const sortField = (sorter as SorterResult<VO>).field as string;
    const sortOrder = (sorter as SorterResult<VO>).order as string;
    setSortInfo({ sortField, sortOrder });
  };

  // 分页变化时触发
  const onPaginationChangeHandler = (pageNum: number, pageSize: number) => {
    setPageInfo({ pageNum, pageSize });
  };

  const editModalType = "drawer" as DrawerModalType;
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editModalTitle, setEditModalTitle] = useState("");
  const [editMode, setEditMode] = useState<EditMode>("create");
  const [editObject, setEditObject] = useState<VO | null>(null);

  const editModalLoading = {
    spinning: createLoading || updateLoading,
    description: "提交中...",
  };

  //编辑窗口点击确认后，执行此函数，内部表单提交
  const editModalFormSubmit = (values: object) => {
    //根据类型执行添加或更新
    if (editMode == "create") {
      const createBO = { ...values, ...extraCreateParam };
      createItem(createBO);
    } else if (editMode == "update") {
      const updateBO = { id: editObject?.id, ...values, ...extraUpdateParam };
      updateItem(updateBO);
    }
  };

  const openCreateModal = () => {
    editFormInstance?.resetFields();
    setEditModalTitle("新增" + moduleOption.name);
    setEditMode("create");
    setEditModalOpen(true);
  };

  const edit = (vo: VO) => {
    editFormInstance?.resetFields();
    editFormInstance?.setFieldsValue(vo);
    setEditModalTitle("修改" + moduleOption.name);
    setEditMode("update");
    setEditModalOpen(true);
    setEditObject(vo);
  };

  const editModalOkHandler = () => {
    editFormInstance?.submit();
  };

  const editModalCancelHandler = () => {
    if (editModalLoading.spinning) return;
    setEditModalOpen(false);
  };

  //对外暴露方法
  useImperativeHandle(ref, () => ({
    queryRefresh: () => queryRefetch(),
    toggleStatus: (originalVO: VO) => {
      const updateStatusBO: UpdateStatusBO = {
        id: originalVO.id,
        status: (originalVO as unknown as UpdateStatusBO).status == 1 ? 0 : 1,
      };
      updateItemStatus(updateStatusBO);
    },
    edit: (vo: VO) => {
      edit(vo);
    },
    openCreateModal: () => {
      openCreateModal();
    },
    delete: (vo: VO) => {
      deleteItems([vo.id]);
    },
    clearSelectedKeys: () => {
      setSelectedRowKeys([]);
      onSelectChange([]);
    },
  }));

  const [tableZebra, setTableZebra] = useState(false);
  const [tableBorder, setTableBorder] = useState(false);

  // 预置按钮
  const actionButtons = (
    <Space>
      {/* 操作按钮左侧区域 */}
      {actionButtonsLeft}

      {/* 创建按钮 */}
      {createButton && (
        <ViewCreatePermission moduleKey={moduleOption.module}>
          <Button
            type="primary"
            onClick={() => {
              openCreateModal();
            }}
            loading={createLoading}
            icon={<PlusOutlined />}
          >
            新增
          </Button>
        </ViewCreatePermission>
      )}

      {/* 删除按钮 */}
      {viewMode == "table" && deleteButton && (
        <ViewDeletePermission moduleKey={moduleOption.module}>
          <PopconfirmModal
            title="提示"
            description="您确定要删除吗？"
            isHidden={() => {
              if (deleteConfirmType == "modal") {
                return true;
              } else if (deleteConfirmType == "pop") {
                if (selectedRowKeys.length == 0) {
                  return true;
                } else {
                  return false;
                }
              }
              return false;
            }}
            onConfirm={() => {
              deleteButtonClickHandler();
            }}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              loading={deleteLoading}
            >
              {selectedRowKeys.length == 0
                ? "删除"
                : "删除 (已选" + selectedRowKeys.length + "项)"}
            </Button>
          </PopconfirmModal>
        </ViewDeletePermission>
      )}

      {/* 展开按钮 */}
      {viewMode == "table" &&
        moduleOption.queryType == "tree" &&
        expandButton && (
          <Button
            type="default"
            onClick={expandAllHandler}
            icon={
              expandAll ? (
                <VerticalAlignMiddleOutlined />
              ) : (
                <ColumnHeightOutlined />
              )
            }
          >
            {expandAll ? "折叠" : "展开"}
          </Button>
        )}

      {/* 操作按钮右侧区域 */}
      {actionButtonsRight}
    </Space>
  );

  return (
    <>
      {messageContextHolder}
      {modalContextHolder}
      <div
        style={{
          height: "100%",
          width: "100%",
          padding: "12px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* 顶部筛选表单 */}
        {filterFormItems && filterFormItems.length > 0 && (
          <div>
            <FilterForm
              module={moduleOption.module}
              formItems={filterFormItems}
              gutter={12}
              collapsedCount={3}
              collapseButtonVisible={true}
              loading={queryLoading}
              onSearch={(values) => {
                // 处理筛选表单提交
                setFilterParam({ ...values });
                setPageInfo({ ...pageInfo, pageNum: 1 });
              }}
            />
          </div>
        )}

        {/* 数据区域 */}
        <div style={{ flex: "1", overflow: "hidden" }}>
          <Container
            style={{
              overflow: "hidden",
              width: "100%",
              height: "100%",
            }}
          >
            <Flex
              vertical={true}
              align="stretch"
              style={{
                height: "100%",
                width: "100%",
                overflow: "hidden",
                padding: "12px",
              }}
            >
              {/* 头部区 */}
              <Flex
                justify="space-between"
                align="center"
                flex={"0 0 auto"}
                style={{ padding: "0px 0px 12px 0px" }}
              >
                {/* 表格标题区域 */}
                <Space>
                  {title && (
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        // transform: "translateY(10px)",
                      }}
                    >
                      {title}
                    </div>
                  )}
                  {actionButtonsPosition === "left" && <>{actionButtons}</>}
                </Space>

                {/* 操作按钮区域 */}
                <Space>
                  {/* 自定义按钮 */}
                  {actionButtonsPosition === "right" && <>{actionButtons}</>}

                  {/* 分割线 */}
                  {/* {viewMode == "list" && (
                          <Divider vertical style={{ margin: "0px 3px" }} />
                        )} */}

                  {/* 排序选择 */}
                  {viewMode == "grid" && (
                    <Space style={{ marginLeft: 12 }}>
                      {/* <div>排序列</div> */}
                      <Select
                        value={sortInfo.sortField}
                        style={{ width: 150 }}
                        options={sortFieldItems}
                        onChange={(value) => {
                          if (value == "") {
                            setSortInfo({ sortField: "", sortOrder: "" });
                          } else {
                            if (sortInfo.sortOrder == "") {
                              setSortInfo({
                                sortField: value,
                                sortOrder: "ascend",
                              });
                            } else {
                              setSortInfo({
                                sortField: value,
                                sortOrder: sortInfo.sortOrder,
                              });
                            }
                          }
                        }}
                      />
                      {/* <div>排序方向</div> */}
                      <Select
                        value={sortInfo.sortOrder}
                        style={{ width: 150 }}
                        options={[
                          { value: "", label: "排序方向: 无" },
                          { value: "ascend", label: "升序" },
                          { value: "descend", label: "降序" },
                        ]}
                        onChange={(value) => {
                          if (value == "") {
                            setSortInfo({ sortField: "", sortOrder: "" });
                          } else {
                            if (sortInfo.sortField == "") {
                              if (sortFieldItems.length > 1) {
                                setSortInfo({
                                  sortField: sortFieldItems[1].value,
                                  sortOrder: value,
                                });
                              }
                            } else {
                              setSortInfo({
                                sortField: sortInfo.sortField,
                                sortOrder: value,
                              });
                            }
                          }
                        }}
                      />
                    </Space>
                  )}

                  {/* 分割线 */}
                  {/* <Divider vertical style={{ margin: "0px 3px" }} /> */}

                  {/* 表格按钮 */}
                  {tableButton && (
                    <Space style={{ marginLeft: 12 }}>
                      {/* 表格样式 */}
                      {viewMode == "table" && (
                        <Dropdown
                          trigger={["click"]}
                          placement="bottom"
                          // arrow={{ pointAtCenter: true }}
                          menu={{
                            items: [
                              {
                                key: "tableBorder",
                                label: (
                                  <Checkbox checked={tableBorder}>
                                    边框
                                  </Checkbox>
                                ),
                              },
                              {
                                key: "tableZebra",
                                label: (
                                  <Checkbox checked={tableZebra}>
                                    斑马纹
                                  </Checkbox>
                                ),
                              },
                            ],
                            selectable: true,
                            multiple: true,
                            onSelect: (e) => {
                              if (e.key === "tableBorder") {
                                setTableBorder(true);
                              } else if (e.key === "tableZebra") {
                                setTableZebra(true);
                              }
                            },
                            onDeselect: (e) => {
                              if (e.key === "tableBorder") {
                                setTableBorder(false);
                              } else if (e.key === "tableZebra") {
                                setTableZebra(false);
                              }
                            },
                          }}
                        >
                          <Tooltip title="表格样式">
                            <Button
                              icon={
                                <BgColorsOutlined
                                  style={{
                                    transform:
                                      "translate(0px, 0px) scale(1.2, 1.2)",
                                  }}
                                />
                              }
                              color={tableButtonColor}
                              variant={tableButtonVariant}
                              style={{ aspectRatio: "1/1", padding: 0 }}
                            ></Button>
                          </Tooltip>
                        </Dropdown>
                      )}

                      {/* 刷新按钮 */}
                      <Tooltip title="刷新">
                        <Button
                          icon={
                            <RedoOutlined
                              style={{
                                transform:
                                  "translate(0px, 0px) scale(1.1, 1.1)",
                              }}
                            />
                          }
                          color={tableButtonColor}
                          variant={tableButtonVariant}
                          loading={queryLoading}
                          style={{
                            aspectRatio: "1/1",
                            padding: 0,
                            // cursor: isLoading ? "not-allowed" : "pointer",
                          }}
                          onClick={() => {
                            if (tableLoading.spinning == false) {
                              queryRefetch();
                            }
                          }}
                        ></Button>
                      </Tooltip>

                      {/* 打印按钮 */}
                      {viewMode == "table" && (
                        <Tooltip title="打印">
                          <Button
                            icon={
                              <PrinterOutlined
                                style={{
                                  transform:
                                    "translate(0px, 0px) scale(1.1, 1.1)",
                                }}
                              />
                            }
                            color={tableButtonColor}
                            variant={tableButtonVariant}
                            style={{ aspectRatio: "1/1", padding: 0 }}
                          ></Button>
                        </Tooltip>
                      )}

                      {/* 表格行高度 */}
                      {viewMode == "table" && (
                        <Dropdown
                          trigger={["click"]}
                          placement="bottom"
                          // arrow={{ pointAtCenter: true }}
                          menu={{
                            items: [
                              {
                                key: "large",
                                label: (
                                  <div style={{ width: "70px" }}>宽松</div>
                                ),
                              },
                              {
                                key: "middle",
                                label: "中等",
                              },
                              {
                                key: "small",
                                label: "紧凑",
                              },
                            ],
                            selectable: true,
                            selectedKeys: [tableSize],
                            onClick: (e) => {
                              setTableSize(
                                e.key as "small" | "middle" | "large",
                              );
                            },
                          }}
                        >
                          <Tooltip title="密度">
                            <Button
                              icon={
                                <ColumnHeightOutlined
                                  style={{
                                    transform:
                                      "translate(0px, 0px) scale(1.1, 1.1)",
                                  }}
                                />
                              }
                              color={tableButtonColor}
                              variant={tableButtonVariant}
                              style={{ aspectRatio: "1/1", padding: 0 }}
                            ></Button>
                          </Tooltip>
                        </Dropdown>
                      )}

                      {/* 列设置按钮 */}
                      {viewMode == "table" && (
                        <Popover
                          placement="bottomRight"
                          trigger="click"
                          content={
                            <TableColumnSettingContainer
                              columns={localColumns}
                              onColumnsChange={(columns) =>
                                setColumnOrder(
                                  columns.map((column) => String(column.key)),
                                )
                              }
                              onColumnWidthChange={(index, width) =>
                                updateColumn(index, { width })
                              }
                              onColumnFixedChange={(index, fixed) =>
                                updateColumn(index, {
                                  fixed: fixed as Column["fixed"],
                                })
                              }
                              onColumnHiddenChange={(index, hidden) =>
                                updateColumn(index, { hidden })
                              }
                              onSelectAllColumns={(selected) => {
                                setColumnSettings((previous) => {
                                  const next = { ...previous };

                                  localColumns.forEach((column) => {
                                    const key = String(column.key);
                                    next[key] = {
                                      ...next[key],
                                      hidden: !selected,
                                    };
                                  });

                                  return next;
                                });
                              }}
                              onResetColumns={() => {
                                setColumnSettings({});
                                setColumnOrder([]);
                              }}
                            />
                          }
                          arrow={false}
                        >
                          <Tooltip title="列设置">
                            <Button
                              icon={
                                <SettingOutlined
                                  style={{
                                    transform:
                                      "translate(0px, 0px) scale(1.1, 1.1)",
                                  }}
                                />
                              }
                              color={tableButtonColor}
                              variant={tableButtonVariant}
                              style={{ aspectRatio: "1/1", padding: 0 }}
                            ></Button>
                          </Tooltip>
                        </Popover>
                      )}

                      {/* 全屏按钮 */}
                      <Tooltip title="全屏">
                        <Button
                          icon={
                            <FullscreenOutlined
                              style={{
                                transform:
                                  "translate(0px, 0px) scale(1.1, 1.1)",
                              }}
                            />
                          }
                          color={tableButtonColor}
                          variant={tableButtonVariant}
                          style={{ aspectRatio: "1/1", padding: 0 }}
                          onClick={() => {
                            enterFullscreen();
                          }}
                        ></Button>
                      </Tooltip>
                    </Space>
                  )}

                  {/* 分割线 */}
                  {/* <Divider vertical style={{ margin: "0px 3px" }} /> */}

                  {/* 视图切换按钮 */}
                  {viewModeButton && gridView && (
                    <Radio.Group
                      style={{ marginLeft: 12 }}
                      defaultValue={viewMode}
                      buttonStyle="solid"
                      onChange={(e) => {
                        setViewMode(e.target.value);
                        // onViewModeChange?.(e.target.value);
                      }}
                    >
                      <Tooltip placement="top" title={"表格视图"} arrow={true}>
                        <Radio.Button value="table">
                          <BarsOutlined
                            style={{
                              transform: "translate(0px, 0px) scale(1.2, 1.2)",
                            }}
                          />
                        </Radio.Button>
                      </Tooltip>

                      <Tooltip placement="top" title={"卡片视图"} arrow={true}>
                        <Radio.Button value="grid">
                          <AppstoreOutlined
                            style={{
                              transform: "translate(0px, 0px) scale(1.2, 1.2)",
                            }}
                          />
                        </Radio.Button>
                      </Tooltip>
                    </Radio.Group>
                  )}
                </Space>
              </Flex>

              {/* 数据区 */}
              <Flex
                ref={fullscreenRef}
                flex={"1"}
                style={{
                  overflow: "hidden",
                  backgroundColor: "white",
                }}
              >
                {/* 表格视图：所有数据行共用一个 antd 右键菜单。 */}
                {viewMode == "table" && (
                  <Dropdown
                    // 只有配置了行菜单的模块才启用右键触发。
                    trigger={tableRowContextMenuItems ? ["contextMenu"] : []}
                    open={contextMenuOpen}
                    onOpenChange={setContextMenuOpen}
                    menu={{
                      items: contextMenuItems,
                      onClick: ({
                        key,
                        domEvent,
                      }: Parameters<NonNullable<MenuProps["onClick"]>>[0]) => {
                        // 菜单通过 Portal 渲染，阻止点击沿 React 组件树继续冒泡。
                        domEvent.stopPropagation();
                        setContextMenuOpen(false);
                        // 回传打开菜单时的行，避免操作目标随鼠标所在位置变化。
                        const record = contextRecordRef.current;
                        if (record) {
                          onTableRowContextMenuItemClick?.(key, record);
                        }
                      },
                    }}
                  >
                    <div
                      style={{ width: "100%", height: "100%" }}
                      // 滚动后行位置发生变化，关闭仍停留在原鼠标位置的菜单。
                      onScrollCapture={() => setContextMenuOpen(false)}
                      onContextMenuCapture={(event) => {
                        // 捕获阶段先判断右键是否来自真实数据行。
                        const target = event.target;
                        const row =
                          target instanceof Element
                            ? target.closest(
                                ".ant-table-tbody > tr.ant-table-row",
                              )
                            : null;

                        // 表头、无数据区域及 Portal 菜单不触发行菜单；
                        // contains 用于排除不属于当前表格 DOM 的 Portal 内容。
                        if (!row || !event.currentTarget.contains(row)) {
                          contextRecordRef.current = null;
                          setContextMenuOpen(false);
                          event.stopPropagation();
                        }
                      }}
                    >
                      <Table<VO>
                        // ref={tableRef}
                        style={{ width: "100%", height: "100%" }}
                        columns={localColumns}
                        rowKey="id"
                        dataSource={voList}
                        pagination={false}
                        size={tableSize}
                        // virtual={virtual}
                        bordered={tableBorder}
                        tableLayout="fixed"
                        className="striped-table"
                        rowClassName={(_, index) =>
                          tableZebra && index % 2 === 1
                            ? "table-row-striped"
                            : ""
                        }
                        scroll={tableScroll}
                        rowSelection={rowSelection}
                        onRow={onTableRow}
                        onChange={onTableChangeHandler}
                        loading={tableLoading}
                        expandable={{
                          expandedRowKeys: expandedRowKeys,
                          onExpandedRowsChange(keys) {
                            setExpandedRowKeys(keys);
                          },
                          childrenColumnName: "children",
                        }}
                      />
                    </div>
                  </Dropdown>
                )}

                {/* 卡片视图 */}
                {viewMode == "grid" && (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      position: "relative",
                    }}
                  >
                    {/* 滚动条容器 */}
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        overflow: "auto",
                      }}
                    >
                      {/* 卡片区域 */}
                      <Flex
                        style={{
                          width: "100%",
                          padding: gridPadding,
                        }}
                        wrap={true}
                        gap={gridGutter}
                      >
                        {voList.map((vo, index) => (
                          <Flex
                            key={(vo as { id: string }).id}
                            flex={`0 1 calc(${100 / gridColumnCount}% - ${(gridGutter * (gridColumnCount - 1)) / gridColumnCount}px)`}
                          >
                            {gridView?.(vo, index)}
                          </Flex>
                        ))}
                      </Flex>
                    </div>

                    {/* Loading区域 */}
                    {tableLoading.spinning && (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          position: "absolute",
                          top: 0,
                          left: 0,
                          zIndex: 2,
                          backgroundColor: "rgba(255,255,255,0.2)",
                        }}
                      >
                        <Spin
                          style={{ width: "100%", height: "100%" }}
                          spinning={tableLoading.spinning}
                          description={tableLoading.description}
                        >
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                            }}
                          ></div>
                        </Spin>
                      </div>
                    )}
                  </div>
                )}
              </Flex>

              {/* 分页区 */}
              {moduleOption.queryType == "page" && (
                <Flex
                  flex={"0 0 auto"}
                  justify={paginationPosition}
                  style={{ paddingTop: "8px" }}
                >
                  <Pagination
                    current={pageInfo.pageNum}
                    pageSize={pageInfo.pageSize}
                    total={total}
                    showSizeChanger
                    showQuickJumper
                    pageSizeOptions={["10", "20", "30", "50", "100"]} // 限定可选的每页条数
                    showTotal={(total) => `总数 ${total} 条`}
                    onChange={onPaginationChangeHandler}
                  />
                </Flex>
              )}
            </Flex>
          </Container>
        </div>
      </div>

      <DrawerModal
        title={
          <span style={{ fontSize: 20, fontWeight: 500 }}>
            {editModalTitle}
          </span>
        }
        type={editModalType}
        open={editModalOpen}
        drawerContainer={drawerContainer}
        onCancel={editModalCancelHandler}
        onOk={editModalOkHandler}
        afterOpenChange={onEditModalAfterOpenChange}
        width={editModalFormWidth}
        drawerStyles={{
          wrapper: {
            borderTopLeftRadius: 16,
            borderBottomLeftRadius: 16,
            overflow: "hidden",
          },
        }}
        footer={
          <div style={{ textAlign: "right" }}>
            <Button onClick={editModalCancelHandler} style={{ marginRight: 8 }}>
              取消
            </Button>
            <Button
              type="primary"
              loading={editModalLoading.spinning}
              onClick={editModalOkHandler}
            >
              确定
            </Button>
          </div>
        }
      >
        <Spin
          spinning={editModalLoading.spinning}
          description={editModalLoading.description}
        >
          <div style={{ paddingTop: editModalType == "drawer" ? 0 : "30px" }}>
            {editModalForm?.(editModalFormSubmit)}
          </div>
        </Spin>
      </DrawerModal>
    </>
  );
}
