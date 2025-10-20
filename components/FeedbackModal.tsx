import React, { useState } from 'react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
  const [feedback, setFeedback] = useState('');

  if (!isOpen) {
    return null;
  }

  const handleSendFeedback = () => {
    if (feedback.trim() === '') {
      alert('피드백 내용을 입력해주세요.');
      return;
    }
    const subject = encodeURIComponent('마음 날씨 앱 피드백');
    const body = encodeURIComponent(feedback);
    // NOTE: Using a placeholder email address.
    window.location.href = `mailto:feedback@example.com?subject=${subject}&body=${body}`;
    onClose();
    setFeedback(''); // Reset for next time
  };

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in-fast" 
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md m-4" 
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="feedback-title" className="text-2xl font-bold text-slate-800 mb-4">피드백 보내기</h2>
        <p className="text-slate-600 mb-6">앱에 대한 소중한 의견을 남겨주세요. 버그 신고나 개선 아이디어 모두 환영합니다.</p>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="w-full h-40 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
          placeholder="여기에 의견을 입력하세요..."
          aria-label="Feedback input"
        />
        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="bg-slate-200 text-slate-700 font-semibold py-2 px-6 rounded-full hover:bg-slate-300 transition-colors"
            aria-label="Close feedback form"
          >
            취소
          </button>
          <button
            onClick={handleSendFeedback}
            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
            aria-label="Send feedback"
          >
            보내기
          </button>
        </div>
      </div>
    </div>
  );
};
