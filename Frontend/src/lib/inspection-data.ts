
export type PartStatus = "ok" | "not_ok" | null;
 
export interface PartCondition {
  label: string;
  value: string;
}
 
export const CONDITION_OPTIONS: PartCondition[] = [
  { label: "Dented", value: "dented" },
  { label: "Scratched", value: "scratched" },
  { label: "Rusted", value: "rusted" },
  { label: "Repainted", value: "repainted" },
  { label: "Broken", value: "broken" },
  { label: "Cracked", value: "cracked" },
  { label: "Missing", value: "missing" },
  { label: "Repaired", value: "repaired" },
  { label: "Damaged", value: "damaged" },
];
 
export interface PartFieldDef {
  id: string;
  label: string;
  // "text" aur "select" types add kiye hain form ke liye
  type: "status" | "numeric" | "select" | "tyre" | "text" | "date";
  conditions?: PartCondition[];
  unit?: string;
  selectOptions?: string[]; // Dropdown ke liye
  requiresImage: boolean;
}
 
export interface InspectionStep {
  id: string;
  title: string;
  subtitle: string;
  fields: PartFieldDef[];
}
 
export const INSPECTION_STEPS: InspectionStep[] = [
  {
    id: "vehicle_details",
    title: "Step 1",
    subtitle: "Vehicle Details & RC",
    fields: [
      { id: "registrationNumber", label: "Registration Number", type: "text", requiresImage: true }, // Photo of Plate
      { id: "rtoOffice", label: "RTO", type: "text", requiresImage: false },
      { id: "city", label: "City", type: "text", requiresImage: false },
      { id: "rtoNocIssued", label: "RTO NOC Issued", type: "select", selectOptions: ["Yes", "No", "N/A"], requiresImage: false },
      { id: "inspectionLocation", label: "Inspection At", type: "text", requiresImage: false },
      { id: "underHypothecation", label: "Under Hypothecation", type: "select", selectOptions: ["Yes", "No"], requiresImage: false },
      { id: "branchName", label: "Branch", type: "text", requiresImage: false },
      { id: "cngLpgFitmentInRC", label: "CNG/LPG Fitment In RC", type: "select", selectOptions: ["Yes", "No"], requiresImage: false },
      { id: "toBeScrapped", label: "To Be Scrapped", type: "select", selectOptions: ["Yes", "No"], requiresImage: false },
      { id: "chassisEmbossingStatus", label: "Chassis Number Embossing", type: "status", requiresImage: true }, // Physical check
      { id: "manufacturingMonth", label: "Manufacturing Month", type: "select", selectOptions: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], requiresImage: false },
      { id: "registrationYear", label: "Registration Year", type: "numeric", requiresImage: false },
      { id: "registrationMonth", label: "Registration Month", type: "select", selectOptions: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], requiresImage: false },
      { id: "fitnessUpto", label: "Fitness Upto", type: "date", requiresImage: true },
      { id: "rcCondition", label: "RC Condition", type: "select", selectOptions: ["Original", "Duplicate", "Damaged", "Not Available"], requiresImage: true }, // RC photo required
    ],
  },
  {
    id: "exterior_body",
    title: "Step 2",
    subtitle: "Exterior + Body Panels",
    fields: [
      { id: "front_bumper", label: "Front Bumper", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "rear_bumper", label: "Rear Bumper", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "bonnet", label: "Bonnet / Hood", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "roof", label: "Roof", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "lhs_fender", label: "LHS Fender", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "rhs_fender", label: "RHS Fender", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "lhs_front_door", label: "LHS Front Door", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "lhs_rear_door", label: "LHS Rear Door", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "rhs_front_door", label: "RHS Front Door", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "rhs_rear_door", label: "RHS Rear Door", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
    ],
  },
  {
    id: "structure_section",
    title: "Step 3",
    subtitle: "Structure & Pillars",
    fields: [
      { id: "lhs_a_pillar", label: "LHS A Pillar", type: "status", conditions: CONDITION_OPTIONS, requiresImage: true },
      { id: "lhs_b_pillar", label: "LHS B Pillar", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "lhs_c_pillar", label: "LHS C Pillar", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "rhs_a_pillar", label: "RHS A Pillar", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "rhs_b_pillar", label: "RHS B Pillar", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "rhs_c_pillar", label: "RHS C Pillar", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "running_border_lhs", label: "Running Border LHS", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "running_border_rhs", label: "Running Border RHS", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "quarter_panel_lhs", label: "Quarter Panel LHS", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "quarter_panel_rhs", label: "Quarter Panel RHS", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "dicky_door", label: "Dicky Door / Boot Door", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "boot_floor", label: "Boot Floor", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "apron_lhs", label: "Apron LHS", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "apron_rhs", label: "Apron RHS", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "leg_lhs", label: "LHS Leg", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "leg_rhs", label: "RHS Leg", type: "status", conditions: CONDITION_OPTIONS, requiresImage: false },
      { id: "firewall", label: "Firewall", type: "status", requiresImage: false },
      { id: "cowl_top", label: "Cowl Top", type: "status", requiresImage: false },
      { id: "lower_cross_member", label: "Lower Cross Member", type: "status", requiresImage: false },
      { id: "upper_cross_member", label: "Upper Cross Member", type: "status", requiresImage: false },
      { id: "headlight_support", label: "Head Light Support", type: "status", requiresImage: false },
      { id: "radiator_support", label: "Radiator Support", type: "status", requiresImage: false },
      { id: "front_show", label: "Front Show", type: "status", requiresImage: true },
    ],
  },
  {
    id: "lights_tyres_glass",
    title: "Step 4",
    subtitle: "Lights, Glass + Tyres",
    fields: [
      { id: "headlight_lhs", label: "LHS Headlight", type: "status", requiresImage: false },
      { id: "headlight_rhs", label: "RHS Headlight", type: "status", requiresImage: false },
      { id: "fog_light_lhs", label: "LHS Fog Light", type: "status", requiresImage: false },
      { id: "fog_light_rhs", label: "RHS Fog Light", type: "status", requiresImage: false },
      { id: "taillight_lhs", label: "LHS Taillight", type: "status", requiresImage: false },
      { id: "taillight_rhs", label: "RHS Taillight", type: "status", requiresImage: false },
      { id: "alloy_wheel", label: "Alloy Wheel", type: "status", requiresImage: false },
      { id: "windshield_front", label: "Front Windshield", type: "status", requiresImage: false },
      { id: "windshield_rear", label: "Rear Windshield", type: "status", requiresImage: false },
      { id: "orvm_lhs", label: "ORVM LHS", type: "status", requiresImage: false },
      { id: "orvm_rhs", label: "ORVM RHS", type: "status", requiresImage: false },
      { id: "grill", label: "Grill", type: "status", requiresImage: false },
      { id: "tyre_fl", label: "LHS Front Tyre", type: "tyre", requiresImage: false },
      { id: "tyre_fr", label: "RHS Front Tyre", type: "tyre", requiresImage: false },
      { id: "tyre_rl", label: "LHS Rear Tyre", type: "tyre", requiresImage: false },
      { id: "tyre_rr", label: "RHS Rear Tyre", type: "tyre", requiresImage: false },
      { id: "tyre_spare", label: "Spare Tyre", type: "tyre", requiresImage: false },
    ],
  },
  {
    id: "interior_elec",
    title: "Step 5",
    subtitle: "Electricals + Interior",
    fields: [
      { id: "odometer", label: "Odometer Reading", type: "numeric", unit: "km", requiresImage: false },
      { id: "power_windows_count", label: "No. Of Power Windows", type: "numeric", requiresImage: false },
      { id: "airbags_count", label: "No. Of Airbags", type: "numeric", requiresImage: false },
      { id: "power_windows_status", label: "Power Windows Function", type: "status", requiresImage: false },
      { id: "electrical_system", label: "Electrical System", type: "status", requiresImage: false },
      { id: "interior_cleanliness", label: "Interior Condition", type: "status", requiresImage: false },
      { id: "airbag_feature", label: "Airbag Feature Status", type: "status", requiresImage: false },
      { id: "music_system", label: "Music System", type: "status", requiresImage: false },
      { id: "leather_seat", label: "Leather Seat", type: "status", conditions: [{label:"Torn", value:"torn"}], requiresImage: false },
      { id: "fabric_seat", label: "Fabric Seat", type: "status", requiresImage: false },
      { id: "sunroof", label: "Sunroof", type: "status", requiresImage: false },
      { id: "steering_audio", label: "Steering Audio Control", type: "status", requiresImage: false },
      { id: "abs", label: "ABS System", type: "status", requiresImage: false },
      { id: "rear_defogger", label: "Rear Defogger", type: "status", requiresImage: false },
      { id: "reverse_camera", label: "Reverse Camera", type: "status", requiresImage: false },
      { id: "parking_sensor", label: "Parking Sensor", type: "status", requiresImage: false },
      { id: "navigation_chip", label: "Navigation Chip", type: "status", requiresImage: false },
    ],
  },
  {
    id: "engine_transmission",
    title: "Step 6",
    subtitle: "Engine + Transmission",
    fields: [
      { id: "engine_core", label: "Engine Condition", type: "status", requiresImage: true },
      { id: "battery", label: "Battery Status", type: "status", requiresImage: true },
      { id: "oil_dipstick", label: "Engine Oil Dipstick", type: "status", requiresImage: true },
      { id: "engine_oil", label: "Engine Oil Condition", type: "status", requiresImage: true },
      { id: "coolant", label: "Coolant Level", type: "status", requiresImage: true },
      { id: "engine_mounting", label: "Engine Mounting", type: "status", requiresImage: true },
      { id: "engine_sound", label: "Engine Sound", type: "status", conditions:[{label:"Noise", value:"noise"}], requiresImage: true },
      { id: "exhaust_smoke", label: "Exhaust Smoke", type: "status", requiresImage: true },
      { id: "clutch", label: "Clutch Function", type: "status", requiresImage: true },
      { id: "gear_shifting", label: "Gear Shifting", type: "status", requiresImage: true },
      { id: "turbo_charger", label: "Turbo Charger", type: "status", requiresImage: true },
      { id: "fuel_injector", label: "Fuel Injector", type: "status", requiresImage: true },
    ],
  },
];
 