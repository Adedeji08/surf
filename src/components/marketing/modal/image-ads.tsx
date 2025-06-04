import React, { useState } from 'react';
import { Modal, Input, Button, Upload, Card } from 'antd';
import { UploadOutlined, PlusOutlined } from '@ant-design/icons';

interface ImageAdModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

const ImageAdModal: React.FC<ImageAdModalProps> = ({ visible, onClose, onSave }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [adName, setAdName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [destinationUrl, setDestinationUrl] = useState('');
  const [skipDelay, setSkipDelay] = useState('15s');

  const sampleImages = [
    { id: 1, src: '/api/placeholder/150/200', alt: 'Palm tree single' },
    { id: 2, src: '/api/placeholder/150/200', alt: 'Blue sky palms' },
    { id: 3, src: '/api/placeholder/150/200', alt: 'Multiple palms' },
  ];

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = () => {
    const adData = {
      name: adName,
      description,
      selectedImage,
      destinationUrl,
      skipDelay,
      type: 'image'
    };
    onSave(adData);
    resetForm();
  };

  const resetForm = () => {
    setCurrentStep(1);
    setAdName('');
    setDescription('');
    setSelectedImage(null);
    setDestinationUrl('');
    setSkipDelay('15s');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Ad name</label>
              <Input
                placeholder="Enter ad name"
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

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="text-blue-500 mb-2">📄</div>
              <p className="text-blue-500">
                <span className="underline cursor-pointer">Click to upload</span> or drag and drop it here
              </p>
              <p className="text-gray-500 text-xs mt-1">(PNG, JPG-GIF max: 5MB)</p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Ad name</label>
              <Input
                placeholder="Easter sales"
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
              <label className="block text-sm font-medium mb-2">Describe the image you want to generate</label>
              <Input.TextArea
                placeholder="Palm trees in a blue sky background"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            <Button type="primary" block size="large">
              Generate Image
            </Button>

            <div>
              <p className="text-sm font-medium mb-3">Select an image</p>
              <div className="flex gap-3">
                {sampleImages.map((image) => (
                  <Card
                    key={image.id}
                    className={`cursor-pointer transition-all ${
                      selectedImage === image.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    bodyStyle={{ padding: 0 }}
                    onClick={() => setSelectedImage(image.id)}
                  >
                    <div className="w-24 h-32 bg-gray-200 rounded"></div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Destination URL</label>
              <Input
                placeholder="http://www.website-to-visit.com"
                value={destinationUrl}
                onChange={(e) => setDestinationUrl(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Skip delay</label>
              <select
                className="w-full p-2 border border-gray-300 rounded"
                value={skipDelay}
                onChange={(e) => setSkipDelay(e.target.value)}
              >
                <option value="5s">5s</option>
                <option value="10s">10s</option>
                <option value="15s">15s</option>
                <option value="30s">30s</option>
              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      title="Create new Ad"
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={500}
    >
      <div className="py-4">
        {renderStepContent()}
        
        <div className="flex justify-between mt-6">
          <Button onClick={currentStep === 1 ? handleClose : handleBack}>
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </Button>
          
          {currentStep < 3 ? (
            <Button type="primary" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button type="primary" onClick={handleSave}>
              Save
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ImageAdModal