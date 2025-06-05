import React, { useState, useRef } from "react";
import { Modal, Input, Button, Card, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";

interface ImageAdModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

interface ImageData {
  id: number;
  src: string;
  alt: string;
  isUploaded?: boolean;
  file?: File;
}

const ImageAdModal: React.FC<ImageAdModalProps> = ({
  visible,
  onClose,
  onSave,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [adName, setAdName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [destinationUrl, setDestinationUrl] = useState("");
  const [skipDelay, setSkipDelay] = useState("15s");
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<ImageData[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleImages: ImageData[] = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Palm tree single",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1514425263458-109317cc1321?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Blue sky palms",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1519581706005-e1b7e2de264c?q=80&w=1254&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Multiple palms",
    },
  ];

  // Load uploaded images from localStorage on component mount
  React.useEffect(() => {
    const storedImages = localStorage.getItem("uploadedAdImages");
    if (storedImages) {
      try {
        const parsedImages = JSON.parse(storedImages);
        setUploadedImages(parsedImages);
      } catch (error) {
        console.error("Error loading images from localStorage:", error);
      }
    }
  }, []);

  // Save uploaded images to localStorage
  const saveImagesToStorage = (images: ImageData[]) => {
    try {
      // Convert images to storage format (without File objects)
      const storageImages = images.map((img) => ({
        id: img.id,
        src: img.src,
        alt: img.alt,
        isUploaded: img.isUploaded,
      }));
      localStorage.setItem("uploadedAdImages", JSON.stringify(storageImages));
    } catch (error) {
      console.error("Error saving images to localStorage:", error);
      message.error("Failed to save images to storage");
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];

    // Validate file type
    if (!file.type.startsWith("image/")) {
      message.error("Please select a valid image file");
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      message.error("File size must be less than 5MB");
      return;
    }

    // Create file reader to convert to base64
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64String = e.target?.result as string;

      const newImage: ImageData = {
        id: Date.now(), // Use timestamp as unique ID
        src: base64String,
        alt: file.name,
        isUploaded: true,
        file: file,
      };

      const updatedImages = [...uploadedImages, newImage];
      setUploadedImages(updatedImages);
      saveImagesToStorage(updatedImages);

      message.success("Image uploaded successfully");

      // Auto-select the uploaded image
      setSelectedImage(newImage.id);

      // Move to step 2 if we're on step 1
      if (currentStep === 1) {
        setCurrentStep(2);
      }
    };

    reader.onerror = () => {
      message.error("Failed to read file");
    };

    reader.readAsDataURL(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      // Create a fake input event to reuse the upload logic
      const fakeEvent = {
        target: { files },
      } as React.ChangeEvent<HTMLInputElement>;
      handleFileUpload(fakeEvent);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const getAllImages = (): ImageData[] => {
    return [...sampleImages, ...uploadedImages];
  };

  const getSelectedImageData = (): ImageData | null => {
    const allImages = getAllImages();
    return allImages.find((img) => img.id === selectedImage) || null;
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
    if (showAIPrompt) {
      setShowAIPrompt(false);
    }
  };

  const handleAIGenerate = () => {
    setShowAIPrompt(true);
    if (currentStep === 1) {
      setCurrentStep(2);
    }
  };

  const handleGenerateImage = () => {
    message.info("AI image generation would be implemented here");
  };

  const handleSave = () => {
    const selectedImageData = getSelectedImageData();

    const adData = {
      name: adName,
      description,
      selectedImage,
      selectedImageData, // Include full image data
      destinationUrl,
      skipDelay,
      type: "image",
    };

    onSave(adData);
    resetForm();
  };

  const resetForm = () => {
    setCurrentStep(1);
    setAdName("");
    setDescription("");
    setSelectedImage(null);
    setDestinationUrl("");
    setSkipDelay("15s");
    setShowAIPrompt(false);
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
              <Button
                icon={<UploadOutlined />}
                className="flex-1"
                onClick={handleUploadClick}
              >
                Upload
              </Button>
              <Button
                type="primary"
                className="flex-1"
                onClick={handleAIGenerate}
              >
                AI generate
              </Button>
            </div>

            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition-colors"
              onClick={handleUploadClick}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <div className="text-blue-500 mb-2">📄</div>
              <p className="text-blue-500">
                <span className="underline cursor-pointer">
                  Click to upload
                </span>{" "}
                or drag and drop it here
              </p>
              <p className="text-gray-500 text-xs mt-1">
                (PNG, JPG, GIF max: 5MB)
              </p>
            </div>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />
          </div>
        );

      case 2:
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
              <Button
                icon={<UploadOutlined />}
                className="flex-1"
                onClick={handleUploadClick}
              >
                Upload
              </Button>
              <Button
                type="primary"
                className="flex-1"
                onClick={handleAIGenerate}
              >
                AI generate
              </Button>
            </div>

            {showAIPrompt && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Describe the image you want to generate
                  </label>
                  <Input.TextArea
                    placeholder="Palm trees in a blue sky background"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>

                <Button
                  type="primary"
                  block
                  size="large"
                  onClick={handleGenerateImage}
                  disabled={!description.trim()}
                >
                  Generate Image
                </Button>
              </>
            )}

            <div>
              <p className="text-sm font-medium mb-3">Select an image</p>
              <div className="flex gap-3 flex-wrap max-h-64 overflow-y-auto">
                {getAllImages().map((image) => (
                  <Card
                    key={image.id}
                    className={`cursor-pointer transition-all relative ${
                      selectedImage === image.id ? "ring-2 ring-blue-500" : ""
                    }`}
                    bodyStyle={{ padding: 0 }}
                    onClick={() => setSelectedImage(image.id)}
                  >
                    <div className="w-24 h-32 overflow-hidden rounded">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          target.nextElementSibling!.classList.remove("hidden");
                        }}
                      />
                      <div className="hidden w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">
                          {image.alt}
                        </span>
                      </div>
                    </div>
                    {image.isUploaded && (
                      <div className="absolute top-1 right-1 bg-green-500 text-white text-xs px-1 rounded">
                        Uploaded
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            {/* Hidden file input for step 2 as well */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Destination URL
              </label>
              <Input
                placeholder="http://www.website-to-visit.com"
                value={destinationUrl}
                onChange={(e) => setDestinationUrl(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Skip delay
              </label>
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

            {/* Preview selected image */}
            {selectedImage && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Selected Image Preview
                </label>
                <div className="border rounded p-2">
                  <img
                    src={getSelectedImageData()?.src}
                    alt={getSelectedImageData()?.alt}
                    className="w-full h-32 object-cover rounded"
                  />
                </div>
              </div>
            )}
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
            {currentStep === 1 ? "Cancel" : "Back"}
          </Button>

          {currentStep < 3 ? (
            <Button
              type="primary"
              onClick={handleNext}
              disabled={currentStep === 2 && !selectedImage}
            >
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

export default ImageAdModal;
