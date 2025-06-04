import React, { useState } from 'react';
import { Modal, Input, Button, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

interface VideoAdModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

const VideoAdModal: React.FC<VideoAdModalProps> = ({ visible, onClose, onSave }) => {
  const [adName, setAdName] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    const adData = {
      name: adName,
      description,
      type: 'video'
    };
    onSave(adData);
    resetForm();
  };

  const resetForm = () => {
    setAdName('');
    setDescription('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      title="Create new Video Ad"
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={500}
    >
      <div className="py-4 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Ad name</label>
          <Input
            placeholder="Enter video ad name"
            value={adName}
            onChange={(e) => setAdName(e.target.value)}
          />
        </div>
        
        <div className="flex gap-4">
          <Button icon={<UploadOutlined />} className="flex-1">
            Upload
          </Button>
          <Button type="primary" className="flex-1">
            AI generate
          </Button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Describe the video you want to generate</label>
          <Input.TextArea
            placeholder="Describe your video content..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <div className="text-blue-500 mb-2">🎥</div>
          <p className="text-blue-500">
            <span className="underline cursor-pointer">Click to upload</span> or drag and drop video here
          </p>
          <p className="text-gray-500 text-xs mt-1">(MP4, AVI, MOV max: 50MB)</p>
        </div>
        
        <div className="flex justify-between mt-6">
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="primary" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default VideoAdModal;