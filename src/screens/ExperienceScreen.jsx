import ScreenLayout from '../components/ScreenLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Chip from '../components/ui/Chip';
import Textarea from '../components/ui/Textarea';
import { useApp } from '../context/AppContext';
import { EXPERIENCE_TYPES } from '../data/constants';
import './ExperienceScreen.css';

function ExperienceEntry({ entry, index, onChange, onRemove }) {
  return (
    <div className="experience__entry">
      <div className="experience__entry-header">
        <span className="experience__entry-number">0{index + 1}</span>
        <div className="experience__entry-meta">
          <span className="experience__entry-title">{entry.role || entry.title || 'New Entry'}</span>
          {entry.type && <span className="experience__entry-type">{entry.type}</span>}
        </div>
        <button type="button" className="experience__entry-remove" onClick={onRemove}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="4" y1="4" x2="12" y2="12" />
            <line x1="12" y1="4" x2="4" y2="12" />
          </svg>
        </button>
      </div>
      <div className="experience__entry-fields">
        <Input
          label="Role / Title"
          value={entry.role || entry.title}
          onChange={(v) => onChange(index, 'role', v)}
          placeholder="e.g. Teaching Assistant, Intern"
        />
        <Input
          label="Organization"
          value={entry.organization}
          onChange={(v) => onChange(index, 'organization', v)}
          placeholder="Name of organization"
        />
        <div className="experience__entry-row">
          <Input
            label="Start Date"
            type="text"
            value={entry.startDate}
            onChange={(v) => onChange(index, 'startDate', v)}
            placeholder="e.g. Jun 2023"
          />
          <Input
            label="End Date"
            type="text"
            value={entry.endDate}
            onChange={(v) => onChange(index, 'endDate', v)}
            placeholder="e.g. Aug 2023"
          />
        </div>
        <div className="experience__field-group">
          <p className="experience__field-label">Type</p>
          <div className="experience__chips">
            {EXPERIENCE_TYPES.map((type) => (
              <Chip
                key={type.value}
                label={type.label}
                selected={entry.type === type.value}
                onClick={() => onChange(index, 'type', type.value)}
              />
            ))}
          </div>
        </div>
        <Textarea
          label="Description (optional)"
          value={entry.description}
          onChange={(v) => onChange(index, 'description', v)}
          placeholder="Briefly describe your responsibilities and achievements"
          rows={3}
        />
      </div>
    </div>
  );
}

export default function ExperienceScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { experiences } = state.formData;

  const addEntry = () => {
    const newEntry = { role: '', organization: '', startDate: '', endDate: '', type: '', description: '' };
    updateField('experiences', 'experiences', [...experiences, newEntry]);
  };

  const updateEntry = (index, field, value) => {
    const updated = experiences.map((entry, i) =>
      i === index ? { ...entry, [field]: value } : entry
    );
    updateField('experiences', 'experiences', updated);
  };

  const removeEntry = (index) => {
    const updated = experiences.filter((_, i) => i !== index);
    updateField('experiences', 'experiences', updated);
  };

  return (
    <ScreenLayout
      step={3}
      title="Experience"
      subtitle="Share your internships, work experience, volunteering, or projects."
      onClose={closeApplication}
    >
      <div className="experience">
        {experiences.length === 0 ? (
          <div className="experience__empty">
            <p className="experience__empty-text">No experience entries yet. Add your first entry to begin.</p>
          </div>
        ) : (
          <div className="experience__entries">
            {experiences.map((entry, index) => (
              <ExperienceEntry
                key={index}
                entry={entry}
                index={index}
                onChange={updateEntry}
                onRemove={() => removeEntry(index)}
              />
            ))}
          </div>
        )}

        <Button variant="secondary" size="md" onClick={addEntry}>
          + Add Experience
        </Button>

        <div className="experience__action">
          <Button variant="primary" size="lg" onClick={nextStep}>
            Continue
          </Button>
        </div>
      </div>
    </ScreenLayout>
  );
}