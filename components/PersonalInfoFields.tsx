import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { tamilNaduDistricts, states } from "@/data/distist";

interface PersonalInfoFieldsProps {
  formData: {
    name: string;
    phone: string;
    email: string;
    age: string;
    state: string;
    district: string;
    workDetails: string;
  };
  onChange: (field: string, value: string) => void;
}
const ageOptions = [
    "25-க்குள்",
    "26 - 35",
    "36 - 50",
    "51 - 65",
    "65-க்கு மேல்",
  ];

  const workOptions = [
    "தமிழக அரசு ஊழியர் / TN Govt. Servant",
    "மத்திய அரசு ஊழியர் / Central Govt. Servant",
    "சுய தொழில் / Self Employed",
    "தனியார் நிறுவன பணியாளர் / Private company employee",
    "வெளிநாட்டில் வேலை செய்பவர் / Working in Abroad",
    "வெளிநாட்டு வாழ் இந்தியர் / NRI",
    "கல்லூரி / பள்ளி மாணவர் / Student",
    "மேற்கண்ட ஏதுமில்லை / None of the above",
  ];
export const PersonalInfoFields = ({ formData, onChange }: PersonalInfoFieldsProps) => {
  const [selectedState, setSelectedState] = useState(formData.state);

  const handleStateChange = (value: string) => {
    setSelectedState(value);
    onChange("state", value);
    onChange("district", ""); // Reset district when state changes
  };

  const availableDistricts = selectedState
    ? tamilNaduDistricts[selectedState as keyof typeof tamilNaduDistricts] || []
    : [];

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">பெயர் / Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => onChange("name", e.target.value)}
          placeholder="உங்கள் பெயரை எழுதவும் / Enter your name"
          required
        />
      </div>

      {/* Phone */}
      <div>
        <Label htmlFor="phone">செல் / வாட்ஸப் எண் / Cell / Whatsapp no *</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="உங்கள் செல்பேசி எண் / Enter your phone number"
          required
        />
      </div>

      {/* Email */}
      <div>
        <Label htmlFor="email">இ-மெயில் / e-mail ID *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="உங்கள் மின்னஞ்சல் / Enter your email"
          required
        />
      </div>

      {/* Age */}
      <div>
        <Label htmlFor="age">வயது / Age *</Label>
        <Select
          value={formData.age}
          onValueChange={(value) => onChange("age", value)}
        >
          <SelectTrigger id="age">
            <SelectValue placeholder="வயதை தேர்வு செய்யவும் / Select age range" />
          </SelectTrigger>
          <SelectContent>
            {ageOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="state">State *</Label>
        <Select value={formData.state} onValueChange={handleStateChange}>
          <SelectTrigger id="state">
            <SelectValue placeholder="Select state" />
          </SelectTrigger>
          <SelectContent>
            {states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedState && (
        <div>
          <Label htmlFor="district">District *</Label>
          <Select value={formData.district} onValueChange={(value) => onChange("district", value)}>
            <SelectTrigger id="district">
              <SelectValue placeholder="Select district" />
            </SelectTrigger>
            <SelectContent>
              {availableDistricts.map((district) => (
                <SelectItem key={district} value={district}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      <div>
        <Label htmlFor="workDetails">பணி விவரம் / Work Details *</Label>
        <Select
          value={formData.workDetails}
          onValueChange={(value) => onChange("workDetails", value)}
        >
          <SelectTrigger id="workDetails">
            <SelectValue placeholder="தேர்வு செய்யவும் / Select work category" />
          </SelectTrigger>
          <SelectContent>
            {workOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
