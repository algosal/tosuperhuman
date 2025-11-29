class Neuron {
    constructor(neuron_title, total_intensity, neuron_feeling_negative, intensity_factors, neuron_description, neuron_type="None", neuron_type_abb, neuron_owner, neuron_uuid, nucleus_owner, nucleus_uuid) {
      this.neuron_title = neuron_title;
      this.total_intensity = total_intensity;
      this.neuron_feeling_negative = neuron_feeling_negative;
      this.intensity_factors = intensity_factors;
      this.neuron_description = neuron_description;
      this.neuron_type = neuron_type;
      this.neuron_type_abb = neuron_type_abb;
      this.neuron_owner = neuron_owner;
      this.neuron_uuid = neuron_uuid;
      this.nucleus_owner = nucleus_owner;
      this.nucleus_uuid = nucleus_uuid;
    }
  }
  
//   // Usage example:
//   const neuron = new Neuron(
//     "Example Neuron",
//     10,
//     "Valence Bit",
//     "Intensity Factors",
//     "Description",
//     "Type",
//     "Abbreviation",
//     "Owner",
//     "UUID",
//     "Nucleus Owner",
//     "Nucleus UUID"
//   );
  
//   console.log(neuron);
  