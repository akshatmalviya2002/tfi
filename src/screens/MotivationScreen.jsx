import ScreenLayout from '../components/ScreenLayout';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import './MotivationScreen.css';

export default function MotivationScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { motivation } = state.formData;

  const wordCount = motivation ? motivation.trim().split(/\s+/).filter(Boolean).length : 0;
  const minWords = 50;

  return (
    <ScreenLayout
      step={4}
      title="Your Motivation"
      subtitle="Tell us why you want to become a Teach For India Fellow."
      onClose={closeApplication}
    >
      <div className="motivation">
        <div className="motivation__prompt">
          <p className="motivation__question">
            Why do you want to become a Teach For India Fellow?
          </p>
          <p className="motivation__guide">
            Share your personal story, your inspiration, and what drives you to apply.
            Think about the change you want to create and why education matters to you.
          </p>
        </div>

        <div className="motivation__editor">
          <Textarea
            value={motivation}
            onChange={(v) => updateField('personal', 'motivation', v)}
            placeholder="Start writing your response..."
            rows={10}
            maxLength={2000}
            showCount
            hint={`Minimum ${minWords} words recommended`}
          />
          {wordCount > 0 && wordCount < minWords && (
            <p className="motivation__word-hint">
              {minWords - wordCount} more words recommended
            </p>
          )}
        </div>

        <div className="motivation__tips">
          <p className="motivation__tips-title">Tips for a strong response</p>
          <ul className="motivation__tips-list">
            <li>Share a personal experience that shaped your perspective</li>
            <li>Explain how your background connects to this work</li>
            <li>Describe the impact you hope to make</li>
            <li>Be authentic — there are no right answers</li>
          </ul>
        </div>

        <div className="motivation__action">
          <Button
            variant="primary"
            size="lg"
            onClick={nextStep}
          >
            Continue
          </Button>
        </div>
      </div>
    </ScreenLayout>
  );
}