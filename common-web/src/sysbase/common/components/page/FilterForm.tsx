import { useRef, useState } from "react";
import { Col, Form, Row } from "antd";

import { useSize } from "ahooks";
import { FilterFormItem } from "./FilterFormItem";
import { FilterFormButtons } from "./FilterFormButtons";
import { Container } from "../Container";
import { transformDates } from "../../utils/DateTool";
import { isHiddenSysField } from "@/sysbase/modules/permission/field/stores/useSysFieldPermissionStore";

export interface FilterFormItem {
  type: string;
  name: string;
  label?: string;
  interComProps?: object;
  formItemProps?: object;
}

export interface FilterFormProps {
  module?: string;
  style?: React.CSSProperties;
  gutter?: number | [number, number];
  collapsedCount?: number;
  collapseButtonVisible?: boolean;
  formItems?: FilterFormItem[];
  onSearch?: (values: object) => void;
  loading?: boolean;
}

export function FilterForm(props: FilterFormProps) {
  const {
    module,
    style,
    gutter = [50, 0],
    collapsedCount = 3,
    collapseButtonVisible,
    formItems = [],
    onSearch,
    loading,
  } = props;

  const [form] = Form.useForm();
  const [collapsed, setCollapsed] = useState(true);

  const visibleFormItems = collapsed
    ? formItems.slice(0, collapsedCount)
    : formItems;

  const ref = useRef(null);
  const size = useSize(ref);

  return (
    <Container
      style={{
        height: size?.height,
        width: "100%",
        transition: "all 0.2s ease-in-out",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        ref={ref}
        style={{
          width: "100%",
          paddingTop: 16,
          paddingBottom: 0,
          paddingLeft: 16,
          paddingRight: 16,
          position: "relative",
        }}
      >
        {/* 操作按钮 */}
        {/* <FilterFormButtons
          collapsed={collapsed}
          onCollapsed={() => setCollapsed(!collapsed)}
          onReset={() => {
            form.resetFields();
          }}
          onSearch={() => {
            form.submit();
          }}
          style={{ position: "absolute", top: 16, right: 16, zIndex: 999 }}
          collapseButtonVisible={collapseButtonVisible}
          loading={loading}
        /> */}

        {/* 筛选表单 */}
        <Form
          form={form}
          onFinish={(values) => {
            onSearch?.(transformDates(values) as object);
            //onSearch?.(values);
          }}
        >
          <Row gutter={gutter} key={"row"}>
            {visibleFormItems
              .filter((it) => !isHiddenSysField(module ?? "", it.name ?? ""))
              .map((it) => {
                if (it.type == "FilterButtons") {
                  return undefined;
                  // return (
                  //   <Col key={it.name} xs={24} sm={12} md={8} lg={6} xl={6} />
                  // );
                } else {
                  return (
                    <Col key={it.name} xs={24} sm={12} md={8} lg={6} xl={6}>
                      <FilterFormItem
                        // key={it.name}
                        type={it.type}
                        name={it.name ?? ""}
                        label={it.label ?? ""}
                        interComProps={it.interComProps}
                        formItemProps={it.formItemProps}
                      />
                    </Col>
                  );
                }
              })}

            <Col
              key={"abcdefg"}
              xs={24}
              sm={12}
              md={8}
              lg={6}
              xl={6}
              // style={{ display: "flex", flexDirection: "row-reverse" }}
            >
              <FilterFormButtons
                collapsed={collapsed}
                onCollapsed={() => setCollapsed(!collapsed)}
                onReset={() => {
                  form.resetFields();
                }}
                onSearch={() => {
                  form.submit();
                }}
                // style={{
                //   position: "absolute",
                //   top: 16,
                //   right: 16,
                //   zIndex: 999,
                // }}
                collapseButtonVisible={collapseButtonVisible}
                loading={loading}
                style={{ marginBottom: 16 }}
              />
            </Col>
          </Row>
        </Form>
      </div>
    </Container>
  );
}
