import ScreenLayout from '../components/ScreenLayout';
import Chip from '../components/ui/Chip';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useApp } from '../context/AppContext';
import { CITIES, SUBJECTS } from '../data/constants';
import './PreferencesScreen.css';

export default function PreferencesScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { preferredCities, preferredSubjects, availableFrom } = state.formData;

  const toggleCity = (city) => {
    const updated = preferredCities.includes(city)
      ? preferredCities.filter((c) => c !== city)
      : [...preferredCities, city];
    updateField('preferences', 'preferredCities', updated);
  };

  const toggleSubject = (subject) => {
    const updated = preferredSubjects.includes(subject)
      ? preferredSubjects.filter((s) => s !== subject)
      : [...preferredSubjects, subject];
    updateField('preferences', 'preferredSubjects', updated);
  };

  const hasSelections = preferredCities.length > 0 && preferredSubjects.length > 0;

  return (
    <ScreenLayout
      step={5}
      title="Your Preferences"
      subtitle="Help us understand where and what you'd like to teach."
      onClose={closeApplication}
    >
      <div className="preferences">
        <div className="preferences__section">
          <p className="preferences__section-label">Preferred Cities</p>
          <p className="preferences__section-hint">Select all cities you're willing to be placed in</p>
          <div className="preferences__chips">
            {CITIES.map((city) => (
              <Chip
                key={city}
                label={city}
                selected={preferredCities.includes(city)}
                onClick={() => toggleCity(city)}
              />
            ))}
          </div>
        </div>

        <div className="preferences__section">
          <p className="preferences__section-label">Preferred Subjects</p>
          <p className="preferences__section-hint">Select subjects you're comfortable teaching</p>
          <div className="preferences__chips">
            {SUBJECTS.map((subject) => (
              <Chip
                key={subject}
                label={subject}
                selected={preferredSubjects.includes(subject)}
                onClick={() => toggleSubject(subject)}
              />
            ))}
          </div>
        </div>

        <div className="preferences__section">
          <Input
            label="Earliest Availability"
            type="text"
            value={availableFrom}
            onChange={(v) => updateField('preferences', 'availableFrom', v)}
            placeholder="e.g. Immediately after graduation"
            hint="When would you be able to start the Fellowship?"
          />
        </div>

        <div className="preferences__action">
          <Button variant="primary" size="lg" onClick={nextStep} disabled={!hasSelections}>
            Continue
          </Button>
        </div>
      </div>
    </ScreenLayout>
  );
}