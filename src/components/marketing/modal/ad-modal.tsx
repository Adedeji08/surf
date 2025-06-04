import React, { useState } from 'react';
import { Modal, Input, Button, Select } from 'antd';

interface AppAdModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

const AppAdModal: React.FC<AppAdModalProps> = ({ visible, onClose, onSave }) => {
  const [appName, setAppName] = useState('');
  const [appUrl, setAppUrl] = useState('');
  const [platform, setPlatform] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    const adData = {
      name: appName,
      url: appUrl,
      platform,
      description,
      type: 'app'
    };
    onSave(adData);
    resetForm();
  };

  const resetForm = () => {
    setAppName('');
    setAppUrl('');
    setPlatform('');
    setDescription('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      title="Create new App Ad"
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={500}
    >
      <div className="py-4 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">App name</label>
          <Input
            placeholder="Enter app name"
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">App Store URL</label>
          <Input
            placeholder="https://apps.apple.com/..."
            value={appUrl}
            onChange={(e) => setAppUrl(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Platform</label>
          <Select
            placeholder="Select platform"
            value={platform}
            onChange={setPlatform}
            className="w-full"
            options={[
              { value: 'ios', label: 'iOS App Store' },
              { value: 'android', label: 'Google Play Store' },
              { value: 'both', label: 'Both Platforms' }
            ]}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">App description</label>
          <Input.TextArea
            placeholder="Brief description of the app..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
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

export default AppAdModal;