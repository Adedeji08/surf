import React, { useState } from 'react';
import { Modal, Button, Upload, List } from 'antd';
import { UploadOutlined, FileOutlined } from '@ant-design/icons';

interface ImportAdModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

const ImportAdModal: React.FC<ImportAdModalProps> = ({ visible, onClose, onSave }) => {
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);

  const handleUpload = (info: any) => {
    setUploadedFiles([...uploadedFiles, info.file]);
  };

  const handleSave = () => {
    const adData = {
      files: uploadedFiles,
      type: 'import'
    };
    onSave(adData);
    resetForm();
  };

  const resetForm = () => {
    setUploadedFiles([]);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      title="Import Ads"
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={500}
    >
      <div className="py-4 space-y-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <Upload
            multiple
            beforeUpload={() => false}
            onChange={handleUpload}
            showUploadList={false}
          >
            <div className="text-blue-500 mb-2">📁</div>
            <p className="text-blue-500">
              <span className="underline cursor-pointer">Click to upload</span> or drag and drop files here
            </p>
            <p className="text-gray-500 text-xs mt-1">
              (JSON, CSV, ZIP files for bulk import)
            </p>
          </Upload>
        </div>

        {uploadedFiles.length > 0 && (
          <div>
            <h4 className="font-medium mb-2">Uploaded Files:</h4>
            <List
              size="small"
              dataSource={uploadedFiles}
              renderItem={(file) => (
                <List.Item>
                  <FileOutlined className="mr-2" />
                  {file.name}
                </List.Item>
              )}
            />
          </div>
        )}
        
        <div className="flex justify-between mt-6">
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="primary" onClick={handleSave} disabled={uploadedFiles.length === 0}>
            Import Ads
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ImportAdModal;