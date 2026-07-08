import ScreenLayout from '../components/ScreenLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Chip from '../components/ui/Chip';
import { useApp } from '../context/AppContext';
import { GENDER_OPTIONS, CITIES } from '../data/constants';
import './AboutYouScreen.css';

export default function AboutYouScreen() {
  const { state, updateField, nextStep, closeApplication } = useApp();
  const { formData } = state;

  const isValid = formData.fullName && formData.email && formData.phone && formData.currentCity;

  return (
    <ScreenLayout
      step={1}
      title="About You"
      subtitle="Tell us about yourself. This helps us understand your background and context."
      onClose={closeApplication}
    >
      <div className="about-you">
        <div className="about-you__fields">
          <Input
            label="Full Name"
            value={formData.fullName}
            onChange={(v) => updateField('personal', 'fullName', v)}
            placeholder="Enter your full name as per official documents"
            required
            autoComplete="name"
          />

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(v) => updateField('personal', 'email', v)}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />

          <Input
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(v) => updateField('personal', 'phone', v)}
            placeholder="+91 98765 43210"
            required
            autoComplete="tel"
          />

          <Input
            label="Date of Birth"
            type="date"
            value={formData.dateOfBirth}
            onChange={(v) => updateField('personal', 'dateOfBirth', v)}
          />

          <div className="about-you__field-group">
            <p className="about-you__field-label">Gender</p>
            <div className="about-you__chips">
              {GENDER_OPTIONS.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  selected={formData.gender === option.value}
                  onClick={() => updateField('personal', 'gender', option.value)}
                />
              ))}
            </div>
          </div>

          <div className="about-you__field-group">
            <p className="about-you__field-label">Current City</p>
            <div className="about-you__chips">
              {CITIES.map((city) => (
                <Chip
                  key={city}
                  label={city}
                  selected={formData.currentCity === city}
                  onClick={() => updateField('personal', 'currentCity', city)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="about-you__action">
          <Button variant="primary" size="lg" onClick={nextStep} disabled={!isValid}>
            Continue
          </Button>
        </div>
      </div>
    </ScreenLayout>
  );
}