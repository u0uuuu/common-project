package com.g00d.api.sysbase.modules.file.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileCopyDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileCreateDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileMoveDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileRenameDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileUpdateDTO;
import com.g00d.api.sysbase.modules.file.model.entity.SysFileEntity;
import com.g00d.api.sysbase.modules.file.enums.SysFileUploadResult;
import com.g00d.api.sysbase.modules.file.model.vo.SysFileVO;
import com.g00d.api.sysbase.modules.file.model.query.SysFileQuery;
import com.g00d.api.sysbase.modules.file.mapper.SysFileMapper;
import com.g00d.api.sysbase.modules.file.service.ISysFileService;
import java.io.IOException;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/**
 * 服务实现类-文件管理
 */

@Service
public class SysFileServiceImpl extends
                BaseService<SysFileCreateDTO, SysFileUpdateDTO, SysFileVO, SysFileQuery, SysFileEntity, SysFileMapper>
                implements ISysFileService {

        /**
         * 新建文件或文件夹，同时保留物理文件创建逻辑。
         */
        @Override
        public Long create(SysFileCreateDTO createDTO) {
                return 0L;
                // return manager.create(createDTO).getId();
        }

        /**
         * 复制
         */
        @Override
        public void copy(SysFileCopyDTO sysFileCopyDTO) {
                // manager.copy(sysFileCopyDTO);
        }

        /**
         * 重命名
         */
        @Override
        public void rename(SysFileRenameDTO sysFileRenameDTO) {
                // manager.rename(sysFileRenameDTO);
        }

        /**
         * 移动
         */
        @Override
        public void move(SysFileMoveDTO sysFileMoveDTO) {
                // manager.move(sysFileMoveDTO);
        }

        /**
         * 上传
         */
        @Override
        public SysFileUploadResult upload(String storageKey, MultipartFile file) {
                return null;
                // return manager.upload(storageKey, file);
        }

        /**
         * 下载
         */
        @Override
        public ResponseEntity<?> download(String storageKey, String objectKey) throws IOException {
                return null;
                // return manager.download(storageKey, objectKey);
        }

}
