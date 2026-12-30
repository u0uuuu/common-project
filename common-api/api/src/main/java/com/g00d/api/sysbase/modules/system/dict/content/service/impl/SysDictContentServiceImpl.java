package com.g00d.api.sysbase.modules.system.dict.content.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.modules.system.dict.content.enums.SysDictContentApiResultCode;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.SysDictContentCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.dto.SysDictContentUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.content.model.entity.SysDictContentEntity;
import com.g00d.api.sysbase.modules.system.dict.content.model.vo.SysDictContentVO;
import com.g00d.api.sysbase.modules.system.dict.content.model.query.SysDictContentQuery;
import com.g00d.api.sysbase.modules.system.dict.content.mapper.SysDictContentMapper;
import com.g00d.api.sysbase.modules.system.dict.content.service.ISysDictContentService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/**
 * 服务实现类-字典内容
 */

@Service
@AllArgsConstructor
public class SysDictContentServiceImpl extends
                BaseService<SysDictContentCreateDTO, SysDictContentUpdateDTO, SysDictContentVO, SysDictContentQuery, SysDictContentEntity, SysDictContentMapper>
                implements ISysDictContentService {

        /**
         * 根据字典标题编码构建查询条件，未提供有效编码时不返回任何字典内容。
         *
         * @param query 字典内容查询参数
         * @return 字典内容查询条件
         */
        @SuppressWarnings("null")
        @Override
        protected LambdaQueryWrapper<SysDictContentEntity> buildQueryWrapper(SysDictContentQuery query) {
                // 1. 初始化字典内容查询条件。
                LambdaQueryWrapper<SysDictContentEntity> wrapper = new LambdaQueryWrapper<>();

                // 2. 查询参数或字典标题编码为空时，添加恒假条件，避免查询全部字典内容。
                if (query == null || !StringUtils.hasText(query.getDictCode())) {
                        return wrapper.apply("1 = 0");
                }

                // 3. 字典标题编码非空时，按所属字典标题编码精确匹配。
                return wrapper.eq(SysDictContentEntity::getDictCode, query.getDictCode());
        }

        /**
         * 新增字典内容前，校验名称和编码是否唯一。
         *
         * @param createDTO 新增字典内容参数
         */
        @Override
        protected void beforeCreate(SysDictContentCreateDTO createDTO) {
                // 1. 新增时不排除任何记录，执行唯一性校验。
                validateUnique(createDTO, null);
        }

        /**
         * 更新字典内容前，检查记录是否存在，并排除当前记录校验名称和编码。
         *
         * @param updateDTO 更新字典内容参数
         */
        @Override
        protected void beforeUpdate(SysDictContentUpdateDTO updateDTO) {
                // 1. 检查ID及其对应记录是否存在，避免更新不存在的字典内容。
                if (updateDTO.getId() == null || mapper.selectById(updateDTO.getId()) == null) {
                        throw BusinessException.of(SysDictContentApiResultCode.SysDictContentIdNotFound);
                }

                // 2. 排除当前记录，执行唯一性校验。
                validateUnique(updateDTO, updateDTO.getId());
        }

        /**
         * 统一校验字典内容名称和编码是否唯一，范围限定为同一字典标题。
         *
         * @param dto       字典内容参数
         * @param excludeId 需要排除的记录ID，新增时传入null
         */
        private void validateUnique(SysDictContentCreateDTO dto, Long excludeId) {
                // 1. 校验同一字典标题下的名称是否唯一。
                validateNameUnique(dto.getName(), dto.getDictCode(), excludeId);

                // 2. 校验同一字典标题下的编码是否唯一。
                validateCodeUnique(dto.getCode(), dto.getDictCode(), excludeId);
        }

        /**
         * 校验字典内容名称是否唯一，范围限定为同一字典标题，更新时排除指定记录。
         *
         * @param name      字典内容名称
         * @param dictCode  所属字典标题编码
         * @param excludeId 需要排除的记录ID，新增时传入null
         */
        @SuppressWarnings("null")
        private void validateNameUnique(String name, String dictCode, Long excludeId) {
                // 1. 在同一字典标题下查询是否存在相同名称的字典内容，指定排除ID时忽略该记录。
                boolean nameExists = mapper.exists(new LambdaQueryWrapper<SysDictContentEntity>()
                                .eq(SysDictContentEntity::getDictCode, dictCode)
                                .eq(SysDictContentEntity::getName, name)
                                .ne(excludeId != null, SysDictContentEntity::getId, excludeId));

                // 2. 字典内容名称重复时，抛出对应的业务异常。
                if (nameExists) {
                        throw BusinessException.of(SysDictContentApiResultCode.NameAlreadyExists);
                }
        }

        /**
         * 校验字典内容编码是否唯一，范围限定为同一字典标题，更新时排除指定记录。
         *
         * @param code      字典内容编码
         * @param dictCode  所属字典标题编码
         * @param excludeId 需要排除的记录ID，新增时传入null
         */
        @SuppressWarnings("null")
        private void validateCodeUnique(String code, String dictCode, Long excludeId) {
                // 1. 在同一字典标题下查询是否存在相同编码的字典内容，指定排除ID时忽略该记录。
                boolean codeExists = mapper.exists(new LambdaQueryWrapper<SysDictContentEntity>()
                                .eq(SysDictContentEntity::getDictCode, dictCode)
                                .eq(SysDictContentEntity::getCode, code)
                                .ne(excludeId != null, SysDictContentEntity::getId, excludeId));

                // 2. 字典内容编码重复时，抛出对应的业务异常。
                if (codeExists) {
                        throw BusinessException.of(SysDictContentApiResultCode.CodeAlreadyExists);
                }
        }

}
