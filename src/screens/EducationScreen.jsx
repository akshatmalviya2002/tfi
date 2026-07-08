import { useState } from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Chip from '../components/ui/Chip';
import { useApp } from '../context/AppContext';
import { EDUCATION_LEVELS, DEGREE_TYPES, INSTITUTE_TYPES } from '../data/constants';
import './EducationScreen.css';

function EducationEntry({ entry, index, onChange, onRemove }) {
  return (
    <div className="education__entry">
      <div className="education__entry-header">
        <span className="education__entry-number">0{index + 1}</span>
        <span className="education__entry-title">{entry.degree || 'New Entry'}</span>
        {index > 0 && (
          <button type="button" className="education__entry-remove" onClick={onRemove}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="4" y1="4" x2="12" y2="12" />
              <line x1="12" y1="4" x2="4" y2="12" />
            </svg>
          </button>
        )}
      </div>
      <div className="education__entry-fields">
        <Input
          label="Institution Name"
          value={entry.institution}
          onChange={(v) => onChange(index, 'institution', v)}
          placeholder="Name of college / university"
        />
        <div className="education__entry-row">
          <Input
            label="Degree / Diploma"
            value={entry.degree}
            onChange={(v) => onChange(index, 'degree', v)}
            placeholder="e.g. B.A., B.Tech."
          />
          <Input
            label="Year of Completion"
            type="text"
            value={entry.year}
            onChange={(v) => onChange(index, 'year', v)}
            placeholder="e.g. 2024"
          />
        </div>
        <div className="education__field-group">
          <p className="education__field-label">Level</p>
          <div className="education__chips">
            {EDUCATION_LEVELS.map((level) => (
              <Chip
                key={level.value}
                label={level.label}
                selected={entry.level === level.value}
                onClick={() => onChange(index, 'level', level.value)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EducationScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { education } = state.formData;

  const addEntry = () => {
    const newEntry = { institution: '', degree: '', year: '', level: '' };
    updateField('education', 'education', [...education, newEntry]);
  };

  const updateEntry = (index, field, value) => {
    const updated = education.map((entry, i) =>
      i === index ? { ...entry, [field]: value } : entry
    );
    updateField('education', 'education', updated);
  };

  const removeEntry = (index) => {
    const updated = education.filter((_, i) => i !== index);
    updateField('education', 'education', updated);
  };

  const hasValidEntry = education.some((e) => e.institution && e.degree);

  return (
    <ScreenLayout
      step={2}
      title="Education Background"
      subtitle="Tell us about your educational journey. Add all degrees and qualifications."
      onClose={closeApplication}
    >
      <div className="education">
        {education.length === 0 ? (
          <div className="education__empty">
            <p className="education__empty-text">No education entries yet. Add your first entry to begin.</p>
          </div>
        ) : (
          <div className="education__entries">
            {education.map((entry, index) => (
              <EducationEntry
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
          + Add Education
        </Button>

        <div className="education__action">
          <Button variant="primary" size="lg" onClick={nextStep} disabled={!hasValidEntry}>
            Continue
          </Button>
        </div>
      </div>
    </ScreenLayout>
  );
}